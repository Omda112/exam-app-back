// modules/questions/questions.controller.js
import questionModel from "../../DB/models/question.model.js";
import examModel from "../../DB/models/exam.model.js";

/**
 * يحوّل Body من شكل A1..A4 إلى answers[]
 */
function normalizeAnswersFromBody(body) {
  const answers = [];
  ["A1", "A2", "A3", "A4", "A5", "A6"].forEach((k) => {
    if (body[k] !== undefined && body[k] !== null && String(body[k]).trim() !== "") {
      answers.push({ key: k, answer: String(body[k]) });
    }
  });
  return answers;
}


export const createQuestionsBulk = async (req, res) => {
  try {
    const { exam, subject = null, questions = [] } = req.body;

    if (!exam) {
      return res.status(400).json({ message: "exam is required" });
    }
    if (!questions.length) {
      return res.status(400).json({ message: "questions array is required" });
    }

    // اتأكد إن الامتحان موجود
    const examDoc = await examModel.findById(exam);
    if (!examDoc) {
      return res.status(404).json({ message: "Exam not found" });
    }

    const docs = [];
    const failures = [];

    questions.forEach((q, idx) => {
      if (!q.question || !q.correct) {
        failures.push({ index: idx, error: "question & correct are required" });
        return;
      }
      const answers = normalizeAnswersFromBody(q);
      if (answers.length < 2) {
        failures.push({ index: idx, error: "At least 2 answers required" });
        return;
      }
      const keys = answers.map((a) => a.key);
      if (!keys.includes(q.correct)) {
        failures.push({ index: idx, error: `correct must be one of ${keys}` });
        return;
      }
      docs.push({
        question: q.question,
        type: q.type || "single_choice",
        answers,
        correct: q.correct,
        subject: q.subject ?? subject ?? null,
        exam,
      });
    });

    if (!docs.length) {
      return res.status(400).json({ message: "No valid questions to insert", failures });
    }

    const inserted = await questionModel.insertMany(docs, { ordered: false });

    return res.status(201).json({
      message: "success",
      insertedCount: inserted.length,
      failedCount: failures.length,
      failures,
    });
  } catch (err) {
    return res.status(400).json({
      msg: "Error",
      message: err.message,
      stack: err.stack,
      err,
    });
  }
};


/**
 * POST /questions
 * Body مثال:
 * {
 *   "question":"How can you open a link in a new tab/browser window?",
 *   "A1":"<a href='url' new>", "A2":"<a href='url' target='new'>",
 *   "A3":"<a href='url' target='_blank'>", "A4":"~",
 *   "correct":"A3", "subject":"670037f...", "exam":"670070a8..."
 * }
 */
export const createQuestion = async (req, res) => {
  try {
    const { question, correct, subject = null, exam, type = "single_choice" } = req.body;

    if (!question || !exam || !correct) {
      return res.status(400).json({ message: "question, exam, correct are required" });
    }

    // تأكد إن الامتحان موجود
    const examDoc = await examModel.findById(exam);
    if (!examDoc) {
      return res.status(404).json({ message: "Exam not found" });
    }

    // حوّل A1..A4 -> answers[]
    const answers = normalizeAnswersFromBody(req.body);
    if (answers.length < 2) {
      return res.status(400).json({ message: "At least two answers (A1..) are required" });
    }

    // تأكد إن correct ضمن المفاتيح اللي جاية
    const keys = answers.map(a => a.key);
    if (!keys.includes(correct)) {
      return res.status(400).json({ message: `correct must be one of ${keys.join(", ")}` });
    }

    const doc = await questionModel.create({
      question,
      type,
      answers,
      correct,
      subject,
      exam,
    });

    // رجّع الشكل اللي يعجبك
    return res.status(201).json({
      message: "success",
      question: doc,
    });
  } catch (err) {
    return res.status(400).json({
      msg: "Error",
      message: err.message,
      stack: err.stack,
      err,
    });
  }
};

/**
 * GET /questions?exam=EXAM_ID&page=1&limit=40
 * يرجّع بالشكل المطلوب مع exam populated (العناصر المهمة)
 */
export const getQuestions = async (req, res) => {
  try {
    const { exam, page = 1, limit = 40 } = req.query;

    const filter = {};
    if (exam) filter.exam = exam;

    const totalCount = await questionModel.countDocuments(filter);

    const questions = await questionModel
      .find(filter)
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .populate({
        path: "exam",
        select: "_id title duration subject numberOfQuestions active createdAt",
      })
      .lean();

    return res.status(200).json({
      message: "success",
      questions,
      metadata: {
        currentPage: Number(page),
        numberOfPages: Math.ceil(totalCount / Number(limit)),
        limit: Number(limit),
        totalCount,
      },
    });
  } catch (err) {
    return res.status(400).json({
      msg: "Error",
      message: err.message,
      stack: err.stack,
      err,
    });
  }
};
