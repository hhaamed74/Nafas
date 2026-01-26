import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: [true, "يجب أن ينتمي الطلب لمستخدم مسجل"],
    },
    orderItems: [
      {
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        dish: {
          type: mongoose.Schema.ObjectId,
          ref: "Dish",
          required: true,
        },
      },
    ],
    shippingAddress: {
      details: { type: String, required: true },
      city: { type: String, required: true },
      phone: { type: String, required: true },
    },
    paymentMethod: {
      type: String,
      required: [true, "يرجى تحديد طريقة الدفع"],
      enum: ["نقدًا عند الاستلام", "بطاقة ائتمان"],
    },
    totalPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    paidAt: Date,
    orderStatus: {
      type: String,
      required: true,
      enum: ["قيد الانتظار", "جاري التجهيز", "تم التوصيل", "ملغي"],
      default: "قيد الانتظار",
    },
    deliveredAt: Date,
  },
  {
    timestamps: true,
  },
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
