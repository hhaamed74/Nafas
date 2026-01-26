import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    let token;

    // 1. التحقق من وجود التوكن في الـ Headers
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        status: "fail",
        message: "يرجى تسجيل الدخول للوصول إلى هذه الخدمة",
      });
    }

    // 2. التحقق من صحة التوكن (Verification)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. التحقق من أن المستخدم صاحب التوكن لا يزال موجوداً في القاعدة
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return res.status(401).json({
        status: "fail",
        message: "المستخدم صاحب هذا المفتاح لم يعد موجوداً",
      });
    }

    // 4. السماح بالانتقال للخطوة التالية وتخزين بيانات المستخدم في الـ req
    req.user = currentUser;
    next();
  } catch (error) {
    res.status(401).json({
      status: "fail",
      message: "جلسة الدخول غير صالحة أو منتهية، يرجى تسجيل الدخول مرة أخرى",
    });
  }
};

// ميدل وير لتحديد الصلاحيات (أدمن فقط مثلاً)
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: "fail",
        message: "عذراً، لا تملك الصلاحيات الكافية للقيام بهذا الإجراء",
      });
    }
    next();
  };
};
