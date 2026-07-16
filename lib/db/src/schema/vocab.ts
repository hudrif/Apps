import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const vocabItemsTable = pgTable("vocab_items", {
  id: serial("id").primaryKey(),
  lessonId: integer("lesson_id").notNull(),
  spanish: text("spanish").notNull(),
  english: text("english").notNull(),
  pronunciation: text("pronunciation").notNull(),
  eqContext: text("eq_context"),
  exampleSentence: text("example_sentence").notNull(),
  exampleTranslation: text("example_translation").notNull(),
  tags: text("tags"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertVocabItemSchema = createInsertSchema(vocabItemsTable).omit({ id: true, createdAt: true });
export type InsertVocabItem = z.infer<typeof insertVocabItemSchema>;
export type VocabItem = typeof vocabItemsTable.$inferSelect;
