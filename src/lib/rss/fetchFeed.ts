import {RSSFeed, RSSItem} from "./types";
import {XMLParser} from "fast-xml-parser";

export async function fetchFeed(feedURL: string){
  const response = await fetch(feedURL, {
    headers: {
      "User-Agent": "gator",
    },
  });
  const xml = await response.text();
  const parser = new XMLParser({
    processEntities: false,
  });
  const parsedResult = parser.parse(xml);
  const channel = parsedResult.rss?.channel;
  if(channel === undefined){
     throw new Error("channel field is undefined");
  }
  const title = channel.title;
  const link =  channel.link;
  const description =  channel.description;
  if(typeof title !== "string" || typeof link !== "string" || typeof description !== "string"){
    throw new Error("metadata is invalid");
  }
  let items: RSSItem[] = [];
  if(Array.isArray(channel.item)){
    items = channel.item;
  }
  else if (channel.item) {
    items = [channel.item];
  }
  const validItems: RSSItem[] = [];
  for (const item of items) {
   const title = item.title;
   const link = item.link;
   const description = item.description;
   const pubDate = item.pubDate;
   if(typeof title !== "string" || typeof link !== "string" || typeof description !== "string" ||typeof pubDate !== "string"){
    continue;
   }
   else{
     validItems.push({
       title, link, description, pubDate,
     });
   } 
  }

  return {
    channel: {
      title,
      link,
      description,
      item: validItems,
    },
  };
  
}
