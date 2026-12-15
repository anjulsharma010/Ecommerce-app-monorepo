const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGO_URI?.trim();
  if (!uri) {
    throw new Error(
      "MONGO_URI is not set. Add it under Render → Environment (same value as local .env)."
    );
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000,
    });
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    if (error.name === "MongoServerSelectionError") {
      console.error(
        "Atlas fix: Network Access → Add IP → Allow 0.0.0.0/0; resume cluster if paused; verify MONGO_URI user/password."
      );
    }
    throw error;
  }
}

module.exports = connectDB;