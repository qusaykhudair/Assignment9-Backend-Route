import mongoose from "mongoose";
import { DB_URI } from "../../config/config.service.js";

export const connectDB = async () => {
  await mongoose.connect(DB_URI);
  console.log("DB Connected successfully ✅");
};