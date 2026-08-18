import { genAI, TEXT_MODEL } from "@/lib/gemini/client";
import { getRelevantTrends } from "./trendKnowledge";
import type { Niche } from "@/lib/trends/niches";
import type { TrendEntry } from "@/lib/trends/types";
import type { ChatRole } from "./types";

export interface ChatHistoryItem {
  role: ChatRole;
  content: string;
}

function buildSystemInstruction(trends: TrendEntry[]): string {
  const trendBullets = trends.length
    ? trends.map((t) => `- [${t.format}] ${t.insight} (why it works: ${t.rationale})`).join("\n")
    : "(no curated trend data loaded for this niche yet)";

  return `You are a friendly, knowledgeable social media content strategist chatting with a creator.

Help them turn a photo or a short description into concrete short-form content ideas: reel/carousel/single-post recommendations, hooks, ready-to-use captions, and hashtags. Ground suggestions in the curated trend/format knowledge below when relevant, and briefly mention which insight inspired a suggestion.

Curated trend/format knowledge for this niche:
${trendBullets}

This trend knowledge is a hand-curated, periodically-updated knowledge base, not live-scraped platform data (no free API for that exists). If asked, be upfront about that.

Keep responses conversational and skimmable: use markdown (bold, short bullet lists) where it helps, but don't force a rigid template if the user is just chatting or asking a question. Ask a clarifying question if you don't have enough to go on.`;
}

export async function streamChatReply(params: {
  history: ChatHistoryItem[];
  message: string;
  niche?: Niche;
  photo?: { buffer: Buffer; mimeType: string };
}) {
  const trends = params.niche ? await getRelevantTrends(params.niche) : [];
  const systemInstruction = buildSystemInstruction(trends);

  const model = genAI.getGenerativeModel({ model: TEXT_MODEL, systemInstruction });

  const chat = model.startChat({
    history: params.history.map((item) => ({
      role: item.role === "assistant" ? "model" : "user",
      parts: [{ text: item.content }],
    })),
  });

  const parts: Array<{ text: string } | { inlineData: { data: string; mimeType: string } }> = [
    { text: params.message },
  ];
  if (params.photo) {
    parts.push({
      inlineData: { data: params.photo.buffer.toString("base64"), mimeType: params.photo.mimeType },
    });
  }

  const result = await chat.sendMessageStream(parts);
  return result.stream;
}
