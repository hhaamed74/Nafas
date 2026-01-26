import React from "react";
import { ShieldCheck, Lock, AlertCircle, Scale } from "lucide-react";

const TermsAndPolicy: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-[#fcfcfc] dark:bg-slate-950 py-16 px-4 font-['Cairo']"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex p-4 bg-[#bc4a3c]/10 rounded-3xl text-[#bc4a3c] mb-6">
            <ShieldCheck size={48} />
          </div>
          <h1 className="text-4xl font-black text-slate-800 dark:text-white mb-4">
            اتفاقية الاستخدام والخصوصية
          </h1>
          <p className="text-slate-500 font-bold">آخر تحديث: يناير 2026</p>
        </div>

        {/* --- سياسة الخصوصية Section --- */}
        <section className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-800 mb-12">
          <div className="flex items-center gap-4 mb-8">
            <Lock className="text-[#bc4a3c]" size={32} />
            <h2 className="text-2xl font-black">سياسة الخصوصية</h2>
          </div>

          <div className="space-y-8 text-slate-600 dark:text-slate-400">
            <PolicyItem
              title="جمع المعلومات"
              desc="نقوم بجمع البيانات اللازمة فقط لإتمام عملية الطلب، مثل الاسم، رقم الهاتف، وعنوان التوصيل لضمان وصول وجباتنا إليكم بأفضل جودة."
            />
            <PolicyItem
              title="أمن البيانات"
              desc="نستخدم بروتوكولات تشفير متطورة لحماية بياناتكم الشخصية ومعلومات الدفع، ولا يتم مشاركتها مع أي جهات خارجية إلا لغرض التوصيل."
            />
            <PolicyItem
              title="ملفات تعريف الارتباط"
              desc="نستخدم ملفات الكوكيز لتحسين تجربة المستخدم وحفظ تفضيلاتكم داخل تطبيق نَفَس."
            />
          </div>
        </section>

        {/* --- الشروط والأحكام Section --- */}
        <section className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-8">
            <Scale className="text-[#bc4a3c]" size={32} />
            <h2 className="text-2xl font-black">الشروط والأحكام</h2>
          </div>

          <div className="space-y-8 text-slate-600 dark:text-slate-400">
            <PolicyItem
              title="الطلبات والإلغاء"
              desc="يمكن إلغاء الطلب خلال 5 دقائق من تأكيده. في حال البدء في تحضير الطعام، قد لا نتمكن من استرداد المبلغ."
            />
            <PolicyItem
              title="التوصيل"
              desc="نسعى جاهدين للتوصيل في الوقت المحدد، ولكن قد تتأثر المواعيد بظروف المرور أو ضغط الطلبات."
            />
            <PolicyItem
              title="الأسعار والدفع"
              desc="جميع الأسعار الموضحة تشمل ضريبة القيمة المضافة، ويحق للمطعم تعديل الأسعار بما يتناسب مع تكلفة المكونات الطازجة."
            />
          </div>
        </section>

        <div className="mt-12 p-6 bg-amber-50 dark:bg-amber-950/20 rounded-3xl border border-amber-100 dark:border-amber-900 flex items-start gap-4">
          <AlertCircle className="text-amber-600 flex-shrink-0" />
          <p className="text-sm font-bold text-amber-800 dark:text-amber-200 leading-relaxed">
            باستخدامك لموقع مطعم نَفَس، فإنك توافق ضمنياً على كافة البنود
            المذكورة أعلاه. نحن ملتزمون دائماً بتقديم أفضل خدمة تليق بكم.
          </p>
        </div>
      </div>
    </div>
  );
};

const PolicyItem = ({ title, desc }: { title: string; desc: string }) => (
  <div className="space-y-3">
    <h3 className="text-lg font-black text-slate-800 dark:text-slate-200 flex items-center gap-2">
      <div className="w-2 h-2 bg-[#bc4a3c] rounded-full" />
      {title}
    </h3>
    <p className="font-bold leading-relaxed pr-4 border-r-2 border-slate-100 dark:border-slate-800">
      {desc}
    </p>
  </div>
);

export default TermsAndPolicy;
