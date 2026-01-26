import Dish from "../models/Dish.js";

// @desc    إضافة صنف جديد مع صورة
export const addDish = async (req, res) => {
  try {
    // إذا قام Multer برفع صورة بنجاح، ستجد الرابط في req.file.path
    if (req.file) {
      req.body.image = req.file.path;
    }

    const newDish = await Dish.create(req.body);

    res.status(201).json({
      status: "success",
      data: { dish: newDish },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message:
        "حدث خطأ فني: تعذر إضافة الصنف، يرجى التحقق من البيانات والملفات المرفقة",
    });
  }
};

// @desc    عرض كافة الأصناف
export const getAllDishes = async (req, res) => {
  try {
    const dishes = await Dish.find();

    res.status(200).json({
      status: "success",
      results: dishes.length,
      data: { dishes },
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: "خطأ في الاستعلام: تعذر جلب البيانات المطلوبة من قاعدة البيانات",
    });
  }
};

// @desc    تعديل صنف موجود (بما في ذلك الصورة)
export const updateDish = async (req, res) => {
  try {
    // تحديث رابط الصورة إذا تم رفع ملف جديد
    if (req.file) {
      req.body.image = req.file.path;
    }

    const dish = await Dish.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!dish) {
      return res.status(404).json({
        status: "fail",
        message:
          "خطأ في المعرف: عذراً، لم يتم العثور على الصنف المطلوب لتعديله",
      });
    }

    res.status(200).json({ status: "success", data: { dish } });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: "فشلت عملية التعديل: يرجى مراجعة صحة البيانات المدخلة",
    });
  }
};

// @desc    حذف صنف
export const deleteDish = async (req, res) => {
  try {
    const dish = await Dish.findByIdAndDelete(req.params.id);

    if (!dish) {
      return res.status(404).json({
        status: "fail",
        message: "خطأ في الحذف: عذراً، الصنف الذي تحاول حذفه غير موجود بالفعل",
      });
    }

    res.status(204).json({ status: "success", data: null });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: "خطأ في النظام: حدث خطأ غير متوقع أثناء محاولة حذف الصنف",
    });
  }
};

export const getDish = async (req, res) => {
  try {
    // .populate('reviews') هي اللي بتجيب النصوص والتعليقات
    const dish = await Dish.findById(req.params.id).populate({
      path: "reviews",
      select: "review rating user createdAt", // اختار الحقول اللي عايزها بس
      populate: {
        path: "user",
        select: "name", // عشان يظهر اسم اللي كتب الكومنت
      },
    });

    if (!dish) {
      return res
        .status(404)
        .json({ status: "fail", message: "الصنف غير موجود" });
    }

    res.status(200).json({ status: "success", data: { dish } });
  } catch (error) {
    res
      .status(400)
      .json({ status: "fail", message: "حدث خطأ في جلب البيانات" });
  }
};
