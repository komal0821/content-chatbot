import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import type { ConversationDoc } from "@/lib/agents/types";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const client = await clientPromise;
  const docs = await client
    .db()
    .collection<ConversationDoc>("conversations")
    .find({ userId: session.user.id })
    .sort({ updatedAt: -1 })
    .toArray();

  return NextResponse.json({
    conversations: docs.map((doc) => ({
      id: doc._id!.toString(),
      title: doc.title,
      updatedAt: doc.updatedAt,
    })),
  });
}
