import clientPromise from "@/lib/mongodb";
import type { Niche } from "@/lib/trends/niches";
import type { TrendEntry } from "@/lib/trends/types";

const DEFAULT_LIMIT = 8;

export async function getRelevantTrends(niche: Niche, limit = DEFAULT_LIMIT): Promise<TrendEntry[]> {
  const client = await clientPromise;
  const collection = client.db().collection<TrendEntry>("trends");

  return collection
    .find({ niche, active: true })
    .sort({ priority: -1, updatedAt: -1 })
    .limit(limit)
    .toArray();
}
