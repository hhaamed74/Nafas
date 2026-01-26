import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock, Eye, EyeOff, UtensilsCrossed } from "lucide-react";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/slices/authSlice";
import { useLoginMutation } from "../store/api/authApi"; // استيراد الـ Hook الحقيقي

// تعريف واجهة الخطأ لضمان عدم استخدام any
interface ApiError {
  data?: {
    message?: string;
  };
}

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // استخدام الـ Mutation الذي يتصل بالباك إند الخاص بك
  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      toast.loading("جاري التحقق من البيانات...", { id: "login" });

      // استدعاء الباك إند: الباك إند يرجع { status, token, data: { user } }
      const response = await login(formData).unwrap();

      // حفظ البيانات في Redux Store
      dispatch(
        setCredentials({
          user: response.data.user,
          token: response.token,
        }),
      );

      toast.success(`نورت نَفَس يا ${response.data.user.name.split(" ")[0]}!`, {
        id: "login",
      });
      navigate("/menu");
    } catch (err) {
      const error = err as ApiError;
      toast.error(error.data?.message || "خطأ في البريد أو كلمة المرور", {
        id: "login",
      });
    }
  };

  return (
    <div
      className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-slate-900/50"
      dir="rtl"
    >
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-800 p-10 rounded-[3rem] shadow-2xl border border-black/5">
        {/* Logo & Header */}
        <div className="text-center">
          <div className="inline-flex p-4 rounded-3xl bg-[#bc4a3c]/10 mb-4">
            <UtensilsCrossed size={40} className="text-[#bc4a3c]" />
          </div>
          <h2 className="text-3xl font-black text-[#1b3022] dark:text-white">
            نورت نَفَس يا بطل
          </h2>
          <p className="mt-2 text-sm opacity-60 font-bold">
            سجل دخول عشان تكمل طلبك
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Email Field */}
            <div className="relative text-right">
              <label className="text-xs font-black mr-4 mb-1 block opacity-70">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <Mail
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#bc4a3c]"
                  size={20}
                />
                <input
                  type="email"
                  required
                  className="w-full pr-12 pl-4 py-4 bg-gray-50 dark:bg-slate-700 rounded-2xl border-none focus:ring-2 focus:ring-[#bc4a3c] transition-all outline-none font-bold"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="relative text-right">
              <label className="text-xs font-black mr-4 mb-1 block opacity-70">
                كلمة المرور
              </label>
              <div className="relative">
                <Lock
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#bc4a3c]"
                  size={20}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full pr-12 pl-12 py-4 bg-gray-50 dark:bg-slate-700 rounded-2xl border-none focus:ring-2 focus:ring-[#bc4a3c] transition-all outline-none font-bold text-right"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#bc4a3c]"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <Link
              to="/forgot-password"
              className="text-xs font-black text-[#bc4a3c] hover:underline"
            >
              نسيت كلمة السر؟
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-black rounded-2xl text-white bg-[#bc4a3c] hover:bg-[#a33d32] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#bc4a3c] transition-all shadow-lg hover:shadow-[#bc4a3c]/30 ${
              isLoading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            <span className="absolute left-0 inset-y-0 flex items-center pl-3">
              <LogIn className="h-5 w-5 text-[#ff8e7f] group-hover:text-white" />
            </span>
            {isLoading ? "جاري الدخول..." : "يلا بينا"}
          </button>
        </form>

        <div className="text-center pt-4">
          <p className="text-sm font-bold opacity-60 text-[#1b3022] dark:text-gray-400">
            لسه جديد معانا؟{" "}
            <Link
              to="/register"
              className="text-[#bc4a3c] font-black hover:underline"
            >
              افتح حساب في ثانية
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
