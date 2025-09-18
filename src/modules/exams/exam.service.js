// modules/exams/exams.routes.js
import { Router } from "express";
import { createExam, getExamsBySubject } from "./exam.controller.js";

const examsRouter = Router();

// POST → إضافة امتحان جديد
examsRouter.post("/add", createExam);

// GET → كل الامتحانات الخاصة بـ subjectId
examsRouter.get("/:subjectId", getExamsBySubject);

export default examsRouter;
