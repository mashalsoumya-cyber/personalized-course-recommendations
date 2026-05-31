import { Star, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function CourseCard({ course, action }) {
  return (
    <article className="course-card">
      <img src={course.thumbnail} alt={course.title} />
      <div className="course-card-body">
        <div className="course-meta">
          <span>{course.category}</span>
          <span>{course.level}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.subtitle || course.description}</p>
        <div className="tag-row">
          {course.skills?.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}
        </div>
        <div className="card-footer">
          <span><Star size={16} fill="currentColor" /> {course.rating}</span>
          <span><Users size={16} /> {course.studentsCount}</span>
          {action || <Link className="small-link" to={`/courses/${course._id}`}>View</Link>}
        </div>
      </div>
    </article>
  );
}

