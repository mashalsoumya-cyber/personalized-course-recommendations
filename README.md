# Online Learning & Course Recommendation Platform

A full-stack MERN EdTech project where learners register, create a profile, browse courses, enroll, track lesson progress, take quizzes, and receive personalized recommendations.

## Simple Explanation

This platform works like a mini Coursera/Udemy clone. A student signs up, selects interests such as Web Development, AI, Data Science, or Cybersecurity, browses courses, enrolls, completes lessons, and sees courses recommended for them.

## Technical Explanation

The project uses React for the frontend, Express and Node.js for REST APIs, MongoDB with Mongoose for data storage, and JWT for authentication. The recommendation engine is a hybrid beginner-friendly recommender that combines:

- User interests
- User skills
- Course category
- Course tags
- Course skill outcomes
- Completed/enrolled course signals
- Exclusion of already enrolled courses

Workflow:

```text
User registration
  -> profile creation
  -> skill and interest selection
  -> course browsing
  -> recommendation engine
  -> enrollment
  -> lesson progress tracking
  -> learner dashboard
```

## Problem Statement

Learners often struggle to choose the right course from a large catalog. EdTech platforms need better discovery, personalization, and completion tracking. This project solves that by combining LMS features with course recommendations.

## Why This Is Useful

- Students: find relevant courses and track progress.
- Learners: get a personalized home feed and skill-gap suggestions.
- EdTech companies: improve course discovery and engagement.
- Colleges: recommend learning paths for students.
- Trainers: organize course content and monitor completion.

## Tech Stack Options

### Option A: Easy

- React
- Node.js
- Express
- MongoDB
- CSS or Bootstrap
- Basic skill/tag recommendation logic

### Option B: Intermediate, selected for this project

- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- REST APIs
- Modular controllers/routes/models
- Hybrid content recommendation logic
- Progress and quiz module

### Option C: Advanced

- Next.js
- NestJS
- PostgreSQL + Prisma
- FastAPI recommendation microservice
- Redis jobs
- Meilisearch/Elasticsearch
- Docker and Playwright tests

Best option for students: **Option B**. It is complete, industry-relevant, and achievable for a full-stack course project.

## Architecture

```text
client/ React app
  pages: Login, Register, Dashboard, Courses, Course Detail, My Learning
  components: Navbar, CourseCard, RecommendedCourses
  services: API helper with JWT token

server/ Express API
  auth APIs
  course APIs
  enrollment APIs
  progress APIs
  quiz APIs
  recommendation APIs

MongoDB
  users
  courses
  enrollments
  progresses
  quizzes
```

API flow:

```text
React page -> API service -> Express route -> Controller -> Mongoose model -> MongoDB
```

Recommendation flow:

```text
User interests + skills + completed course signals
  -> compare with course category/tags/skills
  -> score matching courses
  -> remove enrolled courses
  -> return top recommendations
```

## Features

- Student registration and login
- JWT protected routes
- Learner profile with interests, skills, and target role
- Course catalog with search, category, and level filters
- Course detail page with lesson list
- Course enrollment
- Progress tracking by completed lessons
- Quiz viewing and scoring
- Home feed recommendations
- Similar courses: "Because you viewed this course"
- Skill-gap suggestions by target role
- Seed script with sample users, courses, enrollments, progress, and quizzes

## Folder Structure

```text
Online-Learning-Course-Recommendation-Platform/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── utils/
│   ├── package.json
│   └── server.js
├── docs/
├── README.md
├── .gitignore
└── package.json
```

Folder explanation:

- `client/`: React frontend.
- `components/`: reusable UI pieces.
- `pages/`: route-level screens.
- `services/`: API helper and session handling.
- `server/`: Node/Express backend.
- `models/`: MongoDB schemas.
- `controllers/`: API business logic.
- `routes/`: endpoint definitions.
- `middleware/`: JWT and error middleware.
- `seed/`: sample database data.
- `docs/`: proof plan, screenshots, and interview prep.

## Installation Guide

Install Node.js from [nodejs.org](https://nodejs.org/).

Install MongoDB locally or use MongoDB Atlas.

Create backend environment file:

```bash
cp server/.env.example server/.env
```

For Windows PowerShell:

```powershell
Copy-Item server/.env.example server/.env
```

Install dependencies:

```bash
npm run install:all
```

Seed the database:

```bash
npm run seed
```

Run both apps:

```bash
npm run dev
```

Run separately:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

Local URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

Demo login:

```text
student@example.com
password123
```

## Environment Variables

`server/.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/online_learning_recommendation
JWT_SECRET=change_this_secret_for_real_projects
CLIENT_URL=http://localhost:5173
```

Never upload `.env`. Use `.env.example` on GitHub.

## API Endpoints

Auth:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Courses:

- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses`

Enrollments:

- `GET /api/enrollments/mine`
- `POST /api/enrollments/:courseId`

Progress:

- `GET /api/progress/:courseId`
- `PUT /api/progress/:courseId`

Recommendations:

- `GET /api/recommendations/for-you`
- `GET /api/recommendations/similar/:courseId`
- `GET /api/recommendations/skill-gap`

Quizzes:

- `GET /api/quizzes/:courseId`
- `POST /api/quizzes/:courseId/submit`

## Phase-Wise Implementation Plan

| Phase | What to do | Why | Expected output | Common beginner mistake |
|---|---|---|---|---|
| 1 Setup | Create client/server folders | Clean architecture | Project opens correctly | Mixing frontend and backend code |
| 2 Frontend | Build React pages | User experience | Pages and navigation | No reusable components |
| 3 Backend | Create Express server | API foundation | Server runs | Not using controllers/routes |
| 4 MongoDB | Connect Mongoose | Persistent data | Database connected | Wrong connection string |
| 5 Auth | JWT register/login | Secure private pages | Token-based login | Storing token incorrectly |
| 6 Course module | Course model and APIs | Catalog feature | Course list/detail | Missing search/filter |
| 7 Enrollment | User-course relation | LMS behavior | My Learning page | Duplicate enrollments |
| 8 Recommendation | Score courses | Personalization | Home recommendations | Recommending enrolled courses |
| 9 Progress | Track lessons | Completion proof | Progress percentage | Not validating course lessons |
| 10 UI polish | Responsive layout | Portfolio quality | Clean screens | Text overflow on mobile |
| 11 Testing | Run app and APIs | Confidence | Working demo | Skipping seed data |
| 12 GitHub | README and screenshots | Proof of work | Recruiter-ready repo | Uploading `.env` |

## Virtual Simulation

1. Seed the database.
2. Login as `student@example.com`.
3. Browse Web Development, AI, Data Science, and Cybersecurity courses.
4. Open a course detail page.
5. Enroll in a course.
6. Mark lessons complete.
7. Submit the quiz.
8. Return to the dashboard.
9. Check recommended courses and skill-gap suggestions.

Screenshots to upload:

- Register page
- Login page
- Learner dashboard
- Course listing page
- Course detail page
- Recommended courses section
- Enrolled courses page
- Progress tracking section
- MongoDB collections
- API test in Postman/Thunder Client
- GitHub repository preview

## GitHub Upload Steps

Recommended repo name:

```text
online-learning-course-recommendation-platform
```

Description:

```text
MERN full-stack EdTech LMS with JWT auth, course enrollment, progress tracking, quizzes, and hybrid course recommendations.
```

Tags:

```text
mern-stack, react, nodejs, express, mongodb, mongoose, jwt, edtech, lms, recommendation-system, full-stack-project
```

Commands:

```bash
git init
git add .
git commit -m "Initial MERN LMS recommendation platform"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

Suggested commit messages:

- `Setup MERN project structure`
- `Add authentication APIs and user model`
- `Add course catalog and enrollment module`
- `Add progress tracking and quizzes`
- `Add hybrid recommendation endpoints`
- `Build React learner dashboard`
- `Add README and screenshots guide`

## Proof-Building Strategy

| Day | Work | Commit | Screenshot |
|---|---|---|---|
| Day 1 | Frontend setup | `Setup React client` | Home/courses shell |
| Day 2 | Backend setup | `Setup Express API` | API root response |
| Day 3 | Database models | `Add Mongoose schemas` | MongoDB collections |
| Day 4 | Authentication | `Add JWT auth` | Register/login pages |
| Day 5 | Course module | `Add course catalog` | Course listing/detail |
| Day 6 | Recommendation module | `Add recommendation engine` | Recommended courses |
| Day 7 | Enrollment/progress | `Add enrollment and progress tracking` | My Learning page |
| Day 8 | Documentation | `Add portfolio README` | GitHub repo preview |

## Learning Outcomes

- MERN full-stack architecture
- REST API design
- JWT authentication
- MongoDB schema relationships
- Protected frontend routes
- Course enrollment logic
- Progress tracking
- Beginner recommendation systems
- Portfolio documentation

## Interview Preparation

### 1. Explain your project.

I built a full-stack EdTech platform where students can register, log in, browse courses, enroll, track lesson progress, take quizzes, and get personalized course recommendations. The project uses React, Node.js, Express, MongoDB, Mongoose, and JWT. The recommendation engine matches user interests and skills with course categories, tags, and skills, while excluding courses the user has already enrolled in.

### 2. What problem does this project solve?

It solves the problem of course discovery. Learners often do not know what to learn next, so the platform recommends relevant courses and tracks progress to improve completion.

### 3. What tech stack did you use?

React and Vite for frontend, Node.js and Express for backend, MongoDB and Mongoose for database, JWT for authentication, and REST APIs for communication.

### 4. What are the main features?

Authentication, course catalog, course detail page, enrollment, progress tracking, quizzes, dashboard, home recommendations, similar courses, and skill-gap suggestions.

### 5. How does the recommendation system work?

It scores courses by comparing the learner's interests, skills, and completed course signals with each course's category, tags, and skills. It removes already enrolled courses and returns the highest-scoring courses.

### 6. What collections did you create?

Users, Courses, Enrollments, Progresses, and Quizzes.

### 7. How did you implement authentication?

The backend validates user credentials, creates a JWT, and the frontend stores the token in localStorage. Protected requests send the token in the Authorization header.

### 8. What CRUD operations are used?

Users can read courses, create enrollments, read their enrollments, update progress, and submit quiz answers.

### 9. What challenges did you face?

Connecting protected frontend screens to JWT APIs, avoiding duplicate enrollments, calculating progress percentage, and designing recommendation logic that is simple but explainable.

### 10. How can this project be improved?

Add instructor dashboards, admin approval, certificates, payment gateway, real video hosting, ratings, deep AI recommendations, notifications, and deployment with Docker.

## HR Explanation

This is a practical full-stack EdTech product. It shows that I can build complete user flows, connect frontend and backend, design database models, protect routes with authentication, and add business logic such as recommendations.

## Technical Explanation

The client sends requests to Express APIs. Express routes call controllers, controllers use Mongoose models, and MongoDB stores the data. JWT middleware protects user-specific routes. The recommender calculates course scores using overlap between user profile signals and course metadata.
