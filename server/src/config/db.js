import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      dbName: "DreamApp",
      autoIndex: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log("Kết nối đến CSDL thành công!");
  } catch (error) {
    console.error("Kết nối đến CSDL thất bại!", error);
    process.exit(1);
  }
};
