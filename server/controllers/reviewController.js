import Review from "../models/Review.js";

// @desc    إضافة تقييم جديد
// @route   POST /api/v1/reviews
export const createReview = async (req, res) => {
  try {
    // نأخذ بيانات المستخدم من التوكن (req.user)
    const { review, rating, dish } = req.body;

    const newReview = await Review.create({
      review,
      rating,
      dish,
      user: req.user._id,
    });

    res.status(201).json({
      status: "success",
      data: { review: newReview },
    });
  } catch (error) {
    // هنا الـ Unique Index اللي عملته هيشتغل لو حاول يقيم تاني
    res.status(400).json({
      status: "fail",
      message:
        "فشل إضافة التقييم. قد تكون قمت بتقييم هذا الصنف مسبقاً أو البيانات غير مكتملة",
    });
  }
};

// @desc    جلب تقييمات صنف معين
// @route   GET /api/v1/reviews/:dishId
export const getDishReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ dish: req.params.dishId }).populate(
      "user",
      "name",
    );

    res.status(200).json({
      status: "success",
      results: reviews.length,
      data: { reviews },
    });
  } catch (error) {
    res.status(404).json({ status: "fail", message: "تعذر جلب التقييمات" });
  }
};
