import connectionDB from "./DB/connectionDB.js";
import cors from "cors";
import diplomaRouter from "./modules/users/user.controller.js";
import examsRouter from "./modules/exams/exam.service.js";
import questionRouter from "./modules/questions/question.service.js";

const bootstrap = async (app, express) => {
  app.use(cors());
  app.use(express.json());

  // وصل الراوترات
  app.use("/diplomas", diplomaRouter);
  app.use("/exams", examsRouter);
  app.use("/questions", questionRouter);

  // اتّصال مونجو (مع كاش)
  await connectionDB().catch((err) => {
    console.error("❌ Mongo connect error:", err?.message || err);
  });

  // ⚠️ متحطّش 404 هنا — خليه في app.js بعد كل الراوتات
};

export default bootstrap;
