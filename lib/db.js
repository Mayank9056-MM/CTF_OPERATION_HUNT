import mongoose from "mongoose";
import "dotenv/config";

const MONDODB_URI = process.env.MONGODB_URI;

if (!MONDODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local",
  );
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null,
  };
}

async function connectDB() {
  if (cached.conn) {
    console.log(
      "Already connected to database:",
      cached.conn.connections[0].name.trim(),
    );
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONDODB_URI).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
    console.log("Connected to database:", cached.conn.connections[0].name);
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectDB;
