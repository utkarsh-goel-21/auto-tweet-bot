import dotenv from "dotenv";
import cron from "node-cron";
import { generateMotivationalQuote } from "./services/groq.service.js";
import { postTweet } from "./services/x.service.js";
import {
  generateRandomPostingTimes,
  shouldPostNow,
} from "./services/scheduler.service.js";

dotenv.config();

const POSTS_PER_DAY = 10;
let scheduledHours: number[] = [];

async function runBot() {
  try {
    console.log("🤖 Checking if it's time to post...");

    if (shouldPostNow(scheduledHours)) {
      console.log("✅ Time to post! Generating content...");

      const quote = await generateMotivationalQuote();
      console.log(`📝 Generated quote: "${quote}"`);

      await postTweet(quote);
      console.log("🎉 Post successful!");
    } else {
      console.log("⏳ Not scheduled for this hour. Skipping...");
    }
  } catch (error) {
    console.error("❌ Error running bot:", error);
  }
}

function initializeSchedule() {
  scheduledHours = generateRandomPostingTimes(POSTS_PER_DAY);
  console.log("📅 Today's posting schedule (hours):", scheduledHours);
}

// Initialize schedule at midnight and on startup
initializeSchedule();
cron.schedule("0 0 * * *", initializeSchedule);

// Check every hour if it's time to post
cron.schedule("0 * * * *", runBot);

console.log("🚀 Auto-Tweet Bot started!");
console.log(`📊 Will post ${POSTS_PER_DAY} times today at:`, scheduledHours);
