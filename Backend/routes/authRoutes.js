import { register, login } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

import express from "express";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authMiddleware, (req, res) => {
  res.json({ message: "This is protected", userId: req.user.id });
});

export default router;
