import React from "react";
import { useGetDishesQuery } from "../store/api/dishApi";
import DishCard from "../components/DishCard";
import { useTheme } from "../context/ThemeProvider";

const Menu: React.FC = () => {
  const { data, isLoading, error } = useGetDishesQuery();
  const { theme } = useTheme();

  // رسالة تحميل احترافية
  if (isLoading)
    return (
      <div
        className="text-center py-32 font-black text-2xl animate-pulse"
        style={{ color: theme === "dark" ? "#f4ebd0" : "#1b3022" }}
      >
        جاري تحضير قائمة الطعام...
      </div>
    );

  // رسالة خطأ رسمية
  if (error) {
    return (
      <div className="text-center py-32 px-4">
        <div
          className="max-w-md mx-auto p-6 rounded-2xl border bg-red-500/5 border-red-500/20"
          style={{ color: "#ef4444" }}
        >
          <p className="font-bold text-lg">عذراً، حدث خطأ في النظام</p>
          <p className="text-sm opacity-80 mt-2">
            تعذر استرداد بيانات قائمة الطعام من الخادم حالياً.
          </p>
        </div>
      </div>
    );
  }

  const dishes = data?.data.dishes || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* عنوان الصفحة المتجاوب مع المود */}
      <header className="mb-12 text-center">
        <h1
          className="text-4xl md:text-5xl font-black mb-4 transition-colors"
          style={{ color: theme === "dark" ? "#ffffff" : "#1b3022" }}
        >
          قائمة الطعام <span style={{ color: "#bc4a3c" }}>(نَفَس)</span>
        </h1>
        <div className="h-1.5 w-24 bg-[#bc4a3c] mx-auto rounded-full opacity-80" />
      </header>

      {/* الشبكة (Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10">
        {dishes.map((dish: any) => (
          <DishCard key={dish._id} dish={dish} />
        ))}
      </div>

      {/* في حال كانت القائمة فارغة */}
      {dishes.length === 0 && (
        <div
          className="text-center py-20 opacity-60 font-bold"
          style={{ color: theme === "dark" ? "#f4ebd0" : "#1b3022" }}
        >
          لا توجد أطباق متاحة حالياً في المنيو.
        </div>
      )}
    </div>
  );
};

export default Menu;
