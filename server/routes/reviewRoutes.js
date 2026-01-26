import express from "express";
import {
  createReview,
  getDishReviews,
} from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:dishId", getDishReviews); // أي حد يشوف التقييمات
router.post("/", protect, createReview); // لازم تسجل دخول عشان تقيم

export default router;
