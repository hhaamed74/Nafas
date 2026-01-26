import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { setCredentials } from "../store/slices/authSlice";
import { useUpdateProfileMutation } from "../store/api/authApi";
import {
  useGetUserStatsQuery,
  useGetAllOrdersQuery,
  useUpdateOrderStatusMutation,
} from "../store/api/dishApi";
import {
  User,
  MapPin,
  Phone,
  ShoppingBag,
  Clock,
  TrendingUp,
  Edit3,
  X,
  Save,
  Loader2,
  Settings,
  type LucideIcon,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { toast } from "react-hot-toast";

// --- Interfaces ---
interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number | undefined;
  color: "rose" | "emerald" | "amber" | "blue";
}

interface OrderItem {
  _id: string;
  user: {
    name: string;
    email: string;
  };
  totalPrice: number;
  orderStatus: "قيد الانتظار" | "جاري التجهيز" | "تم التوصيل" | "ملغي";
  createdAt: string;
}

const chartData = [
  { name: "السبت", total: 400 },
  { name: "الأحد", total: 700 },
  { name: "الاثنين", total: 500 },
  { name: "الثلاثاء", total: 900 },
  { name: "الأربعاء", total: 600 },
  { name: "الخميس", total: 1200 },
  { name: "الجمعة", total: 1000 },
];

const Dashboard: React.FC = () => {
  const { user, token } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  // Queries
  const { data: statsData, isLoading: isStatsLoading } = useGetUserStatsQuery();
  const { data: allOrdersData, isLoading: isOrdersLoading } =
    useGetAllOrdersQuery(undefined, {
      skip: user?.role !== "admin",
    });

  // Mutations
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const [updateStatus, { isLoading: isStatusUpdating }] =
    useUpdateOrderStatusMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: "01012345678",
    address: "المعادي، شارع 9، القاهرة",
  });

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await updateProfile({ name: formData.name }).unwrap();
      dispatch(setCredentials({ user: response.data.user, token }));
      toast.success("تم التحديث بنجاح يا بطل! 🔥");
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err?.data?.message || "فشل التحديث");
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      await updateStatus({ id: orderId, status: newStatus }).unwrap();
      toast.success(`تم تحديث حالة الطلب إلى ${newStatus}`);
    } catch (err: any) {
      toast.error(err?.data?.message || "فشل تحديث الحالة");
    }
  };

  return (
    <div
      className="min-h-screen bg-[var(--color-bg)] py-8 px-4 font-['Cairo'] transition-colors duration-500"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-sm border border-slate-200/50 dark:border-slate-800">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#bc4a3c] to-[#ff8e7f] flex items-center justify-center text-white text-3xl font-black shadow-lg">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-800 dark:text-white">
                أهلاً، {user?.name?.split(" ")[0]} 👋
              </h1>
              <p className="text-slate-500 dark:text-slate-400 font-bold mt-1 text-sm">
                مستوى الحساب:{" "}
                <span className="text-[#bc4a3c]">
                  {user?.role === "admin" ? "مدير النظام" : "ذهبي VIP"}
                </span>
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all"
          >
            <Edit3 size={18} /> تعديل البروفايل
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={ShoppingBag}
            label="إجمالي الطلبات"
            value={isStatsLoading ? "..." : statsData?.data.totalOrders}
            color="rose"
          />
          <StatCard
            icon={TrendingUp}
            label="إجمالي المحفظة"
            value={isStatsLoading ? "..." : `${statsData?.data.totalSpent} ج.م`}
            color="emerald"
          />
          <StatCard
            icon={Clock}
            label="تحت التنفيذ"
            value={isStatsLoading ? "..." : statsData?.data.activeOrders}
            color="amber"
          />
          <StatCard
            icon={MapPin}
            label="عناوين مسجلة"
            value={isStatsLoading ? "..." : statsData?.data.addressCount}
            color="blue"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Chart */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-sm border border-slate-200/50 dark:border-slate-800">
              <h3 className="text-xl font-black flex items-center gap-2 mb-8 text-slate-800 dark:text-slate-100">
                <TrendingUp className="text-[var(--color-primary)]" />
                <span>نشاط الطلبات</span>
              </h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient
                        id="colorTotal"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#bc4a3c"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#bc4a3c"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#e2e8f0"
                    />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: "#94a3b8",
                        fontSize: 12,
                        fontWeight: "bold",
                      }}
                    />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "20px",
                        border: "none",
                        direction: "rtl",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="total"
                      stroke="#bc4a3c"
                      strokeWidth={4}
                      fillOpacity={1}
                      fill="url(#colorTotal)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Admin Orders Management */}
            {user?.role === "admin" && (
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-sm border border-slate-200/50 dark:border-slate-800 transition-colors">
                <h3 className="text-xl font-black mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-100">
                  <ShoppingBag className="text-[var(--color-primary)]" />
                  <span>إدارة طلبات النظام</span>
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-separate border-spacing-y-3">
                    <thead>
                      {/* تحسين لون رؤوس الجدول */}
                      <tr className="text-slate-500 dark:text-slate-400 text-xs font-black">
                        <th className="pr-6 pb-2">الطلب</th>
                        <th className="pb-2">العميل</th>
                        <th className="pb-2">الحالة</th>
                        <th className="pl-6 pb-2 text-center">الإجراء</th>
                      </tr>
                    </thead>
                    <tbody>
                      {isOrdersLoading ? (
                        <tr>
                          <td colSpan={4} className="text-center py-10">
                            <Loader2 className="animate-spin mx-auto text-[var(--color-primary)]" />
                          </td>
                        </tr>
                      ) : (
                        allOrdersData?.data.orders.map((order: OrderItem) => (
                          <tr
                            key={order._id}
                            className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl transition-all hover:shadow-md"
                          >
                            {/* لون رقم الطلب */}
                            <td className="pr-6 py-5 font-bold text-xs text-slate-600 dark:text-slate-300">
                              #{order._id.slice(-6)}
                            </td>
                            {/* لون اسم العميل - أبيض في الدارك */}
                            <td className="py-5 font-black text-sm text-slate-800 dark:text-white">
                              {order.user?.name || "عميل زائر"}
                            </td>
                            {/* لون الحالة - يستخدم الـ Primary */}
                            <td className="py-5 text-xs font-black text-[var(--color-primary)]">
                              {order.orderStatus}
                            </td>
                            {/* الـ Select المظبوط */}
                            <td className="pl-6 py-5 text-center">
                              <select
                                className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-xs font-bold p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer transition-all"
                                value={order.orderStatus}
                                onChange={(e) =>
                                  handleStatusChange(order._id, e.target.value)
                                }
                                disabled={isStatusUpdating}
                              >
                                <option value="قيد الانتظار">
                                  قيد الانتظار
                                </option>
                                <option value="جاري التجهيز">
                                  جاري التجهيز
                                </option>
                                <option value="تم التوصيل">تم التوصيل</option>
                                <option value="ملغي">ملغي</option>
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* User Info Card */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-sm border border-slate-200/50 space-y-8 h-fit">
            <h3 className="text-xl font-black border-b border-slate-200 dark:border-slate-800 pb-4 text-slate-800 dark:text-slate-100 transition-colors">
              معلومات الحساب
            </h3>
            <div className="space-y-6">
              <InfoItem icon={User} label="الاسم" value={user?.name} />
              <InfoItem icon={MapPin} label="الإيميل" value={user?.email} />
              <InfoItem icon={Phone} label="الجوال" value={formData.phone} />
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-[10px] font-black text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
                  العنوان الافتراضي
                </p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 transition-colors">
                  {formData.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            onClick={() => !isUpdating && setIsModalOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[3rem] p-8 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black flex items-center gap-2">
                <Settings className="text-[#bc4a3c]" /> تعديل البيانات
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleUpdate} className="space-y-5">
              <InputGroup
                label="الاسم بالكامل"
                value={formData.name}
                onChange={(v) => setFormData({ ...formData, name: v })}
              />
              <InputGroup
                label="رقم الهاتف"
                value={formData.phone}
                onChange={(v) => setFormData({ ...formData, phone: v })}
              />
              <button
                disabled={isUpdating}
                className="w-full bg-[#bc4a3c] text-white py-5 rounded-2xl font-black shadow-lg flex items-center justify-center gap-2"
              >
                {isUpdating ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    <Save size={20} /> حفظ التغييرات
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Subcomponents ---
const StatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  label,
  value,
  color,
}) => {
  const colors = {
    rose: "bg-rose-50 text-rose-600 dark:bg-rose-500/10",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-500/10",
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10",
  };
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] shadow-sm flex items-center gap-5 border border-slate-200/50">
      <div className={`p-4 rounded-2xl ${colors[color]}`}>
        <Icon size={28} />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400">{label}</p>
        <p className="text-xl font-black dark:text-white">{value}</p>
      </div>
    </div>
  );
};

const InfoItem: React.FC<{
  icon: LucideIcon;
  label: string;
  value?: string;
}> = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-4 group">
    <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-[#bc4a3c] transition-colors">
      <Icon size={18} />
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase">{label}</p>
      <p className="font-bold text-sm text-slate-700 dark:text-slate-200 truncate max-w-[180px]">
        {value || "غير مسجل"}
      </p>
    </div>
  </div>
);

const InputGroup: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
}> = ({ label, value, onChange }) => (
  <div className="space-y-2 text-right">
    <label className="text-xs font-black opacity-50 mr-2">{label}</label>
    <input
      type="text"
      className="w-full bg-slate-50 dark:bg-slate-800 py-4 px-6 rounded-2xl outline-none focus:ring-2 focus:ring-[#bc4a3c] font-bold"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default Dashboard;
