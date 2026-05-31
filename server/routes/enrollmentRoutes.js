import express from "express";
import { enrollCourse, getMyEnrollments } from "../controllers/enrollmentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/mine", protect, getMyEnrollments);
router.post("/:courseId", protect, enrollCourse);

export default router;

