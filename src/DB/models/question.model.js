// DB/models/question.model.js
import mongoose from "mongoose";

const AnswerSchema = new mongoose.Schema(
  {
    answer: { type: String, required: true },
    key: { type: String, required: true }, // A1, A2, ...
  },
  { _id: false }
);

const QuestionSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["single_choice", "multi_choice"],
      default: "single_choice",
    },
    answers: { type: [AnswerSchema], required: true, validate: v => v.length >= 2 },
    correct: { type: String, required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "Diploma", default: null },
    exam: { type: mongoose.Schema.Types.ObjectId, ref: "Exam", required: true },
  },
  { timestamps: true }
);

QuestionSchema.index({ exam: 1, createdAt: -1 });

const questionModel = mongoose.model("Question", QuestionSchema);
export default questionModel;
