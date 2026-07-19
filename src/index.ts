import {CommandsRegistry, registerCommand, runCommand} from "./commands"; 
import {handlerLogin} from "./commands_login";
import {handlerRegister } from "./commands_register";
import {handlerReset} from "./commands_reset";
import {handlerUsers} from "./commands_users";
import {handlerAgg} from "./commands_agg";
import {handlerAddFeed} from "./commands_addfeed";
import {handlerFeeds} from "./commands_feeds";
import { handlerFollow } from "./commands_follow";
import { handlerFollowing } from "./commands_following";
import {handlerUnfollow} from "./commands_unfollow";
import {handlerBrowse} from "./commands_browse";
import {middlewareLoggedIn} from "./middleware";

async function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddFeed));
  registerCommand(registry, "feeds", handlerFeeds);
  registerCommand(registry, "follow",  middlewareLoggedIn(handlerFollow));
  registerCommand(registry, "following",  middlewareLoggedIn(handlerFollowing)); 
  registerCommand(registry,"unfollow", middlewareLoggedIn(handlerUnfollow));
  registerCommand(registry, "browse", middlewareLoggedIn(handlerBrowse));

  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error("not enough arguments were provided");
    process.exit(1);
  }
  const cmdName = args[0];
  const cmdArgs = args.slice(1);
  await runCommand(registry, cmdName, ...cmdArgs);
  process.exit(0);
}

main();
