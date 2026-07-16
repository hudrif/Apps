import { Router } from "express";
import { db, progressTable, lessonsTable, vocabItemsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/progress", async (req, res): Promise<void> => {
  const rows = await db.select().from(progressTable).orderBy(desc(progressTable.completedAt));
  res.json(
    rows.map((p) => ({
      id: p.id,
      lessonId: p.lessonId,
      completedAt: p.completedAt.toISOString(),
      score: p.score ?? null,
      vocabReviewed: p.vocabReviewed,
    }))
  );
});

router.post("/progress/update", async (req, res): Promise<void> => {
  const { lessonId, vocabReviewed, score } = req.body as {
    lessonId: number;
    vocabReviewed: number;
    score?: number | null;
  };

  if (!lessonId) {
    res.status(400).json({ error: "lessonId is required" });
    return;
  }

  const [inserted] = await db
    .insert(progressTable)
    .values({ lessonId, vocabReviewed: vocabReviewed ?? 0, score: score ?? null })
    .returning();

  res.json({
    id: inserted.id,
    lessonId: inserted.lessonId,
    completedAt: inserted.completedAt.toISOString(),
    score: inserted.score ?? null,
    vocabReviewed: inserted.vocabReviewed,
  });
});

router.get("/stats", async (req, res): Promise<void> => {
  const [lessons, vocab, progress] = await Promise.all([
    db.select().from(lessonsTable),
    db.select().from(vocabItemsTable),
    db.select().from(progressTable),
  ]);

  const completedLessonIds = new Set(progress.map((p) => p.lessonId));
  const categories = [...new Set(lessons.map((l) => l.category))];

  res.json({
    totalLessons: lessons.length,
    totalVocab: vocab.length,
    lessonsCompleted: completedLessonIds.size,
    vocabLearned: progress.reduce((sum, p) => sum + p.vocabReviewed, 0),
    categories,
    streakDays: progress.length > 0 ? 1 : 0,
  });
});

export default router;
