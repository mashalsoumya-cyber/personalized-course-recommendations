import { CheckCircle, Clock, PlayCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RecommendedCourses from "../components/RecommendedCourses.jsx";
import { api, getToken } from "../services/api.js";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api(`/courses/${id}`).then(setCourse);
    if (getToken()) {
      api(`/progress/${id}`).then(setProgress).catch(() => {});
      api(`/quizzes/${id}`).then(setQuiz).catch(() => {});
    }
  }, [id]);

  async function enroll() {
    try {
      await api(`/enrollments/${id}`, { method: "POST" });
      setMessage("Enrollment successful. You can now track lesson progress.");
      const nextProgress = await api(`/progress/${id}`);
      setProgress(nextProgress);
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function completeLesson(lessonId) {
    const nextProgress = await api(`/progress/${id}`, {
      method: "PUT",
      body: JSON.stringify({ lessonId })
    });
    setProgress(nextProgress);
  }

  async function submitQuiz() {
    const result = await api(`/quizzes/${id}/submit`, {
      method: "POST",
      body: JSON.stringify({ answers: Object.values(answers) })
    });
    setQuizResult(result);
  }

  if (!course) return <p className="muted">Loading course...</p>;

  const completed = (progress?.completedLessons || []).map(String);

  return (
    <div>
      <section className="course-detail">
        <img src={course.thumbnail} alt={course.title} />
        <div>
          <p className="eyebrow">{course.category} • {course.level}</p>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="tag-row">{course.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          <button className="primary-button" onClick={enroll}>{getToken() ? "Enroll / Continue" : "Login required to enroll"}</button>
          {message && <p className="muted">{message}</p>}
          {progress && <div className="progress-bar"><span style={{ width: `${progress.progressPercent || 0}%` }} /></div>}
          {progress && <p className="muted">{progress.progressPercent || 0}% complete</p>}
        </div>
      </section>

      <section className="section-block">
        <div className="section-title"><h2>Lessons</h2></div>
        <div className="lesson-list">
          {course.lessons.map((lesson) => (
            <div className="lesson-item" key={lesson._id}>
              <PlayCircle />
              <div>
                <strong>{lesson.title}</strong>
                <span><Clock size={14} /> {lesson.durationMinutes} min</span>
              </div>
              {completed.includes(String(lesson._id)) ? (
                <span className="done"><CheckCircle size={18} /> Done</span>
              ) : (
                <button className="ghost-button" disabled={!getToken()} onClick={() => completeLesson(lesson._id)}>Mark complete</button>
              )}
            </div>
          ))}
        </div>
      </section>

      {quiz && (
        <section className="section-block quiz-box">
          <div className="section-title"><h2>{quiz.title}</h2></div>
          {quiz.questions.map((question, index) => (
            <div className="question" key={question.question}>
              <strong>{index + 1}. {question.question}</strong>
              <div className="chip-row">
                {question.options.map((option, optionIndex) => (
                  <button className={answers[index] === optionIndex ? "chip active" : "chip"} key={option} onClick={() => setAnswers({ ...answers, [index]: optionIndex })}>{option}</button>
                ))}
              </div>
            </div>
          ))}
          <button className="primary-button" onClick={submitQuiz}>Submit quiz</button>
          {quizResult && <p className="muted">Score: {quizResult.scorePercent}% • {quizResult.passed ? "Passed" : "Try again"}</p>}
        </section>
      )}

      <RecommendedCourses title="Because you viewed this course" endpoint={`/recommendations/similar/${id}`} />
    </div>
  );
}

