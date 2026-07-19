import { db } from "..";
import { feeds, users } from "../schema";
import { eq } from "drizzle-orm";
import { sql } from "drizzle-orm";

export type Feed = typeof feeds.$inferSelect;
export type User = typeof users.$inferSelect;

export async function createFeed(name: string, url:string, userId:string){
  const [result] = await db.insert(feeds).values({ name: name, url: url, user_id: userId, }).returning();
  return result;
}

export function printFeed(feed: Feed, user: User) {
  console.log(`Name: ${feed.name}`);
  console.log(`URL: ${feed.url}`);
  console.log(`User: ${user.name}`);
}

export async function getFeeds(){
  const result = await db.select({feedName: feeds.name, url: feeds.url, userName: users.name}).from(feeds).innerJoin(users, eq(feeds.user_id ,users.id));
  return result;
}

export async function getFeedByUrl(url: string) {
  const [feed] = await db
    .select()
    .from(feeds)
    .where(eq(feeds.url, url));

  return feed;
}

export async function markFeedFetched(feedId: string) {
  const now = new Date();

  const [feed] = await db.update(feeds).set({
      last_fetched_at: now,
      updatedAt: now,
    }).where(eq(feeds.id, feedId)).returning();

  return feed;
}

export async function getNextFeedToFetch() {
  const [feed] = await db.select().from(feeds).orderBy(sql`${feeds.last_fetched_at} ASC NULLS FIRST`).limit(1);

  return feed;
}
