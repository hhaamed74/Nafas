import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "يرجى إدخال الاسم بالكامل"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "يرجى إدخال البريد الإلكتروني"],
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, "يرجى إدخال بريد إلكتروني صحيح"],
    },
    password: {
      type: String,
      required: [true, "يرجى إدخال كلمة المرور"],
      minlength: [8, "يجب ألا تقل كلمة المرور عن 8 أحرف"],
      select: false,
    },
    phone: {
      type: String,
      required: [true, "يرجى إدخال رقم الهاتف الرسمي"],
    },
    addresses: [
      {
        alias: { type: String, default: "المنزل" },
        details: { type: String, required: true },
        city: { type: String, required: true },
        isDefault: { type: Boolean, default: false },
      },
    ],
    role: {
      type: String,
      enum: ["user", "admin", "delivery"],
      default: "user",
    },
    isActive: {
      type: Boolean,
      default: true,
      select: false,
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
  },
  {
    timestamps: true,
  },
);

/**
 * Middleware لتشفير كلمة المرور قبل الحفظ في قاعدة البيانات
 */
userSchema.pre("save", async function () {
  // إذا لم يتم تعديل كلمة المرور، اخرج من الدالة فوراً
  if (!this.isModified("password")) return;

  // تشفير كلمة المرور بقوة 12
  // عند استخدام async function، المونجوس ينتظر انتهاء الـ await تلقائياً
  this.password = await bcrypt.hash(this.password, 12);
});

/**
 * دالة للتحقق من تطابق كلمة المرور المدخلة مع المشفرة
 */
userSchema.methods.comparePassword = async function (
  candidatePassword,
  userPassword,
) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

const User = mongoose.model("User", userSchema);
export default User;
