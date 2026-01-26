import express from "express";
import {
  createOrder,
  getMyOrders,
  getAdminStats,
  getUserStats,
  createCheckoutSession,
  getAllOrders, // دالة جلب كل الطلبات (للأدمن)
  updateOrderStatus, // دالة تحديث الحالة (للأدمن)
} from "../controllers/orderController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";

const router = express.Router();

// جميع المسارات التالية تتطلب تسجيل الدخول
router.use(protect);

// 1. مسارات المستخدم العادي
router.post("/create-checkout-session", createCheckoutSession);
router.post("/", createOrder);
router.get("/my-orders", getMyOrders);
router.get("/user-stats", getUserStats);

// 2. مسارات الإدارة (للأدمن فقط)
// جلب كل الطلبات + إحصائيات الأدمن
router.get("/", restrictTo("admin"), getAllOrders);
router.get("/admin/stats", restrictTo("admin"), getAdminStats);

// تحديث حالة الطلب باستخدام ID الطلب
router.patch("/:id/status", restrictTo("admin"), updateOrderStatus);

export default router;
