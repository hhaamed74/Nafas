import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, Mail, Lock, User } from "lucide-react";
import { toast } from "react-hot-toast";

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error("كلمات المرور مش متطابقة يا حامد!");
    }
    // Logic الـ API هنا
    toast.success("تم إنشاء الحساب بنجاح! نورت عيلة نَفَس");
    navigate("/login");
  };

  return (
    <div
      className="min-h-[90vh] flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-slate-900/50"
      dir="rtl"
    >
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-800 p-10 rounded-[3rem] shadow-2xl border border-black/5">
        <div className="text-center">
          <div className="inline-flex p-4 rounded-3xl bg-[#1b3022]/10 mb-4">
            <UserPlus
              size={40}
              className="text-[#1b3022] dark:text-[#bc4a3c]"
            />
          </div>
          <h2 className="text-3xl font-black text-[#1b3022] dark:text-white">
            حساب جديد.. نَفَس جديد
          </h2>
          <p className="mt-2 text-sm opacity-60 font-bold">
            انضم لأكبر عيلة أكيلة في مصر
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Full Name */}
            <div className="relative">
              <label className="text-xs font-black mr-4 mb-1 block opacity-70">
                الاسم بالكامل
              </label>
              <div className="relative">
                <User
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#bc4a3c]"
                  size={20}
                />
                <input
                  type="text"
                  required
                  className="w-full pr-12 pl-4 py-4 bg-gray-50 dark:bg-slate-700 rounded-2xl border-none focus:ring-2 focus:ring-[#bc4a3c] transition-all outline-none font-bold"
                  placeholder="حامد الشهاوي"
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Email */}
            <div className="relative">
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
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Password */}
            <div className="relative">
              <label className="text-xs font-black mr-4 mb-1 block opacity-70">
                كلمة المرور
              </label>
              <div className="relative">
                <Lock
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#bc4a3c]"
                  size={20}
                />
                <input
                  type="password"
                  required
                  className="w-full pr-12 pl-4 py-4 bg-gray-50 dark:bg-slate-700 rounded-2xl border-none focus:ring-2 focus:ring-[#bc4a3c] transition-all outline-none font-bold"
                  placeholder="••••••••"
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-4 px-4 border border-transparent text-lg font-black rounded-2xl text-white bg-[#1b3022] hover:bg-[#15251a] dark:bg-[#bc4a3c] dark:hover:bg-[#a33d32] transition-all shadow-lg"
          >
            سجل الآن
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm font-bold opacity-60">
            عندك حساب فعلاً؟{" "}
            <Link
              to="/login"
              className="text-[#bc4a3c] font-black hover:underline"
            >
              سجل دخولك
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
