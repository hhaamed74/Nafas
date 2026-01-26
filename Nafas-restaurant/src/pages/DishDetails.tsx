import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useGetDishQuery, useGetDishesQuery } from "../store/api/dishApi";
import { useTheme } from "../context/ThemeProvider";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";
import type { Dish } from "../types"; // تأكد من استيراد النوع الصحيح
import { toast } from "react-hot-toast"; // لو بتستخدم مكتبة تنبيهات
import {
  Star,
  Clock,
  Flame,
  ShoppingCart,
  ArrowRight,
  Minus,
  Plus,
  MessageSquare,
  User,
  UtensilsCrossed, // البديل الصحيح لـ Utensils في مكتبة lucide-react
} from "lucide-react";

const DishDetails: React.FC = () => {
  const dispatch = useDispatch();
  const handleAddToCart = () => {
    if (dish) {
      dispatch(addToCart({ dish, quantity }));
      toast.success(`تم إضافة ${quantity} ${dish.name} للسلة بنجاح!`, {
        style: {
          borderRadius: "15px",
          background: theme === "dark" ? "#333" : "#fff",
          color: theme === "dark" ? "#fff" : "#1b3022",
          fontWeight: "bold",
        },
      });
    }
  };
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [quantity, setQuantity] = useState<number>(1);

  // جلب بيانات الطبق الحالي
  const { data, isLoading, error } = useGetDishQuery(id!);
  // جلب كل الأطباق لترشيح "أطباق مشابهة"
  const { data: allDishesData } = useGetDishesQuery();

  if (isLoading)
    return (
      <div className="h-screen flex items-center justify-center font-black animate-pulse text-2xl">
        تحضير النَفَس...
      </div>
    );

  if (error || !data)
    return (
      <div className="h-screen flex flex-col items-center justify-center text-red-500 gap-4">
        <p className="font-black text-xl text-center">
          خطأ رسمي: تعذر العثور على بيانات الصنف المطلوبة.
        </p>
        <button
          onClick={() => navigate("/menu")}
          className="bg-[#bc4a3c] text-white px-6 py-2 rounded-xl font-bold"
        >
          العودة للمنيو
        </button>
      </div>
    );

  const dish: Dish = data.data.dish;

  // ترشيح أطباق مشابهة بدون any
  const relatedDishes: Dish[] = allDishesData?.data.dishes
    ? allDishesData.data.dishes
        .filter((d: Dish) => d.category === dish.category && d._id !== dish._id)
        .slice(0, 4)
    : [];

  return (
    <div
      className="min-h-screen pb-20 transition-colors duration-500"
      style={{
        backgroundColor: theme === "dark" ? "#0f172a" : "#fcfbf7",
        color: theme === "dark" ? "#fff" : "#1b3022",
      }}
    >
      {/* 1. Header & Back Button */}
      <div className="max-w-7xl mx-auto px-4 py-8 text-right">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 font-bold opacity-60 hover:opacity-100 transition-all"
        >
          <ArrowRight size={24} /> العودة للمنيو
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* 2. Main Dish Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/5 group order-1 lg:order-2">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-6 left-6 backdrop-blur-md bg-white/10 p-4 rounded-3xl border border-white/20">
              <div className="flex items-center gap-2 text-[#fbbf24] font-black text-xl">
                <Star fill="#fbbf24" size={24} /> {dish.rating?.toFixed(1)}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center text-right order-2 lg:order-1">
            <span className="text-[#bc4a3c] font-black tracking-widest uppercase mb-2 text-sm">
              أفضل صنف في قسم {dish.category}
            </span>
            <h1 className="text-5xl lg:text-6xl font-black mb-6 leading-tight">
              {dish.name}
            </h1>
            <p className="text-xl opacity-70 leading-relaxed mb-10 font-medium">
              {dish.description}
            </p>

            <div className="flex gap-10 mb-12 border-y border-black/5 dark:border-white/5 py-6 justify-start">
              <div className="flex items-center gap-3">
                <Clock className="text-[#bc4a3c]" size={28} />
                <span className="text-lg font-bold">
                  {dish.prepTime || 25} دقيقة
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Flame className="text-orange-500" size={28} />
                <span className="text-lg font-bold">
                  {dish.calories || 450} سعرة
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-8 flex-row-reverse">
              <span className="text-4xl lg:text-5xl font-black text-[#bc4a3c]">
                {dish.price * quantity} <span className="text-base">ج.م</span>
              </span>
              <div className="flex items-center gap-4 bg-black/5 dark:bg-white/10 p-2 rounded-2xl border border-black/10 dark:border-white/10">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 hover:bg-white dark:hover:bg-slate-700 rounded-xl shadow-sm transition-colors"
                >
                  <Minus size={20} />
                </button>
                <span className="text-2xl font-black px-4">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 hover:bg-white dark:hover:bg-slate-700 rounded-xl shadow-sm transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full py-5 bg-[#bc4a3c] text-white rounded-3xl font-black text-2xl flex items-center justify-center gap-4 shadow-xl hover:shadow-[#bc4a3c]/30 hover:-translate-y-1 transition-all"
            >
              <ShoppingCart size={28} /> إضافة للسلة
            </button>
          </div>
        </div>

        {/* 3. Reviews Section */}
        <div className="mb-24 text-right" dir="rtl">
          <h2 className="text-3xl font-black mb-10 flex items-center gap-3">
            <MessageSquare className="text-[#bc4a3c]" /> آراء عشاق نَفَس
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dish.reviews && dish.reviews.length > 0 ? (
              dish.reviews.map((rev) => (
                <div
                  key={rev._id}
                  className="p-6 rounded-3xl border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-3 mb-4 flex-row">
                    <div className="w-12 h-12 rounded-full bg-[#bc4a3c]/10 flex items-center justify-center">
                      <User className="text-[#bc4a3c]" />
                    </div>
                    <div>
                      <p className="font-bold">
                        {rev.user?.name || "عميل نَفَس"}
                      </p>
                      <div className="flex text-[#fbbf24] gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            fill={i < rev.rating ? "#fbbf24" : "none"}
                            stroke={i < rev.rating ? "none" : "currentColor"}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="opacity-70 italic">"{rev.review}"</p>
                </div>
              ))
            ) : (
              <p className="opacity-50 font-bold italic col-span-full text-center py-10">
                لا توجد تقييمات لهذا الطبق بعد.. كن أول من يقيمه!
              </p>
            )}
          </div>
        </div>

        {/* 4. Related Dishes Section */}
        {relatedDishes.length > 0 && (
          <div className="text-right">
            <h2 className="text-3xl font-black mb-10 flex items-center gap-3">
              <UtensilsCrossed className="text-[#bc4a3c]" /> قد يعجبك أيضاً
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedDishes.map((item) => (
                <Link
                  key={item._id}
                  to={`/dish/${item._id}`}
                  className="group block"
                >
                  <div className="rounded-2xl overflow-hidden mb-3 aspect-square border border-black/5 dark:border-white/5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h4 className="font-bold text-lg group-hover:text-[#bc4a3c] transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-[#bc4a3c] font-black">{item.price} ج.م</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DishDetails;
