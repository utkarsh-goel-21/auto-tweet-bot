import { TwitterApi } from "twitter-api-v2";

const client = new TwitterApi({
  appKey: process.env.X_API_KEY!,
  appSecret: process.env.X_API_SECRET!,
  accessToken: process.env.X_ACCESS_TOKEN!,
  accessSecret: process.env.X_ACCESS_SECRET!,
});

const rwClient = client.readWrite;

export async function postTweet(content: string): Promise<void> {
  try {
    const tweet = await rwClient.v2.tweet({
      text: content,
    });
    console.log("✅ Tweet posted successfully:", tweet.data.id);
  } catch (error) {
    console.error("❌ Error posting tweet:", error);
    throw error;
  }
}
