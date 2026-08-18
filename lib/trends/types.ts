import type { ObjectId } from "mongodb";
import type { Niche } from "./niches";

export type ContentFormat = "reel" | "carousel" | "single";

export interface TrendEntry {
  _id?: ObjectId;
  niche: Niche;
  insight: string;
  format: ContentFormat;
  rationale: string;
  tags: string[];
  priority: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
