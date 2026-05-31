import { Award, BookOpen, Target, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import RecommendedCourses from "../components/RecommendedCourses.jsx";
import { api, getUser } from "../services/api.js";

export default function Dashboard() {
  const user = getUser();
  const [enrollments, setEnrollments] = useState([]);
  const [skillGap, setSkillGap] = useState(null);

  useEffect(() => {
    api("/enrollments/mine").then(setEnrollments).catch(() => setEnrollments([]));
    api("/recommendations/skill-gap").then(setSkillGap).catch(() => setSkillGap(null));
  }, []);

  const active = enrollments.filter((item) => item.status === "active").length;
  const avgProgress = enrollments.length
    ? Math.round(enrollments.reduce((sum, item) => sum + (item.progress?.progressPercent || 0), 0) / enrollments.length)
    : 0;

  return (
    <div>
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Learner dashboard</p>
          <h1>Hi {user?.name || "Student"}, keep building your proof of work.</h1>
          <p>Your home feed mixes interests, selected skills, enrolled-course signals, and skill-gap suggestions.</p>
          <Link className="primary-button" to="/courses">Browse courses</Link>
        </div>
        <div className="stats-grid">
          <Stat icon={<BookOpen />} label="Enrolled" value={enrollments.length} />
          <Stat icon={<TrendingUp />} label="Avg progress" value={`${avgProgress}%`} />
          <Stat icon={<Award />} label="Active" value={active} />
          <Stat icon={<Target />} label="Goal" value={user?.targetRole || "Full Stack"} />
        </div>
      </section>

      {skillGap && (
        <section className="section-block skill-gap">
          <div>
            <p className="eyebrow">Skill gap</p>
            <h2>{skillGap.targetRole}</h2>
            <p>Missing skills: {skillGap.missingSkills.join(", ") || "No major gaps. Nice work."}</p>
          </div>
        </section>
      )}

      <RecommendedCourses />
      {skillGap?.courses?.length > 0 && (
        <RecommendedCourses title="Skill-gap suggestions" endpoint="/recommendations/skill-gap" />
      )}
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="stat-card">
      {icon}
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

