import {createUser, getUser} from "./lib/db/queries/users";
import {setUser} from "./config";

export async function handlerRegister(cmdName: string, ...args: string[]){
  if(args.length != 1){
    throw new Error("username is required");
  }
  const user = await getUser(args[0]);
  if(user){
    throw new Error("user already exists");
  }
  const newUser = await createUser(args[0]);  
  setUser(args[0]);
  console.log("user was created");
  console.log(newUser);
}
