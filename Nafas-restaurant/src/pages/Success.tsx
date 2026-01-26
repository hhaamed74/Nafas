import React, { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../store/slices/cartSlice";
import { useCreateOrderMutation } from "../store/api/dishApi"; // تأكد من المسار الصحيح للهوك
import type { RootState } from "../store";
import {
  CheckCircle,
  Package,
  ArrowRight,
  ShoppingBag,
  Loader2,
} from "lucide-react";
import confetti from "canvas-confetti";
import toast from "react-hot-toast";

const Success: React.FC = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  // 1. جلب بيانات السلة قبل حذفها
  const cart = useSelector((state: RootState) => state.cart);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [createOrder, { isLoading, isSuccess }] = useCreateOrderMutation();

  // استخدام useRef لمنع تكرار الطلب بسبب الـ StrictMode في React
  const hasCreatedOrder = useRef(false);

  useEffect(() => {
    const handleOrderSync = async () => {
      if (hasCreatedOrder.current) return;

      // التأكد أن السلة ليست فارغة وأن الدفع تم (وجود sessionId)
      if (cart.items.length > 0 && sessionId) {
        try {
          hasCreatedOrder.current = true;

          // 2. إرسال الطلب لقاعدة البيانات
          await createOrder({
            orderItems: cart.items.map((item) => ({
              dish: item._id, // تأكد إن الـ ID في السلة اسمه _id
              name: item.name,
              quantity: item.quantity,
              image: item.image,
              price: item.price,
            })),
            // 1. تعديل العنوان ليطابق الموديل
            shippingAddress: {
              details: "تم الدفع إلكترونياً عبر سترايب",
              city: "الرياض (أونلاين)",
              phone: "0000000000", // حقل مؤقت بما إن الدفع تم
            },
            // 2. الالتزام بالـ Enum الموجود في الموديل
            paymentMethod: "بطاقة ائتمان",
            totalPrice: cart.totalPrice,
            // 3. تأكيد الدفع بما إننا في صفحة النجاح
            isPaid: true,
            paidAt: new Date().toISOString(),
          }).unwrap();

          // 3. نجاح العملية -> مسح السلة والاحتفال
          dispatch(clearCart());
          // eslint-disable-next-line react-hooks/immutability
          fireConfetti();
          toast.success("تم تسجيل طلبك بنجاح!");
        } catch (error) {
          console.error("خطأ في تسجيل الطلب:", error);
          toast.error("حدث خطأ أثناء تحديث بيانات الطلب");
        }
      }
    };

    handleOrderSync();
  }, [dispatch, cart, createOrder, sessionId]);

  const fireConfetti = () => {
    confetti({ particleCount: 100, angle: 60, spread: 55, origin: { x: 0 } });
    confetti({ particleCount: 100, angle: 120, spread: 55, origin: { x: 1 } });
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#bc4a3c", "#1b3022", "#ffffff"],
    });
  };

  return (
    <div
      className="min-h-screen bg-slate-50 flex items-center justify-center px-4 font-['Cairo']"
      dir="rtl"
    >
      <div className="max-w-md w-full bg-white rounded-[3rem] p-10 shadow-2xl text-center border border-emerald-50">
        {isLoading ? (
          <div className="py-10">
            <Loader2 className="w-16 h-16 animate-spin text-[#1b3022] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-700">
              جاري تأكيد طلبك...
            </h2>
          </div>
        ) : (
          <>
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
              <CheckCircle size={50} strokeWidth={3} />
            </div>

            <h1 className="text-3xl font-black text-slate-800 mb-4">
              بالهنا والشفا يا حامد! 🥘
            </h1>
            <p className="text-slate-500 font-bold mb-8 leading-relaxed">
              تم استلام طلبك بنجاح والدفع مأمن عبر Stripe. شيفات "نَفَس" بدأوا
              الشغل على طلبك دلوقتي.
            </p>

            {sessionId && (
              <div className="bg-slate-50 rounded-2xl p-4 mb-8 border border-dashed border-slate-200">
                <p className="text-[10px] text-slate-400 font-black uppercase mb-1">
                  رقم جلسة الدفع
                </p>
                <p className="text-xs font-mono text-slate-600 break-all">
                  {sessionId}
                </p>
              </div>
            )}

            <div className="space-y-4">
              <Link
                to="/orders"
                className="w-full bg-[#1b3022] text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-black transition-all shadow-lg"
              >
                <Package size={20} /> تتبع طلبك الآن
              </Link>

              <Link
                to="/menu"
                className="w-full bg-slate-100 text-slate-600 py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-slate-200 transition-all"
              >
                <ShoppingBag size={20} /> طلب وجبة أخرى
              </Link>
            </div>
          </>
        )}

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#bc4a3c] hover:underline"
        >
          العودة للرئيسية <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default Success;
