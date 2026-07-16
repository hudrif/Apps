import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, vocabItemsTable } from "@workspace/db";

const router = Router();

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

router.get("/quiz/:lessonId", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.lessonId) ? req.params.lessonId[0] : req.params.lessonId;
  const lessonId = parseInt(raw, 10);
  if (isNaN(lessonId)) {
    res.status(400).json({ error: "Invalid lessonId" });
    return;
  }

  const vocabItems = await db.select().from(vocabItemsTable).where(eq(vocabItemsTable.lessonId, lessonId));
  if (vocabItems.length === 0) {
    res.json([]);
    return;
  }

  // Get all vocab to use as distractor options
  const allVocab = await db.select().from(vocabItemsTable);

  const questions = vocabItems.slice(0, 10).map((item, idx) => {
    // Alternate question types for variety
    const type = idx % 2 === 0 ? "translate_to_english" : "translate_to_spanish";

    // Build 4 options: 1 correct + 3 distractors
    const distractors = shuffle(
      allVocab.filter((v) => v.id !== item.id)
    ).slice(0, 3);

    let question: string;
    let correctAnswer: string;
    let options: string[];

    if (type === "translate_to_english") {
      question = `What does "${item.spanish}" mean in English?`;
      correctAnswer = item.english;
      options = shuffle([item.english, ...distractors.map((d) => d.english)]);
    } else {
      question = `How do you say "${item.english}" in Spanish?`;
      correctAnswer = item.spanish;
      options = shuffle([item.spanish, ...distractors.map((d) => d.spanish)]);
    }

    return {
      id: idx + 1,
      vocabId: item.id,
      questionType: type,
      question,
      options,
      correctAnswer,
    };
  });

  res.json(questions);
});

router.post("/quiz/submit", async (req, res): Promise<void> => {
  const { lessonId, answers } = req.body as {
    lessonId: number;
    answers: Array<{ questionId: number; answer: string }>;
  };

  if (!lessonId || !Array.isArray(answers)) {
    res.status(400).json({ error: "Invalid submission" });
    return;
  }

  const vocabItems = await db.select().from(vocabItemsTable).where(eq(vocabItemsTable.lessonId, lessonId));
  const allVocab = await db.select().from(vocabItemsTable);

  // Regenerate questions the same way to validate answers
  const questions = vocabItems.slice(0, 10).map((item, idx) => {
    const type = idx % 2 === 0 ? "translate_to_english" : "translate_to_spanish";
    let correctAnswer: string;
    if (type === "translate_to_english") {
      correctAnswer = item.english;
    } else {
      correctAnswer = item.spanish;
    }
    return { id: idx + 1, correctAnswer };
  });

  const feedback = answers.map((a) => {
    const q = questions.find((q) => q.id === a.questionId);
    const correct = q ? q.correctAnswer.toLowerCase() === a.answer.toLowerCase() : false;
    return {
      questionId: a.questionId,
      correct,
      correctAnswer: q?.correctAnswer ?? "",
      yourAnswer: a.answer,
    };
  });

  const score = feedback.filter((f) => f.correct).length;
  const total = feedback.length;

  res.json({
    lessonId,
    score,
    total,
    percentage: total > 0 ? Math.round((score / total) * 100) : 0,
    feedback,
  });
});

export default router;
