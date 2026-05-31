import Course from "../models/Course.js";

export async function getCourses(req, res, next) {
  try {
    const { search = "", category = "", level = "" } = req.query;
    const query = {};

    if (search) query.$text = { $search: search };
    if (category) query.category = category;
    if (level) query.level = level;

    const courses = await Course.find(query).sort({ rating: -1, createdAt: -1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
}

export async function getCourseById(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }
    res.json(course);
  } catch (error) {
    next(error);
  }
}

export async function createCourse(req, res, next) {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
}

