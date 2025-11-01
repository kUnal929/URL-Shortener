import {
  pgTable,
  varchar,
  uuid,
  timestamp,
} from "drizzle-orm/pg-core";
import { usersTable } from "./user.models.js";

export const URLTable = pgTable("urls", {
  id: uuid().primaryKey().defaultRandom(),
  shortCode: varchar("short_code", { length: 100 }).notNull().unique(),
  targetURL: varchar("target_url").notNull(),
  userId: uuid("user_id")
    .references(() => usersTable.id)
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
