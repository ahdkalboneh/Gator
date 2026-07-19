import {reset} from "./lib/db/queries/reset_query"
export async function handlerReset(cmdName: string, ...args: string[]){
  if(args.length !== 0){
    throw new Error("reset command doesn't accept arguments");
  }
  await reset();
  
  console.log(`the user table users deleted successfully`);

}
