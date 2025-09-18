
import mongoose from "mongoose";


const connectionDB = async () => {
  const uri = process.env.MONGODB_URI;
  console.log("🔍 MONGODB_URI:", uri);
  await mongoose.connect(uri)
    .then(() => console.log("✅ connected to mongodb"))
    .catch((error) => console.log("❌ failed connect to mongodb", error));
}

export default connectionDB;
