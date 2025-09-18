
import mongoose from "mongoose";


const connectionDB = async ()=>{
    await mongoose.connect("mongodb://127.0.0.1:27017/exam-app")
    .then(()=>{
        console.log("connected to mongodb");
    }).catch((error)=>{
        console.log("failed connect to mongodb",error);
        
    })
}
export default connectionDB;
