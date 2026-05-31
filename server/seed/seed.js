import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import Progress from "../models/Progress.js";
import Quiz from "../models/Quiz.js";
import User from "../models/User.js";

dotenv.config();

const courses = [
  {
    title: "MERN Stack Web Development Bootcamp",
    subtitle: "Build production-ready React, Node, Express, and MongoDB apps",
    description: "A practical full stack course covering React UI, REST APIs, MongoDB schema design, JWT auth, and deployment basics.",
    instructor: "Aarav Sharma",
    category: "Web Development",
    level: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    tags: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    skills: ["React", "Node.js", "MongoDB", "Authentication"],
    lessons: [
      { title: "MERN project architecture", durationMinutes: 18, content: "Understand client-server structure." },
      { title: "Building REST APIs", durationMinutes: 28, content: "Create Express routes and controllers." },
      { title: "React dashboard UI", durationMinutes: 32, content: "Connect React to backend APIs." }
    ],
    rating: 4.8,
    studentsCount: 1240
  },
  {
    title: "AI Foundations for Developers",
    subtitle: "Learn how AI products are designed and integrated",
    description: "Introductory AI course for developers covering machine learning concepts, prompts, recommendations, and practical AI app patterns.",
    instructor: "Neha Iyer",
    category: "Artificial Intelligence",
    level: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    tags: ["AI", "Machine Learning", "Recommendations", "Python"],
    skills: ["AI", "Machine Learning", "Python"],
    lessons: [
      { title: "What is AI?", durationMinutes: 20, content: "Core AI concepts." },
      { title: "Recommendation systems", durationMinutes: 30, content: "Content and collaborative filtering." },
      { title: "AI product workflow", durationMinutes: 25, content: "Build useful AI features." }
    ],
    rating: 4.7,
    studentsCount: 980
  },
  {
    title: "Data Science with Python",
    subtitle: "Analyze data and build your first ML model",
    description: "Learn Python, pandas, visualization, statistics, and beginner machine learning for data science roles.",
    instructor: "Kavya Menon",
    category: "Data Science",
    level: "Intermediate",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    tags: ["Python", "Pandas", "Statistics", "Machine Learning"],
    skills: ["Python", "Data Analysis", "Statistics", "Machine Learning"],
    lessons: [
      { title: "Python data toolkit", durationMinutes: 24, content: "Use pandas and notebooks." },
      { title: "Exploratory data analysis", durationMinutes: 30, content: "Find insights in data." },
      { title: "First ML model", durationMinutes: 35, content: "Train and evaluate a model." }
    ],
    rating: 4.6,
    studentsCount: 870
  },
  {
    title: "Cybersecurity Essentials",
    subtitle: "Protect apps, networks, and user data",
    description: "A beginner-friendly security course about secure authentication, web risks, network security, Linux, and incident response.",
    instructor: "Rohan Das",
    category: "Cybersecurity",
    level: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
    tags: ["Security", "Linux", "Network Security", "OWASP"],
    skills: ["Security", "Linux", "Network Security", "Risk"],
    lessons: [
      { title: "Security mindset", durationMinutes: 18, content: "Think like a defender." },
      { title: "Common web risks", durationMinutes: 27, content: "Understand OWASP issues." },
      { title: "Secure login systems", durationMinutes: 22, content: "Protect user accounts." }
    ],
    rating: 4.5,
    studentsCount: 720
  },
  {
    title: "Advanced React Patterns",
    subtitle: "Reusable components, hooks, and frontend architecture",
    description: "Improve React apps with custom hooks, protected routes, API state, performance, and maintainable component patterns.",
    instructor: "Mira Kapoor",
    category: "Frontend Development",
    level: "Advanced",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
    tags: ["React", "Hooks", "Frontend", "Performance"],
    skills: ["React", "Frontend Architecture", "API Integration"],
    lessons: [
      { title: "Component composition", durationMinutes: 28, content: "Design reusable interfaces." },
      { title: "Custom hooks", durationMinutes: 30, content: "Extract shared behavior." },
      { title: "Frontend performance", durationMinutes: 33, content: "Make React fast." }
    ],
    rating: 4.9,
    studentsCount: 660
  },
  {
    title: "Backend APIs with Node and Express",
    subtitle: "Design clean REST APIs for real products",
    description: "Create Express APIs with controllers, middleware, validation, MongoDB models, error handling, and JWT protection.",
    instructor: "Zoya Khan",
    category: "Backend Development",
    level: "Intermediate",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    tags: ["Node.js", "Express", "REST API", "JWT", "MongoDB"],
    skills: ["Node.js", "Express", "REST API", "Authentication"],
    lessons: [
      { title: "Express server setup", durationMinutes: 20, content: "Start a backend project." },
      { title: "Controllers and routes", durationMinutes: 26, content: "Organize API code." },
      { title: "JWT middleware", durationMinutes: 31, content: "Protect private endpoints." }
    ],
    rating: 4.7,
    studentsCount: 810
  }
];

async function seed() {
  await connectDB();
  await Promise.all([
    User.deleteMany({}),
    Course.deleteMany({}),
    Enrollment.deleteMany({}),
    Progress.deleteMany({}),
    Quiz.deleteMany({})
  ]);

  const demoUser = await User.create({
    name: "Demo Student",
    email: "student@example.com",
    password: "password123",
    interests: ["Web Development", "AI", "Data Science"],
    skills: ["HTML", "CSS", "JavaScript", "React"],
    targetRole: "Full Stack Developer"
  });

  await User.create({
    name: "Admin Mentor",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
    interests: ["EdTech"],
    skills: ["Teaching", "Product"]
  });

  const createdCourses = await Course.insertMany(courses);
  await Quiz.insertMany(
    createdCourses.map((course) => ({
      course: course._id,
      title: `${course.title} Quiz`,
      questions: [
        {
          question: `Which category best matches ${course.title}?`,
          options: ["Cooking", course.category, "Travel", "Music"],
          answerIndex: 1
        },
        {
          question: "Why do learners track progress?",
          options: ["To measure completion", "To delete courses", "To hide lessons", "To remove auth"],
          answerIndex: 0
        }
      ]
    }))
  );

  const firstCourse = createdCourses[0];
  await Enrollment.create({ user: demoUser._id, course: firstCourse._id });
  await Progress.create({
    user: demoUser._id,
    course: firstCourse._id,
    completedLessons: [firstCourse.lessons[0]._id],
    progressPercent: 33,
    lastLessonTitle: firstCourse.lessons[0].title
  });

  console.log("Seed completed");
  console.log("Demo login: student@example.com / password123");
  await mongoose.connection.close();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
