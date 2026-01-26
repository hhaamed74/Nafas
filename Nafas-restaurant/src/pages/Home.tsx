import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Utensils, ShieldCheck, Truck } from "lucide-react";
import { useTheme } from "../context/ThemeProvider";

const Home: React.FC = () => {
  const { theme } = useTheme(); // استخراج حالة الثيم الحالية
  return (
    <div className="overflow-hidden bg-[var(--color-bg)] transition-colors duration-300">
      {/* ================= Hero Section ================= */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-right z-10"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="
                inline-block mb-4 px-4 py-1 rounded-full text-sm font-bold
                text-[var(--color-primary)]
                bg-[color-mix(in srgb, var(--color-primary) 15%, transparent)]
              "
            >
              مرحباً بكم في مطعم نَفَس
            </motion.span>

            <h1 className="text-6xl md:text-8xl font-black leading-tight text-[var(--color-text)]">
              طعم <span className="text-[var(--color-primary)]">البيوت</span>
              <br />
              بلمسة احترافية
            </h1>

            <p className="mt-6 text-xl max-w-lg leading-relaxed font-medium text-[var(--color-text)]/80">
              بنقدم لك أشهى الأكلات المصرية الأصيلة، مطبوخة بكل حب ونَفَس عالي،
              عشان تحس إنك في بيتك مع كل لقمة.
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-10 justify-start">
              {/* Primary */}
              <Link
                to="/menu"
                className="
                  group px-8 py-4 rounded-2xl font-bold flex items-center gap-2
                  bg-[var(--color-primary)] text-white
                  hover:opacity-90 transition-all shadow-xl
                "
              >
                استكشف المنيو
                <ArrowRight className="group-hover:-translate-x-2 transition-transform" />
              </Link>

              {/* Secondary */}
              <Link
                to="/about"
                className="
    px-8 py-4 rounded-2xl font-bold border-2
    border-[var(--color-primary)]
    text-[var(--color-primary)]
    hover:bg-[var(--color-primary)]
    hover:text-white
    transition-all
    inline-block
    text-center
  "
              >
                قصتنا
              </Link>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div
              className="
                absolute -top-10 -right-10 w-64 h-64 rounded-full blur-3xl
                bg-[color-mix(in srgb, var(--color-primary) 20%, transparent)]
              "
            />

            <img
              src="https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=1000&auto=format&fit=crop"
              alt="Egyptian Food"
              className="
                relative z-10 rounded-[3rem] shadow-2xl
                border-8 border-white dark:border-slate-800
                transform rotate-3 hover:rotate-0
                transition-transform duration-500
              "
            />

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="
                absolute -bottom-6 -left-6 z-20
                bg-white dark:bg-slate-800
                p-6 rounded-3xl shadow-2xl
                flex items-center gap-4
                border border-[var(--color-border)]
              "
            >
              <div
                className="absolute -bottom-8 -left-12 z-20 p-5 rounded-2xl shadow-2xl flex items-center gap-4 border backdrop-blur-md"
                style={{
                  minWidth: "240px", // يضمن إن الـ Card ميتضغطش عمودياً
                  backgroundColor:
                    theme === "dark"
                      ? "rgba(15, 23, 42, 0.9)" // لون Slate غامق للدارك
                      : "rgba(255, 255, 255, 0.95)", // أبيض صريح للايت
                  borderColor:
                    theme === "dark"
                      ? "rgba(255,255,255,0.1)"
                      : "rgba(27,48,34,0.1)",
                }}
              >
                {/* الأيقونة - ثابتة في مكانها */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor:
                      theme === "dark"
                        ? "rgba(231,111,81,0.15)"
                        : "rgba(188,74,60,0.1)",
                    color: theme === "dark" ? "#e76f51" : "#bc4a3c",
                  }}
                >
                  <Utensils size={28} />
                </div>

                {/* النصوص - مترتبة صح */}
                <div className="flex flex-col items-start leading-tight">
                  <span
                    className="font-black text-xl"
                    style={{ color: theme === "dark" ? "#f8fafc" : "#1b3022" }}
                  >
                    أكثر من 50
                  </span>
                  <span
                    className="text-sm font-medium whitespace-nowrap"
                    style={{ color: theme === "dark" ? "#cbd5e1" : "#4b5563" }}
                  >
                    صنف مصري أصيل
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= Features ================= */}
      <section className="py-20 bg-black/5 dark:bg-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
            {
              title: "جودة مضمونة",
              desc: "خضروات طازجة ولحوم بلدية 100%",
              icon: ShieldCheck,
            },
            {
              title: "توصيل سريع",
              desc: "أكلك هيوصلك سخن وكأنه لسه طالع من الفرن",
              icon: Truck,
            },
            {
              title: "نَفَس بيتي",
              desc: "كل طبق ليه حكاية وطعم ملوش مثيل",
              icon: Utensils,
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="
          p-8 rounded-[2.5rem] text-center
          bg-white dark:bg-slate-900
          border border-slate-100 dark:border-slate-800
          shadow-sm hover:shadow-2xl transition-all duration-300
        "
            >
              <div className="flex justify-center mb-6 text-[var(--color-primary)]">
                <feature.icon size={48} strokeWidth={1.5} />
              </div>

              {/* تعديل لون العنوان ليكون أسود/رمادي داكن جداً في اللايت */}
              <h3 className="text-2xl font-black mb-3 text-slate-800 dark:text-white">
                {feature.title}
              </h3>

              {/* تعديل لون الوصف لتباين أفضل */}
              <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
