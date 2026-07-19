import * as fs from 'fs';
import os from "os";
import path from "path";

export type Config = {
  currentUserName: string;
  dbUrl: string;
};

export function setUser(name: string): void {
  let cfg = readConfig();
  cfg.currentUserName = name;
  writeConfig(cfg);
}

export function readConfig(): Config {
  const result = JSON.parse(fs.readFileSync(getConfigFilePath(), 'utf8'));
  return validateConfig(result); 
}

function getConfigFilePath(): string{
   return  path.join(os.homedir(), '.gatorconfig.json');
}

function writeConfig(cfg: Config): void{
  const jsonConfig = {
    current_user_name: cfg.currentUserName,
    db_url: cfg.dbUrl,
  };
  fs.writeFileSync(getConfigFilePath(), JSON.stringify(jsonConfig));
}

function validateConfig(rawConfig: any): Config{ 
  if(typeof rawConfig.db_url === "string"){
     return {
      currentUserName: rawConfig.current_user_name,
      dbUrl: rawConfig.db_url,
    };
  }

  throw new Error("Invalid Config!");
}



