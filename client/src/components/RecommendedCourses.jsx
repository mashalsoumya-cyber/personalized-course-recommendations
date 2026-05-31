import { useEffect, useState } from "react";
import { api, getToken } from "../services/api.js";
import CourseCard from "./CourseCard.jsx";

export default function RecommendedCourses({ title = "Recommended for you", endpoint = "/recommendations/for-you" }) {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getToken() && endpoint.includes("for-you")) return;
    api(endpoint)
      .then((data) => setCourses(Array.isArray(data) ? data : data.courses || []))
      .catch((err) => setError(err.message));
  }, [endpoint]);

  if (error) return <p className="muted">{error}</p>;
  if (!courses.length) return null;

  return (
    <section className="section-block">
      <div className="section-title">
        <h2>{title}</h2>
      </div>
      <div className="course-grid compact">
        {courses.map((course) => <CourseCard key={course._id} course={course} />)}
      </div>
    </section>
  );
}

