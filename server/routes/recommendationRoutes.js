import express from "express";
import {
  recommendForUser,
  recommendSimilar,
  recommendSkillGap
} from "../controllers/recommendationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/for-you", protect, recommendForUser);
router.get("/skill-gap", protect, recommendSkillGap);
router.get("/similar/:courseId", recommendSimilar);

export default router;

