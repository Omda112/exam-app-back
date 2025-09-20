// src/DB/connectionDB.js
import mongoose from "mongoose";

let cached = global.mongooseConn;
if (!cached) cached = global.mongooseConn = { conn: null, promise: null };

const connectionDB = async () => {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("❌ MONGODB_URI not set");
    console.log("🔍 MONGODB_URI:", uri);
    cached.promise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 5,
    }).then((m) => {
      console.log("✅ connected to mongodb");
      return m.connection;
    }).catch((error) => {
      console.error("❌ failed connect to mongodb", error);
      throw error;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
};

export default connectionDB;
