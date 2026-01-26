import React from "react";
import { useGetMyOrdersQuery } from "../store/api/dishApi";
import {
  ShoppingBasket,
  Package,
  Clock,
  CheckCircle,
  AlertCircle,
  type LucideIcon,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";

// --- Interfaces ---
interface OrderItem {
  _id: string;
  orderItems: any[];
  totalPrice: number;
  orderStatus: string;
  createdAt: string;
}

const MyOrders: React.FC = () => {
  const { data, isLoading, error } = useGetMyOrdersQuery();
  const orders = data?.data?.orders || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-['Cairo'] bg-[var(--color-bg)]">
        <Loader2 className="animate-spin text-[var(--color-primary)] w-12 h-12" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center font-['Cairo'] px-4">
        <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-xl text-center max-w-md border border-rose-100 dark:border-rose-900/30">
          <AlertCircle className="mx-auto text-rose-500 mb-6" size={54} />
          <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-4">
            حدث خطأ في الاتصال
          </h2>
          <Link
            to="/login"
            className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-full font-bold inline-block transition-transform hover:scale-105"
          >
            تسجيل الدخول مجدداً
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[var(--color-bg)] py-16 px-6 font-['Cairo'] transition-colors duration-500"
      dir="rtl"
    >
      <div className="max-w-5xl mx-auto">
        {/* --- Header Section (Fixed Spacing) --- */}
        <div className="flex items-center gap-6 mb-16">
          <div className="p-4 bg-[var(--color-primary)] text-white rounded-[1.5rem] shadow-2xl rotate-3">
            <ShoppingBasket size={32} />
          </div>
          <div className="text-right flex flex-col gap-4 my-orders-header">
            <h1 className="text-4xl font-black leading-tight">طلباتي</h1>
            <p className="font-black text-xl">
              سجل وجباتك اللذيذة من نَفَس الرياض
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-20 rounded-[4rem] text-center shadow-sm border border-dashed border-slate-300 dark:border-slate-700">
            <Package
              size={80}
              className="mx-auto text-slate-200 dark:text-slate-700 mb-8"
            />
            <h2 className="text-2xl font-black mb-6 text-slate-800 dark:text-white">
              قائمة طلباتك فارغة حالياً
            </h2>
            <Link
              to="/menu"
              className="bg-[var(--color-primary)] text-white px-12 py-4 rounded-full font-black hover:shadow-lg transition-all inline-block"
            >
              استعرض القائمة الآن
            </Link>
          </div>
        ) : (
          <div className="grid gap-8">
            {" "}
            {/* مسافة أكبر بين الكروت */}
            {orders.map((order: OrderItem) => (
              <div
                key={order._id}
                className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800/50 hover:shadow-xl transition-all group"
              >
                <div className="flex flex-wrap justify-between items-center gap-8">
                  <div className="space-y-3 text-right">
                    <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      كود الطلب: #{order._id.slice(-6)}
                    </span>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-[var(--color-primary)] transition-colors">
                      {order.orderItems.length}{" "}
                      {order.orderItems.length > 1
                        ? "أصناف متنوعة"
                        : "صنف واحد"}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 font-bold">
                      <Clock size={16} />
                      <span>
                        {new Date(order.createdAt).toLocaleDateString("ar-SA", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-10 mr-auto">
                    <div className="text-left border-l border-slate-100 dark:border-slate-800 pl-10 hidden sm:block">
                      <p className="text-xs font-black text-slate-400 uppercase mb-1">
                        إجمالي الفاتورة
                      </p>
                      <p className="text-3xl font-black text-[var(--color-primary)]">
                        {order.totalPrice} <span className="text-sm">ج.م</span>
                      </p>
                    </div>
                    <StatusBadge status={order.orderStatus} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Status Badge ---
const StatusBadge = ({ status }: { status: string }) => {
  const config: Record<
    string,
    { label: string; color: string; icon: LucideIcon }
  > = {
    "قيد الانتظار": {
      label: "قيد الانتظار",
      color:
        "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800/50",
      icon: Clock,
    },
    "جاري التجهيز": {
      label: "يتم التحضير",
      color:
        "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/50",
      icon: Package,
    },
    "تم التوصيل": {
      label: "تم التوصيل",
      color:
        "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800/50",
      icon: CheckCircle,
    },
    ملغي: {
      label: "ملغي",
      color:
        "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800/50",
      icon: AlertCircle,
    },
  };

  const currentStatus = config[status] || config["قيد الانتظار"];
  const Icon = currentStatus.icon;

  return (
    <span
      className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-sm border ${currentStatus.color}`}
    >
      <Icon size={18} />
      {currentStatus.label}
    </span>
  );
};

export default MyOrders;
