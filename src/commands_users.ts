import {getUsers} from "./lib/db/queries/users";
import {readConfig} from "./config";

export async function handlerUsers(cmdName: string, ...args: string[]){
  if(args.length !== 0){
    throw new Error("users command doesn't accept arguments");
  }
  const users = await getUsers();
  const config = readConfig();
  for (const user of users) {
  if (user.name === config.currentUserName) {
    console.log(`${user.name} (current)`);
  }
  else{
    console.log(user.name);
  }

  }
}
