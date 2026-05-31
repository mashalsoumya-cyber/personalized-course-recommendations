import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "../services/api.js";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "student@example.com", password: "password123" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      const data = await api("/auth/login", { method: "POST", body: JSON.stringify(form) });
      saveSession(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-layout">
      <form className="panel auth-panel" onSubmit={handleSubmit}>
        <h1>Welcome back</h1>
        <p>Continue your learning path and course recommendations.</p>
        {error && <div className="alert">{error}</div>}
        <label>Email<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        <button className="primary-button full">Login</button>
        <p className="muted">New learner? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  );
}

