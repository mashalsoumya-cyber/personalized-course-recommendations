import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import CourseCard from "../components/CourseCard.jsx";
import { api } from "../services/api.js";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [filters, setFilters] = useState({ search: "", category: "", level: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
    api(`/courses?${params.toString()}`)
      .then(setCourses)
      .finally(() => setLoading(false));
  }, [filters]);

  const categories = useMemo(() => [...new Set(courses.map((course) => course.category))], [courses]);

  return (
    <div>
      <section className="catalog-header">
        <div>
          <p className="eyebrow">Course catalog</p>
          <h1>Find courses for your next skill jump</h1>
        </div>
        <div className="filters">
          <label className="search-box"><Search size={18} /><input placeholder="Search courses" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} /></label>
          <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
            <option value="">All categories</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <select value={filters.level} onChange={(e) => setFilters({ ...filters, level: e.target.value })}>
            <option value="">All levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
      </section>
      {loading ? <p className="muted">Loading courses...</p> : (
        <div className="course-grid">
          {courses.map((course) => <CourseCard key={course._id} course={course} />)}
        </div>
      )}
    </div>
  );
}

