import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  addToCart,
  clearCart,
} from "../store/slices/cartSlice";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  CreditCard,
  Loader2,
  Globe,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import type { Dish } from "../types";
// استيراد الهوكس من الـ API
import {
  useCreateOrderMutation,
  useCreateCheckoutSessionMutation,
} from "../store/api/dishApi";

interface CartItem extends Dish {
  quantity: number;
}

const Cart: React.FC = () => {
  const cartItems = useSelector(selectCartItems) as CartItem[];
  const totalPrice = useSelector(selectCartTotal) as number;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 1. هوك الدفع الإلكتروني (Stripe)
  const [createCheckoutSession, { isLoading: isStripeLoading }] =
    useCreateCheckoutSessionMutation();

  // 2. هوك الدفع عند الاستلام (Normal Order)
  const [createOrder, { isLoading: isCreating }] = useCreateOrderMutation();

  const handleUpdateQuantity = (item: CartItem, delta: number) => {
    if (item.quantity + delta > 0) {
      dispatch(addToCart({ dish: item, quantity: delta }));
    } else {
      dispatch(removeFromCart(item._id));
    }
  };

  // --- وظيفة الدفع الإلكتروني (Stripe) ---
  const handleStripePayment = async () => {
    try {
      const result = await createCheckoutSession({ cartItems }).unwrap();
      if (result.url) {
        window.location.href = result.url; // التوجيه لصفحة Stripe
      }
    } catch (err) {
      toast.error("عفواً يا حامد، فشل تأمين بوابة الدفع الإلكتروني.");
    }
  };

  // --- وظيفة الدفع عند الاستلام ---
  const handleCashCheckout = async () => {
    try {
      const orderData = {
        orderItems: cartItems.map((item) => ({
          name: item.name,
          quantity: item.quantity,
          image: item.image,
          price: item.price,
          product: item._id,
        })),
        shippingAddress: {
          address: "حي الملقا، طريق أنس بن مالك",
          city: "الرياض",
          postalCode: "12345",
          country: "المملكة العربية السعودية",
        },
        paymentMethod: "Cash on Delivery",
        totalPrice: totalPrice,
      };

      await createOrder(orderData).unwrap();
      toast.success("تم تأكيد طلبك بنجاح! نَفَس الرياض في الطريق إليك.");
      dispatch(clearCart());
      navigate("/my-orders");
    } catch (error: any) {
      toast.error(
        error?.data?.message || "عفواً يا حامد، حدث خطأ أثناء تنفيذ الطلب.",
      );
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 font-['Cairo']">
        <div className="bg-gray-100 dark:bg-slate-800 p-8 rounded-full mb-6">
          <ShoppingBag size={80} className="text-gray-400" />
        </div>
        <h2 className="text-3xl font-black mb-4">سلتك فاضية يا حامد!</h2>
        <p className="opacity-60 mb-8 max-w-md text-lg">
          شكلك لسه ملقيتش الأكلة اللي تفتح نفسك، ارجع للمنيو وشوف أحلى الطواجن.
        </p>
        <Link
          to="/menu"
          className="bg-[#bc4a3c] text-white px-10 py-4 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-lg"
        >
          تصفح القائمة الآن
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-['Cairo']" dir="rtl">
      <h1 className="text-4xl font-black mb-10 flex items-center gap-4 text-right">
        <ShoppingBag className="text-[#bc4a3c]" size={36} /> طلباتك من نَفَس
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* قائمة المنتجات */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-[2.5rem] bg-white dark:bg-slate-800/40 border border-black/5 dark:border-white/5 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-32 h-32 rounded-3xl object-cover"
              />
              <div className="flex-grow text-right">
                <h3 className="text-xl font-black mb-1">{item.name}</h3>
                <p className="text-[#bc4a3c] font-bold mb-4">
                  {item.price} ج.م
                </p>
                <div className="flex items-center gap-4 justify-start">
                  <div className="flex items-center bg-black/5 dark:bg-white/10 rounded-xl p-1">
                    <button
                      onClick={() => handleUpdateQuantity(item, -1)}
                      className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-all"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-4 font-black">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item, 1)}
                      className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-all"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    onClick={() => dispatch(removeFromCart(item._id))}
                    className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
              <div className="text-left hidden md:block">
                <p className="text-sm opacity-50 mb-1 font-bold text-left uppercase">
                  الإجمالي
                </p>
                <p className="text-2xl font-black text-[#bc4a3c]">
                  {item.price * item.quantity} ج.م
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ملخص الفاتورة */}
        <div className="lg:col-span-1">
          <div className="p-8 rounded-[3rem] bg-[#1b3022] dark:bg-slate-800 text-white sticky top-24 shadow-2xl">
            <h3 className="text-2xl font-black mb-8 border-b border-white/10 pb-4 text-right">
              ملخص الحساب
            </h3>

            <div className="space-y-4 mb-8 text-right font-medium">
              <div className="flex justify-between flex-row-reverse opacity-80">
                <span>إجمالي الأصناف</span>
                <span>{totalPrice} ج.م</span>
              </div>
              <div className="flex justify-between flex-row-reverse opacity-80">
                <span>التوصيل</span>
                <span className="text-green-400 font-bold">مجاني</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between flex-row-reverse text-2xl font-black">
                <span>المطلوب</span>
                <span className="text-[#bc4a3c]">{totalPrice} ج.م</span>
              </div>
            </div>

            <div className="space-y-3">
              {/* زر Stripe */}
              <button
                onClick={handleStripePayment}
                disabled={isStripeLoading || isCreating}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black flex items-center justify-center gap-3 transition-all"
              >
                {isStripeLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    <Globe size={20} /> دفع بالبطاقة (Stripe)
                  </>
                )}
              </button>

              {/* زر الكاش */}
              <button
                onClick={handleCashCheckout}
                disabled={isCreating || isStripeLoading}
                className="w-full py-4 bg-[#bc4a3c] hover:bg-[#a33d32] text-white rounded-2xl font-black flex items-center justify-center gap-3 transition-all"
              >
                {isCreating ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    <CreditCard size={20} /> دفع عند الاستلام
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => navigate("/menu")}
              className="w-full mt-6 text-white/60 hover:text-white text-sm font-bold flex items-center justify-center gap-2"
            >
              <ArrowLeft size={16} /> العودة للمنيو
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
