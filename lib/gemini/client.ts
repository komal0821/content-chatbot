import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Missing GEMINI_API_KEY environment variable");
}

export const genAI = new GoogleGenerativeAI(apiKey);

// Flash models are the free-tier-friendly choice: cheaper/faster quota than
// the Pro models, and support both multimodal (vision) and text input.
export const VISION_MODEL = "gemini-3.5-flash";
export const TEXT_MODEL = "gemini-3.5-flash";
