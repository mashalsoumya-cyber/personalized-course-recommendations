import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "../services/api.js";

const choices = ["Web Development", "AI", "Data Science", "Cybersecurity", "React", "Node.js", "Python"];

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    interests: ["Web Development"],
    skills: ["JavaScript"],
    targetRole: "Full Stack Developer"
  });
  const [error, setError] = useState("");

  function toggle(field, value) {
    const exists = form[field].includes(value);
    setForm({ ...form, [field]: exists ? form[field].filter((item) => item !== value) : [...form[field], value] });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      const data = await api("/auth/register", { method: "POST", body: JSON.stringify(form) });
      saveSession(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-layout wide">
      <form className="panel auth-panel" onSubmit={handleSubmit}>
        <h1>Create learner profile</h1>
        <p>Select interests and skills so LearnWise can personalize your feed.</p>
        {error && <div className="alert">{error}</div>}
        <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
        <label>Password<input type="password" minLength="6" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
        <label>Target role
          <select value={form.targetRole} onChange={(e) => setForm({ ...form, targetRole: e.target.value })}>
            <option>Full Stack Developer</option>
            <option>AI Engineer</option>
            <option>Data Scientist</option>
            <option>Cybersecurity Analyst</option>
          </select>
        </label>
        <div>
          <strong>Interests</strong>
          <div className="chip-row">{choices.map((item) => <button type="button" className={form.interests.includes(item) ? "chip active" : "chip"} onClick={() => toggle("interests", item)} key={item}>{item}</button>)}</div>
        </div>
        <div>
          <strong>Skills</strong>
          <div className="chip-row">{choices.map((item) => <button type="button" className={form.skills.includes(item) ? "chip active" : "chip"} onClick={() => toggle("skills", item)} key={item}>{item}</button>)}</div>
        </div>
        <button className="primary-button full">Register</button>
        <p className="muted">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
