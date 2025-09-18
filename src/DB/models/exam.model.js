// DB/models/exam.model.js
import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: Number,
      required: true, // بالـ minutes
    },
    numberOfQuestions: {
      type: Number,
      required: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Diploma",
      required: true,
    },
  },
  { timestamps: true }
);

const examModel = mongoose.model("Exam", examSchema);

export default examModel;
