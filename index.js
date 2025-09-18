// src/index.ts
import express from "express";
import bootstrap from "./src/app.controoler.js";
// import userRoutes from "./routes/users";
// import jobRoutes from "./routes/jobs";
import dotenv from "dotenv";
dotenv.config();
const app = express();

bootstrap(app,express)
// app.use("/users", userRoutes);
// app.use("/jobs", jobRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
