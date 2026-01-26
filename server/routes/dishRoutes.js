import express from "express";
import {
  addDish,
  getAllDishes,
  getDish, // 1. ضيف دي هنا
  updateDish,
  deleteDish,
} from "../controllers/dishController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
import upload from "../config/cloudinary.js";

const router = express.Router();

// المسارات العامة (Public Routes)
router.get("/", getAllDishes);
router.get("/:id", getDish); // 2. ضيف ده هنا عشان صفحة التفاصيل تشتغل

// المسارات المحمية (Admin Routes)
router.post("/", protect, restrictTo("admin"), upload.single("image"), addDish);

router
  .route("/:id")
  .patch(protect, restrictTo("admin"), upload.single("image"), updateDish)
  .delete(protect, restrictTo("admin"), deleteDish);

export default router;
