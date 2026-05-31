import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import Progress from "../models/Progress.js";

export async function enrollCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    let enrollment = await Enrollment.findOne({ user: req.user._id, course: course._id }).populate("course");
    if (!enrollment) {
      enrollment = await Enrollment.create({ user: req.user._id, course: course._id });
      enrollment = await enrollment.populate("course");
      await Course.findByIdAndUpdate(course._id, { $inc: { studentsCount: 1 } });
    }

    await Progress.findOneAndUpdate(
      { user: req.user._id, course: course._id },
      { user: req.user._id, course: course._id },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json(enrollment);
  } catch (error) {
    if (error.code === 11000) {
      res.status(409);
      return next(new Error("You are already enrolled in this course"));
    }
    next(error);
  }
}

export async function getMyEnrollments(req, res, next) {
  try {
    const enrollments = await Enrollment.find({ user: req.user._id })
      .populate("course")
      .sort({ createdAt: -1 });

    const progress = await Progress.find({ user: req.user._id });
    const progressByCourse = new Map(progress.map((item) => [String(item.course), item]));

    res.json(
      enrollments.map((enrollment) => ({
        ...enrollment.toObject(),
        progress: progressByCourse.get(String(enrollment.course._id)) || null
      }))
    );
  } catch (error) {
    next(error);
  }
}
