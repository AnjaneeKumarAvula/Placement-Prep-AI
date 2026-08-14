import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db } from "@workspace/db";
import { userProgressTable, quizScoresTable, mockInterviewSessionsTable } from "@workspace/db";
import { requireAuth } from "../middlewares/requireAuth";
import { z } from "zod";

const router: IRouter = Router();

const topicInputSchema = z.object({
  courseId: z.string().trim().min(1).max(100),
  topicId: z.string().trim().min(1).max(160),
});

const quizScoreInputSchema = z.object({
  courseId: z.string().trim().min(1).max(100),
  topicId: z.string().trim().min(1).max(160),
  score: z.number().int().nonnegative(),
  total: z.number().int().positive(),
}).superRefine((data, ctx) => {
  if (data.score > data.total) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["score"], message: "Score cannot exceed total questions" });
  }
});

const mockSessionInputSchema = z.object({
  role: z.string().trim().min(1).max(100),
  roundType: z.string().trim().min(1).max(40),
  score: z.number().int().nonnegative(),
  total: z.number().int().positive(),
}).superRefine((data, ctx) => {
  if (data.score > data.total) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["score"], message: "Score cannot exceed total questions" });
  }
});

function validationErrorMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the submitted details";
}

// ─── Topics ───────────────────────────────────────────────────────────────────

router.get("/progress/topics", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;
  const rows = await db.select().from(userProgressTable).where(eq(userProgressTable.userId, userId));
  res.json(rows.map(r => ({ ...r, completedAt: r.completedAt.toISOString() })));
});

router.post("/progress/topics", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;
  const parsed = topicInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: validationErrorMessage(parsed.error) });
    return;
  }

  const { courseId, topicId } = parsed.data;

  const [row] = await db.insert(userProgressTable)
    .values({ userId, courseId, topicId })
    .onConflictDoNothing({
      target: [userProgressTable.userId, userProgressTable.courseId, userProgressTable.topicId],
    })
    .returning();
  if (!row) {
    const [existing] = await db.select().from(userProgressTable)
      .where(and(
        eq(userProgressTable.userId, userId),
        eq(userProgressTable.courseId, courseId),
        eq(userProgressTable.topicId, topicId),
      ));
    if (!existing) {
      res.status(500).json({ error: "Unable to save progress right now" });
      return;
    }
    res.status(201).json({ ...existing, completedAt: existing.completedAt.toISOString() });
    return;
  }
  res.status(201).json({ ...row, completedAt: row.completedAt.toISOString() });
});

// ─── Quiz Scores ──────────────────────────────────────────────────────────────

router.get("/progress/quiz-scores", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;
  const rows = await db.select().from(quizScoresTable).where(eq(quizScoresTable.userId, userId));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/progress/quiz-scores", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;
  const parsed = quizScoreInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: validationErrorMessage(parsed.error) });
    return;
  }

  const [row] = await db.insert(quizScoresTable).values({ userId, ...parsed.data }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

// ─── Mock Sessions ────────────────────────────────────────────────────────────

router.get("/progress/mock-sessions", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;
  const rows = await db.select().from(mockInterviewSessionsTable).where(eq(mockInterviewSessionsTable.userId, userId));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/progress/mock-sessions", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;
  const parsed = mockSessionInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: validationErrorMessage(parsed.error) });
    return;
  }

  const [row] = await db.insert(mockInterviewSessionsTable).values({ userId, ...parsed.data }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

// ─── Summary ──────────────────────────────────────────────────────────────────

router.get("/progress/summary", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;

  const [topics, quizzes, sessions] = await Promise.all([
    db.select().from(userProgressTable).where(eq(userProgressTable.userId, userId)),
    db.select().from(quizScoresTable).where(eq(quizScoresTable.userId, userId)),
    db.select().from(mockInterviewSessionsTable).where(eq(mockInterviewSessionsTable.userId, userId)),
  ]);

  const avgQuizScore = quizzes.length > 0
    ? quizzes.reduce((sum, q) => sum + (q.score / q.total) * 100, 0) / quizzes.length
    : 0;

  const avgMockScore = sessions.length > 0
    ? sessions.reduce((sum, s) => sum + (s.score / s.total) * 100, 0) / sessions.length
    : 0;

  res.json({
    topicsCompleted: topics.length,
    quizzesTaken: quizzes.length,
    avgQuizScore: Math.round(avgQuizScore),
    mockSessionsCompleted: sessions.length,
    avgMockScore: Math.round(avgMockScore),
    studyMinutes: topics.length * 15,
  });
});

export default router;
