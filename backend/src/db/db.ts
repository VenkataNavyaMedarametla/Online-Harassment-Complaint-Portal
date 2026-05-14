import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root1234",     
  database: "complaint_portal"
});

export const db = drizzle(pool);
