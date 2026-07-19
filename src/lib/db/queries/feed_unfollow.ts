import { db } from "../index";
import { feed_follows } from "../schema";
import { getFeedByUrl } from "./feeds";
import { and, eq } from "drizzle-orm";

export async function deleteFeedFollow(userId: string, url: string){
  const feed = await getFeedByUrl(url);
  if (!feed) {
    throw new Error("feed not found");
  }

  await db.delete(feed_follows).where(and(eq(feed_follows.user_id, userId), eq(feed_follows.feed_id, feed.id)));
}
