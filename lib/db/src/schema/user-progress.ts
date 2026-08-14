import { pgTable, text, serial, timestamp, integer, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const userProgressTable = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  courseId: text("course_id").notNull(),
  topicId: text("topic_id").notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => ({
  userTopicUnique: uniqueIndex("user_progress_user_topic_unique").on(table.userId, table.courseId, table.topicId),
}));

export const insertUserProgressSchema = createInsertSchema(userProgressTable).omit({ id: true, completedAt: true });
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgressTable.$inferSelect;

export const quizScoresTable = pgTable("quiz_scores", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  courseId: text("course_id").notNull(),
  topicId: text("topic_id").notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertQuizScoreSchema = createInsertSchema(quizScoresTable).omit({ id: true, createdAt: true });
export type InsertQuizScore = z.infer<typeof insertQuizScoreSchema>;
export type QuizScore = typeof quizScoresTable.$inferSelect;

export const mockInterviewSessionsTable = pgTable("mock_interview_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  role: text("role").notNull(),
  roundType: text("round_type").notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertMockInterviewSessionSchema = createInsertSchema(mockInterviewSessionsTable).omit({ id: true, createdAt: true });
export type InsertMockInterviewSession = z.infer<typeof insertMockInterviewSessionSchema>;
export type MockInterviewSession = typeof mockInterviewSessionsTable.$inferSelect;
