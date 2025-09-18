import { Router } from "express";
import { createDiploma, getDiplomas } from "./user.service.js";


const diplomaRouter = Router()

diplomaRouter.get("/", getDiplomas);
diplomaRouter.post("/add", createDiploma);

export default diplomaRouter;