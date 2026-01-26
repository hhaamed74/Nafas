import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";

// استيراد المسارات (Routes)
import authRouter from "./routes/authRoutes.js";
import dishRouter from "./routes/dishRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import reviewRouter from "./routes/reviewRoutes.js";

// تحميل متغيرات البيئة
dotenv.config();

// الاتصال بقاعدة البيانات
connectDB();

const app = express();

// Body parser - معالجة البيانات القادمة بصيغة JSON
app.use(express.json());
app.use(cors());

// تسجيل العمليات في وضع التطوير
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// ربط مسارات الهوية (Authentication Routes)
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/dishes", dishRouter);
app.use("/api/v1/orders", orderRouter);
app.use("/api/v1/reviews", reviewRouter);

// مسار تجريبي للتأكد من عمل السيرفر
app.get("/", (req, res) => {
  res.send("API is running for Nafas Restaurant...");
});

// تعديل خاص بـ Vercel: السيرفر لا يحتاج listen في بيئة الإنتاج السحابية
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running locally on port ${PORT}`);
  });
}

// السطر الجوهري لعمل الباك إند على Vercel
export default app;
