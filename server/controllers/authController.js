import User from "../models/User.js";
import jwt from "jsonwebtoken";
// دالة لإنشاء التوكن
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

export const register = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    // 1. إنشاء المستخدم
    const newUser = await User.create({
      name,
      email,
      password,
      phone,
      // في البداية يمكننا تخزين عنوان واحد كافتراضي
      addresses: [{ details: address, city: "القاهرة" }],
    });

    // 2. إصدار التوكن
    const token = signToken(newUser._id);

    // 3. إرسال الرد
    res.status(201).json({
      status: "success",
      token,
      data: {
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
    });
  } catch (error) {
    // رسائل خطأ رسمية في حال تكرار الإيميل أو نقص البيانات
    let message = "حدث خطأ أثناء إنشاء الحساب، يرجى المحاولة مرة أخرى";
    if (error.code === 11000) message = "البريد الإلكتروني مستخدم بالفعل";

    res.status(400).json({
      status: "fail",
      message: error.message || message,
    });
  }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. التحقق من وجود البريد الإلكتروني وكلمة المرور في الطلب
    if (!email || !password) {
      return res.status(400).json({
        status: "fail",
        message: "يرجى تقديم البريد الإلكتروني وكلمة المرور",
      });
    }

    // 2. البحث عن المستخدم والتحقق من كلمة المرور
    // استخدمنا .select('+password') لأننا جعلنا الباسورد مخفياً في الـ Schema
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password, user.password))) {
      return res.status(401).json({
        status: "fail",
        message: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
      });
    }

    // 3. إذا كان كل شيء صحيحاً، يتم إرسال التوكن
    const token = signToken(user._id);

    res.status(200).json({
      status: "success",
      token,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: "حدث خطأ أثناء تسجيل الدخول، يرجى المحاولة مرة أخرى",
    });
  }
};
// دالة تحديث بيانات المستخدم
export const updateMe = async (req, res) => {
  try {
    // 1. جلب المستخدم وتحديث البيانات المسموح بها فقط
    // ملاحظة: req.user.id هيجي من الـ Protect middleware اللي هنعمله
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name: req.body.name, phone: req.body.phone },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      status: "success",
      data: {
        user: updatedUser,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: "فشل تحديث البيانات، يرجى المحاولة لاحقاً",
    });
  }
};
