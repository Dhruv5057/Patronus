import express from "express";
import { createBug } from "../controllers/bugController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createBug);

export default router;