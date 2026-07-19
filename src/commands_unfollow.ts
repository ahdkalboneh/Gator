import {deleteFeedFollow} from "./lib/db/queries/feed_unfollow";
import { User } from "./lib/db/queries/users";

export async function handlerUnfollow(cmdname: string, user:User,...args: string[]){
  if(args.length !== 1){
    throw new Error("url argument is missing");
  }
  const url = args[0];
  await deleteFeedFollow(user.id, url);
  console.log(`unfollowed ${url}`);

}
