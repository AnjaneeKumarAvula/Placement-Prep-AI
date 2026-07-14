import { pgTable, text, serial, timestamp, integer, unique } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const hrInterviewAnswersTable = pgTable("hr_interview_answers", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  categoryId: text("category_id").notNull(),
  questionText: text("question_text").notNull(),
  answerText: text("answer_text").notNull(),
  savedAt: timestamp("saved_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
}, (t) => [
  unique("hr_answers_unique").on(t.userId, t.categoryId, t.questionText),
]);

export const insertHrAnswerSchema = createInsertSchema(hrInterviewAnswersTable).omit({ id: true, savedAt: true });
export type InsertHrAnswer = z.infer<typeof insertHrAnswerSchema>;
export type HrInterviewAnswer = typeof hrInterviewAnswersTable.$inferSelect;
