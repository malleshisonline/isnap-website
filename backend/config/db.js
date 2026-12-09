import mongoose from "mongoose";
import { env } from "./env.js";

// Strip MongoDB operators (e.g. $gt, $where) from user-supplied query filters
mongoose.set("sanitizeFilter", true);
mongoose.set("strictQuery", true);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.DATABASE_URL);
    console.log(`MongoDB connected: ${conn.connection.name}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
