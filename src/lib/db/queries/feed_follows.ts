import { db } from "../index"; 
import { feed_follows, feeds, users } from "../schema";
import { eq } from "drizzle-orm";

export async function createFeedFollow(userId: string, feedId: string){
  const result = await db
    .insert(feed_follows)
    .values({
      user_id: userId,
      feed_id: feedId,
    })
    .returning();
   const feedFollow = result[0];
    const joined = await db
    .select({
      id: feed_follows.id,
      created_at: feed_follows.created_at,
      updatedAt: feed_follows.updatedAt,
      user_id: feed_follows.user_id,
      feed_id: feed_follows.feed_id,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feed_follows)
    .innerJoin(users, eq(feed_follows.user_id, users.id))
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
    .where(eq(feed_follows.id, feedFollow.id));

   return joined[0];

}

export async function getFeedFollowsForUser(userId: string) {
    const result = await db
    .select({
      id: feed_follows.id,
      user_id: feed_follows.user_id,
      feed_id: feed_follows.feed_id,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feed_follows)
    .innerJoin(users, eq(feed_follows.user_id, users.id))
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
    .where(eq(feed_follows.user_id, userId));

    return result;
}
