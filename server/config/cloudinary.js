import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import dotenv from "dotenv";

dotenv.config();

// إعداد بيانات الاتصال بـ Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// إعداد المخزن (Storage)
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "nafas_restaurant", // الصور هتتحفظ في فولدر بالاسم ده في السحاب
    allowed_formats: ["jpg", "png", "jpeg"],
    transformation: [{ width: 800, height: 600, crop: "limit" }], // عشان الصور متبقاش عملاقة وتفتح بسرعة
  },
});

// تجهيز الـ Middleware
const upload = multer({ storage: storage });

export default upload;
