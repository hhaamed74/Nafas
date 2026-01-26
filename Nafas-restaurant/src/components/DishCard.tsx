import React from "react";
import type { Dish } from "../types";
import { Star, ShoppingCart, Clock, Flame } from "lucide-react";
import { useTheme } from "../context/ThemeProvider";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux"; // 1. استيراد الـ Dispatch
import { addToCart } from "../store/slices/cartSlice"; // 2. استيراد الأكشن
import { toast } from "react-hot-toast"; // 3. استيراد التوست

interface DishCardProps {
  dish: Dish;
}

const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme } = useTheme();

  const rating = dish.rating || 5;
  const ingredients = dish.description || "وصف شهي محضر بعناية من نَفَس";
  const preparationTime = dish.prepTime || 25;
  const caloriesCount = dish.calories || 450;

  // دالة الإضافة للسلة من الكارت مباشرة
  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation(); // 4. منع الانتقال لصفحة التفاصيل عند الضغط على الزرار

    dispatch(addToCart({ dish, quantity: 1 }));

    toast.success(`تم إضافة ${dish.name} للسلة`, {
      icon: "🛒",
      style: {
        borderRadius: "12px",
        background: theme === "dark" ? "#1e293b" : "#1b3022",
        color: "#fff",
        fontFamily: "Cairo, sans-serif",
        fontWeight: "bold",
      },
    });
  };

  return (
    <div
      onClick={() => navigate(`/dish/${dish._id}`)}
      className="group rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border relative cursor-pointer"
      style={{
        backgroundColor: theme === "dark" ? "#0f172a" : "#ffffff",
        borderColor:
          theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
      }}
    >
      {/* سكشن الصورة والتقييم */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        <div
          className="absolute top-4 right-4 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-xl"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
        >
          <div className="flex -space-x-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={12}
                fill={
                  s <= Math.round(rating) ? "#FBBF24" : "rgba(255,255,255,0.3)"
                }
                stroke="none"
                className={
                  s <= Math.round(rating) ? "drop-shadow-[0_0_3px_#FBBF24]" : ""
                }
              />
            ))}
          </div>
          <span className="text-xs font-black text-white ml-1">
            {rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* سكشن البيانات */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1 text-right">
            <h3
              className="text-xl font-black mb-1 line-clamp-1"
              style={{ color: theme === "dark" ? "#ffffff" : "#1b3022" }}
            >
              {dish.name}
            </h3>
            <p
              className="text-xs mb-3 line-clamp-1 opacity-60 font-medium"
              style={{ color: theme === "dark" ? "#cbd5e1" : "#4b5563" }}
            >
              {ingredients}
            </p>
          </div>

          <div className="text-left mr-3">
            <span
              className="font-black text-xl block leading-none"
              style={{ color: "#bc4a3c" }}
            >
              {dish.price}
            </span>
            <span
              className="text-[10px] font-bold opacity-50 block mt-1 text-center"
              style={{ color: theme === "dark" ? "#ffffff" : "#1b3022" }}
            >
              ج.م
            </span>
          </div>
        </div>

        {/* سكشن المعلومات التقنية */}
        <div className="flex gap-4 mb-5 border-y py-3 border-black/5 dark:border-white/5 justify-end">
          <div
            className="flex items-center gap-1.5 text-[11px] font-bold"
            style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
          >
            <span>{caloriesCount} سعرة</span>
            <Flame size={15} className="text-orange-500" />
          </div>
          <div
            className="flex items-center gap-1.5 text-[11px] font-bold"
            style={{ color: theme === "dark" ? "#94a3b8" : "#64748b" }}
          >
            <span>{preparationTime} دقيقة</span>
            <Clock size={15} className="text-[#bc4a3c]" />
          </div>
        </div>

        {/* زر الإضافة للسلة */}
        <button
          onClick={handleQuickAdd} // 5. ربط الدالة
          className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-black transition-all active:scale-[0.95] shadow-lg hover:shadow-[#bc4a3c]/20"
          style={{
            backgroundColor: theme === "dark" ? "#bc4a3c" : "#1b3022",
            color: "#ffffff",
          }}
        >
          <ShoppingCart size={20} />
          <span>إضافة للسلة</span>
        </button>
      </div>
    </div>
  );
};

export default DishCard;
