import express from "express";
import { getQuizByCourse, submitQuiz } from "../controllers/quizController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:courseId", protect, getQuizByCourse);
router.post("/:courseId/submit", protect, submitQuiz);

export default router;
