import { getNextFeedToFetch, markFeedFetched } from "../db/queries/feeds";
import { fetchFeed } from "./fetchFeed";
import { createPost } from "../db/queries/posts";

export async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();

  if (!feed) {
    throw new Error("no feeds available");
  }

  console.log(`Fetching feed: ${feed.name}`);

  const rssFeed = await fetchFeed(feed.url);

  await markFeedFetched(feed.id);

  for (const item of rssFeed.channel.item) {
    let publishedAt: Date | undefined;

    if (item.pubDate) {
      publishedAt = new Date(item.pubDate);

      if (isNaN(publishedAt.getTime())) {
        publishedAt = undefined;
      }
    }

    await createPost(
      item.title,
      item.link,
      item.description,
      publishedAt,
      feed.id
    );

    console.log(`Saved post: ${item.title}`);
  }
}
