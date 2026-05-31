import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import Progress from "../models/Progress.js";

export async function getProgress(req, res, next) {
  try {
    const progress = await Progress.findOne({ user: req.user._id, course: req.params.courseId });
    res.json(progress || { progressPercent: 0, completedLessons: [] });
  } catch (error) {
    next(error);
  }
}

export async function updateProgress(req, res, next) {
  try {
    const { lessonId, progressPercent } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    const lesson = course.lessons.id(lessonId);
    const completedLessons = lessonId ? { $addToSet: { completedLessons: lessonId } } : {};

    const existing = await Progress.findOne({ user: req.user._id, course: course._id });
    const completedCount = new Set([
      ...((existing?.completedLessons || []).map(String)),
      ...(lessonId ? [String(lessonId)] : [])
    ]).size;

    const calculatedPercent = Math.round((completedCount / Math.max(course.lessons.length, 1)) * 100);
    const nextPercent = Math.max(progressPercent || 0, calculatedPercent);

    const progress = await Progress.findOneAndUpdate(
      { user: req.user._id, course: course._id },
      {
        $set: {
          user: req.user._id,
          course: course._id,
          progressPercent: nextPercent,
          lastLessonTitle: lesson?.title || existing?.lastLessonTitle || ""
        },
        ...completedLessons
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    if (progress.progressPercent >= 100) {
      await Enrollment.findOneAndUpdate(
        { user: req.user._id, course: course._id },
        { status: "completed" }
      );
    }

    res.json(progress);
  } catch (error) {
    next(error);
  }
}

