import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer
      className="
        bg-[var(--color-footer-bg)]
        text-white/80
        transition-colors duration-300
      "
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <h2 className="text-white text-3xl font-black tracking-tighter">
              نَفَس
            </h2>
            <p className="text-sm leading-relaxed text-white/70 font-medium">
              نقدم لكم جوهر المطبخ المصري في قلب السعودية. أكلنا يُطبخ "بـنَفَس"
              أصيل وشغف لا ينتهي ليصل إلى مائدتكم طازجاً وشهياً.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <Link
                  key={index}
                  to="#"
                  className="
                    w-10 h-10 flex items-center justify-center rounded-full
                    bg-white/5 text-white/70
                    hover:bg-[var(--color-primary)] hover:text-white
                    transition-all duration-300
                  "
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-black mb-6 text-lg">روابط سريعة</h3>
            <ul className="space-y-4 text-sm font-bold">
              <li>
                <Link
                  to="/menu"
                  className="hover:text-[var(--color-primary)] transition-colors"
                >
                  قائمة الطعام
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[var(--color-primary)] transition-colors"
                >
                  عن نَفَس
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-[var(--color-primary)] transition-colors"
                >
                  الشروط والأحكام
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-[var(--color-primary)] transition-colors"
                >
                  سياسة الخصوصية
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-black mb-6 text-lg">تواصل معنا</h3>
            <ul className="space-y-4 text-sm font-bold">
              <li className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="text-[var(--color-primary)] shrink-0"
                />
                <span className="leading-relaxed">
                  المملكة العربية السعودية، الرياض، حي الملقا، طريق أنس بن مالك
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  size={20}
                  className="text-[var(--color-primary)] shrink-0"
                />
                <span>9665xxxxxxxx+</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-white font-black mb-6 text-lg">ساعات العمل</h3>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-sm text-white/70 leading-relaxed font-bold">
                يومياً من الساعة <span className="text-white">12:00 ظهراً</span>
                <br />
                وحتى الساعة{" "}
                <span className="text-white">01:00 بعد منتصف الليل</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="
            border-t border-white/10
            mt-12 pt-8
            flex flex-col md:flex-row justify-between items-center gap-4
            text-[10px] md:text-xs text-white/40 font-bold uppercase tracking-widest
          "
        >
          <p>
            © {new Date().getFullYear()} مطعم نَفَس - الرياض. جميع الحقوق
            محفوظة.
          </p>
          <div className="flex items-center gap-2 opacity-50">
            <ShieldCheck size={14} />
            <span>آمن وموثق 100%</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
