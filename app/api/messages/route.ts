import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import type { ChatMessageDoc } from "@/lib/agents/types";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const conversationId = request.nextUrl.searchParams.get("conversationId");
  if (!conversationId) {
    return NextResponse.json({ error: "Missing conversationId" }, { status: 400 });
  }

  const client = await clientPromise;
  const docs = await client
    .db()
    .collection<ChatMessageDoc>("messages")
    .find({ userId: session.user.id, conversationId })
    .sort({ createdAt: 1 })
    .toArray();

  return NextResponse.json({
    messages: docs.map((doc) => ({
      role: doc.role,
      content: doc.content,
      photoFileId: doc.photoFileId ?? null,
      niche: doc.niche ?? null,
    })),
  });
}
