import { mysqlTable, int, varchar, text, timestamp } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 100 }),
  email: varchar("email", { length: 150 }),
  phone: varchar("phone", { length: 20 }),
  gender: varchar("gender", { length: 20 }),
  location: varchar("location", { length: 150 }),
  age: int("age"),
  password: varchar("password", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow()
});

export const complaints = mysqlTable("complaints", {
  id: int("id").primaryKey().autoincrement(),

  trackingId: varchar("trackingId", { length: 50 }),

  userId: int("userId"), // null for guest

  userName: varchar("userName", { length: 100 }),
  email: varchar("email", { length: 150 }),

  accusedName: varchar("accusedName", { length: 100 }),
  location: varchar("location", { length: 150 }),
  contact: varchar("contact", { length: 50 }),
  description: text("description"),

  proofFile: varchar("proofFile", { length: 255 }),

  mode: varchar("mode", { length: 10 }),
  status: varchar("status", { length: 50 }).default("Pending"),
});
