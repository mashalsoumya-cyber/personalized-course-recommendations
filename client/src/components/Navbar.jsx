import { BookOpen, GraduationCap, LayoutDashboard, LogOut } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { getToken, getUser, logout } from "../services/api.js";

export default function Navbar() {
  const navigate = useNavigate();
  const token = getToken();
  const user = getUser();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <GraduationCap size={28} />
        <span>LearnWise</span>
      </Link>
      <nav>
        <NavLink to="/courses"><BookOpen size={18} /> Courses</NavLink>
        {token && <NavLink to="/"><LayoutDashboard size={18} /> Dashboard</NavLink>}
        {token && <NavLink to="/enrolled">My Learning</NavLink>}
      </nav>
      <div className="nav-actions">
        {token ? (
          <>
            <span className="user-pill">{user?.name || "Student"}</span>
            <button className="icon-button" onClick={handleLogout} title="Log out">
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <>
            <Link className="ghost-button" to="/login">Login</Link>
            <Link className="primary-button" to="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}

