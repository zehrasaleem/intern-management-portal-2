import mongoose from "mongoose";
import 'dotenv/config';

export async function connectMongo() {
  try {
    // Debug log to confirm dotenv is loading your .env
    console.log("Loaded MONGODB_URI:", process.env.MONGODB_URI);

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB (Mongoose)");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
}
