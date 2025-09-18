import diplomaModel from "../../DB/models/diploma.model.js";

export const getDiplomas = async (req, res) => {
  try {
    const { page = 1, limit = 6 } = req.query;

    // اجمالي عدد العناصر
    const totalCount = await diplomaModel.countDocuments();

    // البيانات بتاعة الصفحة الحالية
    const diplomas = await diplomaModel
      .find()
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.status(200).json({
      message: "success",
      subjects: diplomas,
      metadata: {
        currentPage: Number(page),
        numberOfPages: Math.ceil(totalCount / limit),
        limit: Number(limit),
        totalCount
      }
    });
  } catch (err) {
    return res.status(400).json({
      msg: "Error",
      message: err.message,
      stack: err.stack,
      err
    });
  }
};

export const createDiploma = async (req, res) => {
  try {
    const diploma = new diplomaModel(req.body);
    await diploma.save();

    const { page = 1, limit = 6 } = req.query;

    const totalCount = await diplomaModel.countDocuments();
    const diplomas = await diplomaModel
      .find()
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.status(201).json({
      message: "success",
      subjects: diplomas,
      metadata: {
        currentPage: Number(page),
        numberOfPages: Math.ceil(totalCount / limit),
        limit: Number(limit),
        totalCount
      }
    });
  } catch (err) {
    return res.status(400).json({
      msg: "Error",
      message: err.message,
      stack: err.stack,
      err
    });
  }
};
