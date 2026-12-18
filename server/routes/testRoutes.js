import express from "express";
import { signUp, login, refreshAccessToken, logout } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import authorize from "../middleware/authorize.js";
import { createBug, getBugs } from "../controllers/bugController.js";

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({
    message: "Patronus API is working"
  });
});

router.get("/protected", authMiddleware, authorize("admin"), (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.user
  });
});

router.post("/signup", signUp);
router.post("/login", login);
router.post("/refresh", refreshAccessToken);
router.post("/logout", logout); 
router.post("/bugs", authMiddleware, createBug);
router.get("/bugs", authMiddleware, getBugs);


export default router;