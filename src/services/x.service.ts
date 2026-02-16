import dotenv from "dotenv";
dotenv.config();
import { TwitterApi } from "twitter-api-v2";
import { retryWithBackoff } from "../utils/retry.js";

const client = new TwitterApi({
  appKey: process.env.X_API_KEY!,
  appSecret: process.env.X_API_SECRET!,
  accessToken: process.env.X_ACCESS_TOKEN!,
  accessSecret: process.env.X_ACCESS_SECRET!,
});

const rwClient = client.readWrite;

export async function postTweet(content: string): Promise<void> {
  await retryWithBackoff(
    async () => {
      const tweet = await rwClient.v2.tweet({
        text: content,
      });
      console.log("✅ Tweet posted successfully:", tweet.data.id);
    },
    3,
    5000,
    "X API post",
  );
}
