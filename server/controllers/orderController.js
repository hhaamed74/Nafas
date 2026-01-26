import Order from "../models/Order.js";
import Stripe from "stripe";

// تهيئة Stripe باستخدام السيكريت كيه
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// @desc    إنشاء طلب جديد (الدفع عند الاستلام)
// @route   POST /api/v1/orders
export const createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({
        status: "fail",
        message: "عذراً، لا توجد أصناف في هذا الطلب",
      });
    }

    const order = await Order.create({
      orderItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      totalPrice,
    });

    res.status(201).json({
      status: "success",
      data: { order },
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: "فشل في إنشاء الطلب، يرجى مراجعة البيانات المدخلة",
    });
  }
};

// @desc    إنشاء جلسة دفع سترايب (الدفع الإلكتروني)
// @route   POST /api/v1/orders/create-checkout-session
export const createCheckoutSession = async (req, res) => {
  try {
    const { cartItems } = req.body;

    const line_items = cartItems.map((item) => ({
      price_data: {
        currency: "egp",
        product_data: {
          name: item.name,
          images: [item.image],
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/cart`,
      customer_email: req.user.email, // إضافة اختيارية لربط العميل بـ Stripe
    });

    res.status(200).json({
      status: "success",
      url: session.url,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

// @desc    جلب طلبات المستخدم المسجل حالياً
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.status(200).json({
      status: "success",
      results: orders.length,
      data: { orders },
    });
  } catch (error) {
    res
      .status(404)
      .json({ status: "fail", message: "تعذر جلب الطلبات الخاصة بك" });
  }
};

// @desc    جلب إحصائيات المستخدم الحالي
export const getUserStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const totalOrders = await Order.countDocuments({ user: userId });
    const activeOrders = await Order.countDocuments({
      user: userId,
      status: { $in: ["pending", "processing"] },
    });

    const stats = await Order.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, totalSpent: { $sum: "$totalPrice" } } },
    ]);

    res.status(200).json({
      status: "success",
      data: {
        totalOrders,
        activeOrders,
        totalSpent: stats[0]?.totalSpent || 0,
        addressCount: req.user.addresses?.length || 0,
      },
    });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
};

// @desc    جلب إحصائيات عامة للمطعم (للأدمن فقط)
export const getAdminStats = async (req, res) => {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalPrice" },
          totalOrders: { $sum: 1 },
          avgOrderValue: { $avg: "$totalPrice" },
        },
      },
    ]);

    const statusStats = await Order.aggregate([
      { $group: { _id: "$orderStatus", count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      status: "success",
      data: {
        overall: stats[0] || {
          totalRevenue: 0,
          totalOrders: 0,
          avgOrderValue: 0,
        },
        byStatus: statusStats,
      },
    });
  } catch (error) {
    res
      .status(400)
      .json({ status: "fail", message: "تعذر استخراج الإحصائيات" });
  }
};
export const getAllOrders = async (req, res) => {
  try {
    // جلب الطلبات مع عمل populate لبيانات المستخدم (الاسم والإيميل)
    const orders = await Order.find()
      .populate("user", "name email")
      .sort("-createdAt");

    res.status(200).json({
      status: "success",
      results: orders.length,
      data: { orders },
    });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

// 2. تحديث حالة الطلب (للأدمن)
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res
        .status(404)
        .json({ status: "fail", message: "الطلب غير موجود" });
    }

    order.orderStatus = orderStatus;

    // لو الحالة "تم التوصيل" بنسجل الوقت
    if (orderStatus === "تم التوصيل") {
      order.deliveredAt = Date.now();
    }

    await order.save();

    res.status(200).json({
      status: "success",
      data: { order },
    });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};
