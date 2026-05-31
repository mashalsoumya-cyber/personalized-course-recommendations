import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard.jsx";
import { api } from "../services/api.js";

export default function EnrolledCourses() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api("/enrollments/mine").then(setItems);
  }, []);

  return (
    <div>
      <section className="catalog-header">
        <div>
          <p className="eyebrow">My learning</p>
          <h1>Enrolled courses and progress</h1>
        </div>
      </section>
      {!items.length && <p className="muted">No enrollments yet. <Link to="/courses">Browse courses</Link>.</p>}
      <div className="course-grid">
        {items.map((item) => (
          <CourseCard
            key={item._id}
            course={item.course}
            action={
              <Link className="small-link" to={`/courses/${item.course._id}`}>
                {item.progress?.progressPercent || 0}% done
              </Link>
            }
          />
        ))}
      </div>
    </div>
  );
}
