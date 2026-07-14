import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db } from "@workspace/db";
import { hrInterviewAnswersTable } from "@workspace/db";
import { requireAuth } from "../middlewares/requireAuth";
import { z } from "zod";

const router: IRouter = Router();

const hrAnswerInputSchema = z.object({
  categoryId: z.string().min(1),
  questionText: z.string().min(1),
  answerText: z.string(),
});

router.get("/progress/hr-answers", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;
  const rows = await db.select().from(hrInterviewAnswersTable)
    .where(eq(hrInterviewAnswersTable.userId, userId));
  res.json(rows.map((r) => ({ ...r, savedAt: r.savedAt.toISOString() })));
});

router.post("/progress/hr-answers", requireAuth, async (req, res): Promise<void> => {
  const userId = req.session.userId!;
  const parsed = hrAnswerInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { categoryId, questionText, answerText } = parsed.data;

  // Upsert: update if exists, insert if not
  const existing = await db.select().from(hrInterviewAnswersTable).where(
    and(
      eq(hrInterviewAnswersTable.userId, userId),
      eq(hrInterviewAnswersTable.categoryId, categoryId),
      eq(hrInterviewAnswersTable.questionText, questionText)
    )
  );

  let row;
  if (existing.length > 0) {
    [row] = await db.update(hrInterviewAnswersTable)
      .set({ answerText, savedAt: new Date() })
      .where(eq(hrInterviewAnswersTable.id, existing[0].id))
      .returning();
  } else {
    [row] = await db.insert(hrInterviewAnswersTable)
      .values({ userId, categoryId, questionText, answerText })
      .returning();
  }

  res.status(201).json({ ...row, savedAt: row.savedAt.toISOString() });
});

export default router;
