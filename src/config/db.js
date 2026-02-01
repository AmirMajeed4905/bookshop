import mongoose from "mongoose";

// connectDB function
const connectDB = async () => {
  try {
    // check if env variable exists
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in .env file");
    }

    // connect to MongoDB
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // stop server if DB connection fails
  }
};

export default connectDB;
