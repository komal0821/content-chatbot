import { config } from "dotenv";
config({ path: ".env.local" });

import type { TrendEntry } from "../lib/trends/types";

const now = new Date();

const entries: Omit<TrendEntry, "_id" | "createdAt" | "updatedAt">[] = [
  // travel
  {
    niche: "travel",
    insight:
      "POV-style hooks (\"POV: you finally reach the summit\") outperform third-person narration for travel reels",
    format: "reel",
    rationale:
      "First-person framing puts the viewer directly in the moment, which increases watch-through — a signal short-form algorithms reward.",
    tags: ["pov", "hook", "adventure"],
    priority: 8,
    active: true,
  },
  {
    niche: "travel",
    insight:
      "Multi-photo carousels comparing \"expectation vs reality\" of a destination consistently drive saves and shares",
    format: "carousel",
    rationale:
      "Comparison formats create a natural narrative arc across slides, increasing swipe-through and the save rate.",
    tags: ["carousel", "comparison", "destination"],
    priority: 7,
    active: true,
  },
  {
    niche: "travel",
    insight:
      "Slow-motion establishing shots paired with a text-overlay stat (distance hiked, elevation gained) perform well as reel openers",
    format: "reel",
    rationale:
      "A concrete number in the first 2 seconds gives viewers a reason to keep watching and doubles as a shareable fact.",
    tags: ["stat-overlay", "establishing-shot"],
    priority: 6,
    active: true,
  },
  {
    niche: "travel",
    insight:
      "Single high-impact landscape photos with a short, personal caption outperform generic quote captions for engagement rate",
    format: "single",
    rationale:
      "Personal, specific captions read as authentic and prompt more comments than generic inspirational text.",
    tags: ["caption", "authenticity"],
    priority: 5,
    active: true,
  },

  // food
  {
    niche: "food",
    insight:
      "Ultra-short \"recipe in 15 seconds\" reels using jump-cuts between prep stages outperform slow real-time cooking videos",
    format: "reel",
    rationale:
      "Fast pacing matches short-form attention spans and makes the full process watchable in one sitting, increasing completion rate.",
    tags: ["recipe", "jump-cut", "fast-pacing"],
    priority: 9,
    active: true,
  },
  {
    niche: "food",
    insight:
      "Carousels breaking a recipe into numbered ingredient/step cards get more saves than a single video for viewers who want to reference it later",
    format: "carousel",
    rationale:
      "Static, scrollable steps are easier to pause on and revisit than scrubbing through video, which drives the save action specifically.",
    tags: ["recipe-card", "save"],
    priority: 7,
    active: true,
  },
  {
    niche: "food",
    insight:
      "Close-up macro shots of texture (cheese pull, sauce drizzle, crispy edge) as the opening frame increase hook retention",
    format: "reel",
    rationale:
      "Visually satisfying texture shots trigger an immediate sensory reaction — a well-documented pattern for stopping the scroll.",
    tags: ["texture", "hook", "macro"],
    priority: 8,
    active: true,
  },
  {
    niche: "food",
    insight:
      "Single photos of finished plates shot in natural light with minimal styling outperform overly staged studio shots for non-professional accounts",
    format: "single",
    rationale:
      "Audiences increasingly favor a realistic, attainable aesthetic over polished editorial styling for home-cook and small-restaurant accounts.",
    tags: ["plating", "natural-light"],
    priority: 5,
    active: true,
  },

  // fitness
  {
    niche: "fitness",
    insight:
      "Before/after transformation carousels with a specific timeframe in the caption outperform single after-only photos",
    format: "carousel",
    rationale:
      "A defined timeframe gives followers a concrete, comparable reference point, which increases comment activity asking about the routine.",
    tags: ["transformation", "before-after"],
    priority: 7,
    active: true,
  },
  {
    niche: "fitness",
    insight:
      "Reels demonstrating a single exercise with an on-screen rep/form cue outperform full workout compilations for saves",
    format: "reel",
    rationale:
      "Single-movement tutorials are easier to reference mid-workout, which is why they get saved rather than just watched once.",
    tags: ["tutorial", "form-cue"],
    priority: 8,
    active: true,
  },
  {
    niche: "fitness",
    insight:
      "POV hooks framed as a common struggle (\"POV: leg day after skipping a week\") outperform motivational voiceover intros",
    format: "reel",
    rationale:
      "Relatable, self-deprecating framing lowers the barrier to engagement compared to aspirational-only messaging, driving more comments.",
    tags: ["pov", "relatable"],
    priority: 6,
    active: true,
  },
  {
    niche: "fitness",
    insight:
      "Single progress photos posted consistently on the same day/angle build a recognizable format that increases profile visits",
    format: "single",
    rationale:
      "Consistency in framing turns individual posts into an implicit before/after series, encouraging followers to check the profile over time.",
    tags: ["consistency", "progress-photo"],
    priority: 5,
    active: true,
  },

  // fashion
  {
    niche: "fashion",
    insight:
      "Outfit-transition reels (quick cuts between multiple looks) using a single trending audio outperform static lookbook photos",
    format: "reel",
    rationale:
      "Transition edits are a well-established short-form pattern that rewards rewatches, and audio-driven cuts increase completion rate.",
    tags: ["outfit-transition", "audio"],
    priority: 8,
    active: true,
  },
  {
    niche: "fashion",
    insight:
      "Carousels styling one item multiple ways (\"5 ways to wear one blazer\") drive high save rates",
    format: "carousel",
    rationale:
      "Practical, multi-use styling content has direct utility, one of the strongest predictors of the save action.",
    tags: ["styling", "versatility"],
    priority: 7,
    active: true,
  },
  {
    niche: "fashion",
    insight:
      "Reels with an on-screen price/where-to-find overlay outperform captions that bury purchase info in text",
    format: "reel",
    rationale:
      "Removing friction to find purchase info keeps viewers engaged without needing to pause and read a long caption.",
    tags: ["price-overlay", "shoppable"],
    priority: 6,
    active: true,
  },
  {
    niche: "fashion",
    insight:
      "Single full-body outfit photos shot against a plain background (not busy street style) get more comments asking styling questions",
    format: "single",
    rationale:
      "A clean background keeps focus entirely on the outfit, making it easier for followers to evaluate and ask about specific pieces.",
    tags: ["outfit-photo", "clean-background"],
    priority: 5,
    active: true,
  },

  // comedy
  {
    niche: "comedy",
    insight:
      "Skits that deliver the punchline in the first 3 seconds, then replay with context, outperform slow-build narrative skits",
    format: "reel",
    rationale:
      "Front-loading the payoff hooks viewers immediately; replaying with context then rewards a full watch-through for the setup.",
    tags: ["punchline", "hook", "skit"],
    priority: 9,
    active: true,
  },
  {
    niche: "comedy",
    insight:
      "POV-style relatable skits (\"POV: your mom texts you like this\") consistently outperform character-based sketches for reach",
    format: "reel",
    rationale:
      "Second-person relatable framing is easier for a broad audience to self-insert into, driving higher share rates than niche characters.",
    tags: ["pov", "relatable", "skit"],
    priority: 8,
    active: true,
  },
  {
    niche: "comedy",
    insight:
      "Carousels of text-based humor (captioned group-chat scenarios) outperform single-image memes for shares",
    format: "carousel",
    rationale:
      "A multi-slide setup-and-punchline structure mimics a conversation, keeping viewers swiping and increasing the likelihood of a share.",
    tags: ["text-humor", "screenshots"],
    priority: 6,
    active: true,
  },
  {
    niche: "comedy",
    insight:
      "Single reaction-face photos with a short, punchy caption outperform long, explanatory captions for comedy accounts",
    format: "single",
    rationale:
      "Comedy relies on the visual/caption combo landing instantly — a long caption undercuts the timing of the joke.",
    tags: ["reaction", "caption-timing"],
    priority: 5,
    active: true,
  },
];

async function main() {
  const { default: clientPromise } = await import("../lib/mongodb");
  const client = await clientPromise;
  const db = client.db();
  const collection = db.collection<TrendEntry>("trends");

  await collection.createIndex({ niche: 1, active: 1, priority: -1 });

  const result = await collection.deleteMany({});
  console.log(`Cleared ${result.deletedCount} existing trend entries`);

  const docs: TrendEntry[] = entries.map((entry) => ({
    ...entry,
    createdAt: now,
    updatedAt: now,
  }));

  const inserted = await collection.insertMany(docs);
  console.log(`Inserted ${inserted.insertedCount} trend entries`);

  await client.close();
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
