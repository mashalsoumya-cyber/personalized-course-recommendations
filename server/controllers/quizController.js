import Quiz from "../models/Quiz.js";

export async function getQuizByCourse(req, res, next) {
  try {
    const quiz = await Quiz.findOne({ course: req.params.courseId }).select("-questions.answerIndex");
    if (!quiz) {
      res.status(404);
      throw new Error("Quiz not found");
    }
    res.json(quiz);
  } catch (error) {
    next(error);
  }
}

export async function submitQuiz(req, res, next) {
  try {
    const quiz = await Quiz.findOne({ course: req.params.courseId });
    if (!quiz) {
      res.status(404);
      throw new Error("Quiz not found");
    }

    const answers = req.body.answers || [];
    const correct = quiz.questions.reduce((total, question, index) => {
      return total + (Number(answers[index]) === question.answerIndex ? 1 : 0);
    }, 0);
    const scorePercent = Math.round((correct / quiz.questions.length) * 100);

    res.json({
      scorePercent,
      correct,
      total: quiz.questions.length,
      passed: scorePercent >= quiz.passPercent
    });
  } catch (error) {
    next(error);
  }
}

