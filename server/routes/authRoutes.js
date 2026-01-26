import express from "express";
import { register, login, updateMe } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login); // المسار الجديد
router.patch("/updateMe", protect, updateMe);
export default router;
