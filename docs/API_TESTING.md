# API Testing Guide

Use Postman, Thunder Client, or REST Client.

## 1. Register

`POST http://localhost:5000/api/auth/register`

```json
{
  "name": "Test Student",
  "email": "test@example.com",
  "password": "password123",
  "interests": ["AI", "Web Development"],
  "skills": ["JavaScript", "React"],
  "targetRole": "Full Stack Developer"
}
```

## 2. Login

`POST http://localhost:5000/api/auth/login`

```json
{
  "email": "student@example.com",
  "password": "password123"
}
```

Copy the token and send it as:

```text
Authorization: Bearer YOUR_TOKEN
```

## 3. Get Courses

`GET http://localhost:5000/api/courses`

## 4. Enroll

`POST http://localhost:5000/api/enrollments/COURSE_ID`

## 5. Update Progress

`PUT http://localhost:5000/api/progress/COURSE_ID`

```json
{
  "lessonId": "LESSON_ID"
}
```

## 6. Recommendations

`GET http://localhost:5000/api/recommendations/for-you`

