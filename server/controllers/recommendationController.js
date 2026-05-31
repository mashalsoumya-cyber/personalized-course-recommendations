import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import Progress from "../models/Progress.js";

const roleSkills = {
  "Full Stack Developer": ["React", "Node.js", "MongoDB", "REST API", "Authentication"],
  "Data Scientist": ["Python", "Machine Learning", "Data Analysis", "Statistics"],
  "Cybersecurity Analyst": ["Network Security", "Linux", "Security", "Risk"],
  "AI Engineer": ["AI", "Machine Learning", "Python", "NLP"]
};

export async function recommendForUser(req, res, next) {
  try {
    const enrolled = await Enrollment.find({ user: req.user._id });
    const enrolledIds = enrolled.map((item) => String(item.course));
    const courses = await Course.find({ _id: { $nin: enrolledIds } });
    const completed = await Progress.find({ user: req.user._id, progressPercent: { $gte: 50 } }).populate("course");
    const watchedSignals = completed.flatMap((item) => [
      item.course?.category,
      ...(item.course?.tags || []),
      ...(item.course?.skills || [])
    ]);

    const recommended = scoreCourses(courses, [
      ...req.user.interests,
      ...req.user.skills,
      ...watchedSignals
    ]).slice(0, 8);

    res.json(recommended);
  } catch (error) {
    next(error);
  }
}

export async function recommendSimilar(req, res, next) {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    const courses = await Course.find({ _id: { $ne: course._id } });
    const recommended = scoreCourses(courses, [course.category, ...course.tags, ...course.skills]).slice(0, 4);
    res.json(recommended);
  } catch (error) {
    next(error);
  }
}

export async function recommendSkillGap(req, res, next) {
  try {
    const targetSkills = roleSkills[req.user.targetRole] || roleSkills["Full Stack Developer"];
    const missing = targetSkills.filter((skill) => !lowerList(req.user.skills).includes(skill.toLowerCase()));
    const enrolled = await Enrollment.find({ user: req.user._id });
    const enrolledIds = enrolled.map((item) => String(item.course));
    const courses = await Course.find({ _id: { $nin: enrolledIds } });
    const recommended = scoreCourses(courses, missing).slice(0, 6);

    res.json({ targetRole: req.user.targetRole, missingSkills: missing, courses: recommended });
  } catch (error) {
    next(error);
  }
}

function scoreCourses(courses, signals) {
  const normalizedSignals = lowerList(signals);

  return courses
    .map((course) => {
      const courseText = lowerList([course.title, course.category, ...course.tags, ...course.skills]);
      const overlap = courseText.filter((item) =>
        normalizedSignals.some((signal) => item.includes(signal) || signal.includes(item))
      ).length;
      const score = overlap * 10 + course.rating + Math.min(course.studentsCount / 100, 3);
      return { course, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.course);
}

function lowerList(items) {
  return [...new Set(items.filter(Boolean).map((item) => String(item).toLowerCase().trim()))];
}

