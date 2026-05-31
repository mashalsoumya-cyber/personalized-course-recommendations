import express from "express";
import { getProgress, updateProgress } from "../controllers/progressController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:courseId", protect, getProgress);
router.put("/:courseId", protect, updateProgress);

export default router;

