import React from "react";
import { Utensils, Heart, ChefHat, Sparkles } from "lucide-react";

const AboutPage: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-white dark:bg-slate-950 font-['Cairo']"
      dir="rtl"
    >
      {/* Hero Section - قصة النَفَس */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img
          src="https://images.unsplash.com/photo-1567103473067-66835a740411?q=80&w=2000"
          alt="Egyptian Food"
          className="absolute inset-0 w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[10s]"
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-2xl">
            سر الأكلة في <span className="text-[#bc4a3c]">نَفَسـ</span>ها
          </h1>
          <p className="text-xl text-slate-200 max-w-2xl mx-auto font-bold leading-relaxed">
            نحن لا نقدم مجرد طعام، نحن نقدم تراثاً مصرياً أصيلاً يُطبخ بحب
            وعناية لينقلكم إلى قلب القاهرة مع كل لقمة.
          </p>
        </div>
      </section>

      {/* Our Story - الحكاية */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-[#bc4a3c]/10 text-[#bc4a3c] px-4 py-2 rounded-full font-black text-sm">
              <Sparkles size={16} />
              حكايتنا بدأت من البيت
            </div>
            <h2 className="text-4xl font-black text-slate-800 dark:text-white leading-tight">
              ليه سمينا المطعم <span className="text-[#bc4a3c]">"نَفَس"</span>؟
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              في بيوتنا المصرية، دايماً بنقول "الأكل ده نَفَس". النَفَس مش مجرد
              بهارات، هو الشغف والاهتمام اللي بيحطه الشيف في كل طبق. بدأنا
              "نَفَس" عشان نرجع طعم أكل ستات البيوت والأمهات، باستخدام أجود
              المكونات المحلية الطازجة.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                <h4 className="text-3xl font-black text-[#bc4a3c] mb-2">
                  100%
                </h4>
                <p className="text-sm font-bold text-slate-500">مكونات بلدية</p>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                <h4 className="text-3xl font-black text-[#bc4a3c] mb-2">+50</h4>
                <p className="text-sm font-bold text-slate-500">وصفة تراثية</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-[#bc4a3c]/20 rounded-[4rem] blur-2xl rotate-3" />
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000"
              className="relative rounded-[3rem] shadow-2xl object-cover h-[500px] w-full"
              alt="Chef cooking"
            />
          </div>
        </div>
      </section>

      {/* Values - قيمنا */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-24">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl font-black mb-4">ما يميز مطبخنا</h2>
          <div className="w-24 h-1.5 bg-[#bc4a3c] mx-auto rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <ValueCard
            icon={ChefHat}
            title="أيدي خبيرة"
            desc="نخبة من الطهاة المصريين الذين توارثوا سر الصنعة أباً عن جد."
          />
          <ValueCard
            icon={Heart}
            title="الجودة أولاً"
            desc="نختار خضرواتنا ولحومنا يومياً من المزارع لضمان طعم طازج لا يُنسى."
          />
          <ValueCard
            icon={Utensils}
            title="نظافة تامة"
            desc="نطبق أعلى معايير السلامة الغذائية العالمية في مطبخنا."
          />
        </div>
      </section>
    </div>
  );
};

const ValueCard = ({ icon: Icon, title, desc }: any) => (
  <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800 text-center group">
    <div className="w-20 h-20 bg-[#bc4a3c]/5 rounded-3xl flex items-center justify-center text-[#bc4a3c] mx-auto mb-6 group-hover:scale-110 transition-transform">
      <Icon size={40} />
    </div>
    <h3 className="text-xl font-black mb-4">{title}</h3>
    <p className="text-slate-500 font-bold leading-relaxed">{desc}</p>
  </div>
);

export default AboutPage;
