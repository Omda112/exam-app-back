import  connectionDB from "./DB/connectionDB.js"
// import messageRouter from "./modules/messages/message.controller.js"
// import userRouter from "./modules/Users/user.controller.js"
// import { globalErrorHandler } from "./utils/error/index.js"
import cors from "cors"
import diplomaRouter from "./modules/users/user.controller.js"
import examsRouter from "./modules/exams/exam.service.js"

const bootstrap = async (app,express)=>{

    app.use(cors())
    app.use(express.json())

    app.use("/diplomas",diplomaRouter)
    app.use("/exams", examsRouter);


    connectionDB()

app.use("*", (req, res, next) => {
  return res.status(404).json({ message: `Route not found ${req.originUrl}` });
});


    
    // error handling middleware
    // app.use(globalErrorHandler)
}

export default bootstrap;