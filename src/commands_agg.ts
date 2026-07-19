import { scrapeFeeds } from "./lib/rss/scrapeFeeds";
import { parseDuration } from "./lib/time";

function handleError(err: unknown) {
  console.error(err);
}

export async function handlerAgg(cmdname: string, ...args: string[]){
  if(args.length !== 1){
    throw new Error("time argument is required");
  }

  const timeBetweenRequests = parseDuration(args[0]);
  console.log(`Collecting feeds every ${args[0]}`);
  scrapeFeeds().catch(handleError);
  const interval = setInterval(() => {
    scrapeFeeds().catch(handleError);
  }, timeBetweenRequests);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });
}
