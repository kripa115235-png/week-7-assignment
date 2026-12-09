import mongoose from "mongoose";

// This function opens the application's persistent MongoDB connection.
const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error("MONGODB_URI is missing. Check your .env file.");
  }

  const connection = await mongoose.connect(mongoURI);
  console.log(`MongoDB Connected: ${connection.connection.host}`);
};

export default connectDB;
