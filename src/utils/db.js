import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("✅ Connected to DB");
    });

    connection.on("error", (err) => {
      console.log("❌ MongoDB connection error:", err);
      process.exit(1);
    });

  } catch (error) {
    console.log("❌ Error connecting to DB:", error);
    process.exit(1);
  }
};