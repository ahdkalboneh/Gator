import { db } from "..";
import { posts, users, feeds, feed_follows } from "../schema";
import { eq, desc } from "drizzle-orm";

export async function createPost(title: string, url: string, description: string, publishedAt: Date| undefined, feedId: string){
  const [result] = await db.insert(posts).values({ title,url, description, published_at: publishedAt, feed_id: feedId }).onConflictDoNothing().returning();
  return result;
} 

export async function getPostsForUser(userId: string, limit: number){
  const result = await db.select().from(posts).innerJoin(feeds, eq(posts.feed_id, feeds.id)).innerJoin(feed_follows, eq(feed_follows.feed_id, feeds.id)).where(eq(feed_follows.user_id, userId))
 .orderBy(desc(posts.published_at)).limit(limit);
  
  return result;
}
