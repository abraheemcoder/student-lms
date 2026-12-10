import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MONGODB connected successfully");
  } catch (error) {
    console.error("MONGODB connecttion failed:", error.message);

    throw error;
  }
};

export default connectDB;
