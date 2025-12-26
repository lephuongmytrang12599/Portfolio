import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoute from "./routes/authRoute.js";
import messageRoute from "./routes/messageRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use("/api/auth", authRoute);
app.use("/api/message", messageRoute);

// Kết nối DB trước khi chạy server
const startServer = async () => {
  try {
    await connectDB(); // chờ kết nối DB thành công
    app.listen(PORT, () => {
      console.log(`Server đang chạy trên cổng ${PORT}`);
    });
  } catch (error) {
    console.error("Không thể khởi động server:", error);
  }
};

startServer();

export default app;
