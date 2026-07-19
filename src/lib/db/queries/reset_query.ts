import { sql } from 'drizzle-orm';
import { db } from "..";
import { users } from "../schema";

export async function reset(){
  await db.execute(sql`TRUNCATE TABLE ${users} CASCADE`);
}
