// modules/exams/exams.controller.js
import examModel from "../../DB/models/exam.model.js";
import diplomaModel from "../../DB/models/diploma.model.js";

// ✅ إضافة امتحان جديد مربوط بـ subject
export const createExam = async (req, res) => {
  try {
    const { title, duration, numberOfQuestions, subject } = req.body;

    // تأكد إن الـ subject موجود
    const diploma = await diplomaModel.findById(subject);
    if (!diploma) {
      return res.status(404).json({ message: "Subject not found" });
    }

    const exam = new examModel({
      title,
      duration,
      numberOfQuestions,
      subject,
    });

    await exam.save();

    return res.status(201).json({
      message: "success",
      exam,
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

// ✅ جلب الامتحانات بناءً على subjectId
export const getExamsBySubject = async (req, res) => {
  try {
    const { subjectId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    // اجمالي عدد الامتحانات
    const totalCount = await examModel.countDocuments({ subject: subjectId });

    const exams = await examModel
      .find({ subject: subjectId })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "success",
      exams,
      metadata: {
        currentPage: Number(page),
        numberOfPages: Math.ceil(totalCount / limit),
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
