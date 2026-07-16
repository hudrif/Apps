import { Router } from "express";
import { eq, like, or, sql } from "drizzle-orm";
import { db, vocabItemsTable } from "@workspace/db";

const router = Router();

router.get("/vocab", async (req, res): Promise<void> => {
  const { q, lessonId } = req.query;
  let rows;

  if (lessonId) {
    const lid = parseInt(String(lessonId), 10);
    rows = await db.select().from(vocabItemsTable).where(eq(vocabItemsTable.lessonId, lid));
  } else if (q && typeof q === "string") {
    const pattern = `%${q.toLowerCase()}%`;
    rows = await db
      .select()
      .from(vocabItemsTable)
      .where(
        or(
          like(sql`lower(${vocabItemsTable.spanish})`, pattern),
          like(sql`lower(${vocabItemsTable.english})`, pattern)
        )
      );
  } else {
    rows = await db.select().from(vocabItemsTable);
  }

  res.json(
    rows.map((v) => ({
      id: v.id,
      lessonId: v.lessonId,
      spanish: v.spanish,
      english: v.english,
      pronunciation: v.pronunciation,
      eqContext: v.eqContext ?? null,
      exampleSentence: v.exampleSentence,
      exampleTranslation: v.exampleTranslation,
      tags: v.tags ?? null,
    }))
  );
});

router.get("/vocab/phrase-of-the-day", async (req, res): Promise<void> => {
  // Use day-of-year to deterministically pick a daily phrase
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  const all = await db.select().from(vocabItemsTable);
  if (all.length === 0) {
    res.status(404).json({ error: "No vocab available" });
    return;
  }
  const item = all[dayOfYear % all.length];
  res.json({
    id: item.id,
    lessonId: item.lessonId,
    spanish: item.spanish,
    english: item.english,
    pronunciation: item.pronunciation,
    eqContext: item.eqContext ?? null,
    exampleSentence: item.exampleSentence,
    exampleTranslation: item.exampleTranslation,
    tags: item.tags ?? null,
  });
});

router.get("/vocab/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const [item] = await db.select().from(vocabItemsTable).where(eq(vocabItemsTable.id, id));
  if (!item) {
    res.status(404).json({ error: "Vocab item not found" });
    return;
  }
  res.json({
    id: item.id,
    lessonId: item.lessonId,
    spanish: item.spanish,
    english: item.english,
    pronunciation: item.pronunciation,
    eqContext: item.eqContext ?? null,
    exampleSentence: item.exampleSentence,
    exampleTranslation: item.exampleTranslation,
    tags: item.tags ?? null,
  });
});

export default router;
