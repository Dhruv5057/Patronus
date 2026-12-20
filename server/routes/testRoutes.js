import express from "express";
import { signUp, login, refreshAccessToken, logout } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import authorize from "../middleware/authorize.js";
import { createBug, getBugs, updateBug } from "../controllers/bugController.js";
import { getDevelopers } from "../controllers/userController.js";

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
router.post(
  "/bugs",
  authMiddleware,
  authorize("admin", "tester"),
  createBug
);
router.get("/bugs", authMiddleware, getBugs);
router.put("/bugs/:id", authMiddleware, updateBug);
router.get(
  "/developers",
  authMiddleware,
  authorize("admin", "tester"),
  getDevelopers
);

export default router;