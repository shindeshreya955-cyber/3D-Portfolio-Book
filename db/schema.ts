import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const contactMessages = pgTable("contact_messages", {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull(),
  message: text().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const projects = pgTable("projects", {
  id: serial().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  tag: text().notNull(),
  liveUrl: text("live_url").default(""),
  sourceUrl: text("source_url").default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
