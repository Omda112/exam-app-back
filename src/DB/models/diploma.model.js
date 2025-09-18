import mongoose from "mongoose";

const diplomaSchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: { type: String, required: true },
  numberOfQuestions: { type: Number, required: true }
});

const diplomaModel = mongoose.model("Diploma", diplomaSchema);

export default diplomaModel;