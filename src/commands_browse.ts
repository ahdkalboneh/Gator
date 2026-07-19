import { getPostsForUser} from "./lib/db/queries/posts";
import { User } from "./lib/db/queries/feeds";
import { UserCommandHandler } from "./middleware";

export async function handlerBrowse(cmName: string, user: User,...args: string[]){
  const limit = args.length === 0 ? 2 : Number(args[0]);

  if (isNaN(limit) || limit <= 0) {
    throw new Error("limit must be a positive number");
  }

  

  const posts = await getPostsForUser(user.id, limit);
  for (const post of posts) {
    console.log("------------------------------");
    console.log(`Title: ${post.posts.title}`);
    console.log(`URL: ${post.posts.url}`);
    console.log(`Description: ${post.posts.description}`);
    console.log(`Published: ${post.posts.published_at}`);
  }

}
