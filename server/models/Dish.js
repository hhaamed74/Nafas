import mongoose from "mongoose";

const dishSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "يرجى إدخال اسم الصنف"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "يرجى إدخال وصف الصنف"],
    },
    price: {
      type: Number,
      required: [true, "يرجى تحديد سعر الصنف"],
      min: [0, "يجب أن يكون السعر قيمة موجبة"],
    },
    image: {
      type: String,
      required: [true, "يرجى إرفاق صورة الصنف"],
    },
    category: {
      type: String,
      required: [true, "يرجى اختيار القسم التابع له الصنف"],
      enum: {
        values: ["طواجن", "مشويات", "مقبلات", "حلويات", "مشروبات"],
        message: "القسم المختار غير مدعوم",
      },
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    prepTime: {
      type: Number, // بالدقائق
      default: 20,
    },
    calories: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    // --- السطور دي هي اللي هتحل مشكلة الـ 400 والـ Populate ---
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// تعريف العلاقة "الوهمية" مع موديل الريفيو
dishSchema.virtual("reviews", {
  ref: "Review", // لازم يكون نفس الاسم اللي في mongoose.model("Review", ...)
  foreignField: "dish", // الحقل اللي في موديل الريفيو اللي شايل الـ ID بتاع الطبق
  localField: "_id", // الحقل هنا اللي مربوط بيه (معرف الطبق)
});

const Dish = mongoose.model("Dish", dishSchema);
export default Dish;
