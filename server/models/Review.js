import mongoose from "mongoose";
import Dish from "./Dish.js"; // استيراد موديل الأطباق لتحديثه

const reviewSchema = new mongoose.Schema(
  {
    review: {
      type: String,
      required: [true, "لا يمكن نشر تقييم فارغ"],
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: [true, "يرجى تحديد التقييم من 1 إلى 5"],
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "يجب أن ينتمي التقييم لمستخدم"],
    },
    dish: {
      type: mongoose.Schema.ObjectId,
      ref: "Dish",
      required: [true, "يجب تحديد الصنف المراد تقييمه"],
    },
  },
  {
    timestamps: true,
  },
);

// منع المستخدم من تقييم نفس الأكلة أكثر من مرة واحدة
reviewSchema.index({ dish: 1, user: 1 }, { unique: true });

// --- الجزء الجديد: حساب المتوسط أوتوماتيكياً ---

reviewSchema.statics.calcAverageRatings = async function (dishId) {
  // استخدام الـ Aggregation Pipeline لحساب الإحصائيات
  const stats = await this.aggregate([
    {
      $match: { dish: dishId },
    },
    {
      $group: {
        _id: "$dish",
        nRating: { $sum: 1 }, // عدد التقييمات
        avgRating: { $avg: "$rating" }, // متوسط التقييم
      },
    },
  ]);

  if (stats.length > 0) {
    // تحديث حقل rating في موديل الـ Dish
    await Dish.findByIdAndUpdate(dishId, {
      rating: Math.round(stats[0].avgRating * 10) / 10, // تقريب لأقرب رقم عشري واحد
    });
  } else {
    // في حال حذف كل التقييمات يعود الصفر
    await Dish.findByIdAndUpdate(dishId, { rating: 0 });
  }
};

// Middleware يتم تشغيله "بعد" حفظ التقييم في الداتا بيز
reviewSchema.post("save", function () {
  // 'this' تشير إلى التقييم الحالي الذي تم حفظه
  this.constructor.calcAverageRatings(this.dish);
});

// ------------------------------------------

const Review = mongoose.model("Review", reviewSchema);
export default Review;
