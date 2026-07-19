import {getFeeds} from "./lib/db/queries/feeds";
export async function handlerFeeds(cmdname: string, ...args: string[]){
  if(args.length !== 0){
    throw new Error("too much arguments");
  }

  const result = await getFeeds();
  
  for (const feed of result) {
    console.log(`Name: ${feed.feedName}`);
    console.log(`URL: ${feed.url}`);
    console.log(`User: ${feed.userName}`);
    console.log();
  }
}
