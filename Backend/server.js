import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Database connection error:", err));

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

import User from "./Models/User.js";
import bcrypt from "bcryptjs";

async function createAdminUser() {
  const existingAdmin = await User.findOne({ email: "admin@example.com" });
  if (existingAdmin) return;

  const hashedPassword = await bcrypt.hash("Ad@123", 10);

  const adminUser = new User({
    email: "admin@example.com",
    password: hashedPassword,
    role: "admin",
  });

  await adminUser.save();
  console.log("✅ Default admin user created: admin@example.com / Admin@123");
}

// Call it after DB connection
createAdminUser();
