import {getFeedFollowsForUser} from "./lib/db/queries/feed_follows"
import { readConfig } from "./config";
import { getUser } from "./lib/db/queries/users";

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]) {
 if (args.length !== 0) {
    throw new Error("following command doesn't take arguments");
  }
  const config = readConfig();

  const follows = await getFeedFollowsForUser(user.id);
  for (const follow of follows) {
    console.log(follow.feedName);
  }
}
