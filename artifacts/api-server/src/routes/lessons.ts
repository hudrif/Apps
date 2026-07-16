import { Router } from "express";
import { eq, like, or } from "drizzle-orm";
import { db, lessonsTable, vocabItemsTable } from "@workspace/db";

const router = Router();

router.get("/lessons", async (req, res): Promise<void> => {
  const { category } = req.query;
  let rows;
  if (category && typeof category === "string") {
    rows = await db.select().from(lessonsTable).where(eq(lessonsTable.category, category));
  } else {
    rows = await db.select().from(lessonsTable);
  }

  const vocabCounts = await db.select().from(vocabItemsTable);
  const countMap: Record<number, number> = {};
  for (const v of vocabCounts) {
    countMap[v.lessonId] = (countMap[v.lessonId] || 0) + 1;
  }

  const result = rows.map((l) => ({
    id: l.id,
    title: l.title,
    category: l.category,
    description: l.description,
    vocabCount: countMap[l.id] || 0,
    difficulty: l.difficulty,
    isFeatured: l.isFeatured,
    imageEmoji: l.imageEmoji ?? null,
  }));

  res.json(result);
});

router.get("/lessons/featured", async (req, res): Promise<void> => {
  const rows = await db.select().from(lessonsTable).where(eq(lessonsTable.isFeatured, true));
  const vocabCounts = await db.select().from(vocabItemsTable);
  const countMap: Record<number, number> = {};
  for (const v of vocabCounts) {
    countMap[v.lessonId] = (countMap[v.lessonId] || 0) + 1;
  }
  const result = rows.map((l) => ({
    id: l.id,
    title: l.title,
    category: l.category,
    description: l.description,
    vocabCount: countMap[l.id] || 0,
    difficulty: l.difficulty,
    isFeatured: l.isFeatured,
    imageEmoji: l.imageEmoji ?? null,
  }));
  res.json(result);
});

router.get("/lessons/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [lesson] = await db.select().from(lessonsTable).where(eq(lessonsTable.id, id));
  if (!lesson) {
    res.status(404).json({ error: "Lesson not found" });
    return;
  }

  const vocabItems = await db.select().from(vocabItemsTable).where(eq(vocabItemsTable.lessonId, id));

  res.json({
    id: lesson.id,
    title: lesson.title,
    category: lesson.category,
    description: lesson.description,
    difficulty: lesson.difficulty,
    isFeatured: lesson.isFeatured,
    imageEmoji: lesson.imageEmoji ?? null,
    culturalNote: lesson.culturalNote,
    vocabItems: vocabItems.map((v) => ({
      id: v.id,
      lessonId: v.lessonId,
      spanish: v.spanish,
      english: v.english,
      pronunciation: v.pronunciation,
      eqContext: v.eqContext ?? null,
      exampleSentence: v.exampleSentence,
      exampleTranslation: v.exampleTranslation,
      tags: v.tags ?? null,
    })),
  });
});

export default router;
