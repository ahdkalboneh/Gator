import {setUser} from "./config";
import {getUser} from "./lib/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]){
  if(args.length != 1){
    throw new Error("username is required");
  }
  const existUser = await getUser(args[0]);
  if(!existUser){
    throw new Error("username doesn't exist in the database");
  }
  setUser(args[0]);
  console.log(`the user ${args[0]} has been set`);

}
