import express from "express";
import dotenv from "dotenv";
import bootstrap from "./app.controller.js";
// import bootstrap from "./app.controller.js";
dotenv.config();


const app = express();
app.use(express.json());

bootstrap(app, express);

// روت هوم بسيط عشان ما يطلعش 404
app.get("/", (_req, res) => res.send("✅ Express on Vercel is running"));
app.get("/api/health", (_req, res) => res.json({ ok: true }));

export default app;
