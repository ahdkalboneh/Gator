import {createFeedFollow} from "./lib/db/queries/feed_follows";
import { readConfig } from "./config";
import { getUser } from "./lib/db/queries/users";
import { getFeedByUrl } from "./lib/db/queries/feeds";

export async function handlerFollow(cmdname: string, user: User, ...args: string[]){
  if(args.length !== 1){
    throw new Error("feed URL argument is required");
  }
  const config = readConfig();
  const url = args[0];
  const feed = await getFeedByUrl(url);  

  if (!feed) {
    throw new Error("feed doesn't exist");
  }

  const feedFollow = await createFeedFollow(user.id , feed.id);

  console.log(`User: ${feedFollow.userName}`);
  console.log(`Feed: ${feedFollow.feedName}`);

} 
