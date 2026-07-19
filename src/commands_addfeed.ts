import { readConfig } from "./config";
import { getUser } from "./lib/db/queries/users";
import { createFeed } from "./lib/db/queries/feeds";
import { createFeedFollow } from "./lib/db/queries/feed_follows";

export async function handlerAddFeed(cmdName: string, user: User, ...args: string[]){
  if (args.length !== 2) {
    throw new Error("feed name and url are required"); 
  }
 
  const name = args[0];
  const url = args[1];
  const config = readConfig();

  const feed =  await createFeed(name, url, user.id);
  const feedFollow = await createFeedFollow(user.id, feed.id);
  console.log(`Feed: ${feedFollow.feedName}`);
  console.log(`User: ${feedFollow.userName}`);
}
