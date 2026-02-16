import dotenv from "dotenv";
dotenv.config();
import Groq from "groq-sdk";
import { retryWithBackoff } from "../utils/retry.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateMotivationalQuote(): Promise<string> {
  return retryWithBackoff(
    async () => {
      const completion = await groq.chat.completions.create({
        messages: [
          {
            role: "system",
            content:
              "You are a thoughtful writer who creates short, authentic motivational quotes that sound human and genuine. Never use clichés or corporate speak. Write naturally as if texting a friend words of encouragement.",
          },
          {
            role: "user",
            content:
              "Generate one short motivational or peaceful quote (max 280 characters). Make it feel genuine, human, and authentic - not AI-generated. Use natural language.",
          },
        ],
        model: "openai/gpt-oss-120b",
        temperature: 0.9,
        max_tokens: 300,
        include_reasoning: false,
      });

      return completion.choices[0]?.message?.content?.trim() || "";
    },
    3,
    5000,
    "Groq API call",
  );
}
