// modules/questions/questions.routes.js
import { Router } from "express";
import { createQuestion, createQuestionsBulk, getQuestions } from "./question.controller.js";

const questionRouter = Router();

questionRouter.post("/add", createQuestion);
questionRouter.get("/", getQuestions);
questionRouter.post("/bulk", createQuestionsBulk)
export default questionRouter;
