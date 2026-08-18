import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import { storePhoto } from "@/lib/gridfs";
import { streamChatReply, type ChatHistoryItem } from "@/lib/agents/chat";
import type { ChatMessageDoc, ConversationDoc } from "@/lib/agents/types";
import { isNiche } from "@/lib/trends/niches";

const MAX_DIMENSION = 800;
const JPEG_QUALITY = 70;
const TITLE_MAX_LENGTH = 40;

function deriveTitle(messageText: string, hasPhoto: boolean): string {
  if (messageText) {
    return messageText.length > TITLE_MAX_LENGTH
      ? `${messageText.slice(0, TITLE_MAX_LENGTH)}…`
      : messageText;
  }
  return hasPhoto ? "Photo idea" : "New chat";
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
  const userId = session.user.id;

  const formData = await request.formData();
  const messageText = (formData.get("message") as string | null)?.trim() ?? "";
  const niche = formData.get("niche");
  const file = formData.get("photo");
  const requestedConversationId = formData.get("conversationId") as string | null;

  if (typeof niche !== "string" || !isNiche(niche)) {
    return NextResponse.json({ error: "Missing or invalid niche" }, { status: 400 });
  }

  let photo: { buffer: Buffer; mimeType: string } | undefined;
  let photoFileId: string | undefined;

  if (file instanceof File) {
    const originalBuffer = Buffer.from(await file.arrayBuffer());
    const compressedBuffer = await sharp(originalBuffer)
      .resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: JPEG_QUALITY })
      .toBuffer();
    photo = { buffer: compressedBuffer, mimeType: "image/jpeg" };
    const id = await storePhoto(compressedBuffer, file.name, "image/jpeg");
    photoFileId = id.toString();
  }

  if (!messageText && !photo) {
    return NextResponse.json({ error: "Message or photo required" }, { status: 400 });
  }

  const client = await clientPromise;
  const conversations = client.db().collection<ConversationDoc>("conversations");
  const messages = client.db().collection<ChatMessageDoc>("messages");

  let conversationId: string;

  if (requestedConversationId && ObjectId.isValid(requestedConversationId)) {
    const existing = await conversations.findOne({ _id: new ObjectId(requestedConversationId), userId });
    if (!existing) {
      return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
    }
    conversationId = requestedConversationId;
  } else {
    const now = new Date();
    const { insertedId } = await conversations.insertOne({
      userId,
      title: deriveTitle(messageText, !!photo),
      createdAt: now,
      updatedAt: now,
    });
    conversationId = insertedId.toString();
  }

  const priorDocs = await messages
    .find({ userId, conversationId })
    .sort({ createdAt: 1 })
    .toArray();
  const history: ChatHistoryItem[] = priorDocs.map((doc) => ({ role: doc.role, content: doc.content }));

  const storedContent = messageText || "(shared a photo)";
  const geminiMessage = messageText || "Take a look at this photo and suggest content ideas for it.";

  await messages.insertOne({
    userId,
    conversationId,
    role: "user",
    content: storedContent,
    photoFileId,
    niche,
    createdAt: new Date(),
  });

  const stream = await streamChatReply({ history, message: geminiMessage, niche, photo });

  const encoder = new TextEncoder();
  let fullText = "";

  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const text = chunk.text();
          fullText += text;
          controller.enqueue(encoder.encode(text));
        }
      } catch (err) {
        controller.error(err);
        return;
      }

      await messages.insertOne({
        userId,
        conversationId,
        role: "assistant",
        content: fullText,
        niche,
        createdAt: new Date(),
      });
      await conversations.updateOne(
        { _id: new ObjectId(conversationId) },
        { $set: { updatedAt: new Date() } }
      );

      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Conversation-Id": conversationId,
    },
  });
}
