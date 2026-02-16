// import dotenv from "dotenv";
// dotenv.config();

// import { generateMotivationalQuote } from "./services/groq.service.js";
// import { postTweet } from "./services/x.service.js";

// async function test() {
//   console.log("🧪 Testing bot functionality...\n");

//   console.log("1️⃣ Testing Groq API...");
//   const quote = await generateMotivationalQuote();
//   console.log(`✅ Generated quote: "${quote}"\n`);

//   console.log("2️⃣ Testing X API...");
//   await postTweet(quote);
//   console.log("✅ Posted to X successfully!\n");

//   console.log("🎉 All tests passed!");
// }

// test().catch((error) => {
//   console.error("❌ Test failed:", error);
//   process.exit(1);
// });
import dotenv from "dotenv";
dotenv.config();

import Groq from "groq-sdk";

async function testGroqDirectly() {
  console.log("🧪 Testing Groq API directly...\n");

  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  try {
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
      max_tokens: 500,
      include_reasoning: false, // ← THIS IS THE FIX!
    });

    console.log("📋 Full Groq Response:");
    console.log(JSON.stringify(completion, null, 2));

    console.log("\n✅ Generated Quote:");
    console.log(completion.choices[0]?.message?.content);
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

testGroqDirectly();
