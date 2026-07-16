import { Router, type IRouter } from "express";
import healthRouter from "./health";
import lessonsRouter from "./lessons";
import vocabRouter from "./vocab";
import quizRouter from "./quiz";
import progressRouter from "./progress";

const router: IRouter = Router();

router.use(healthRouter);
router.use(lessonsRouter);
router.use(vocabRouter);
router.use(quizRouter);
router.use(progressRouter);

export default router;
