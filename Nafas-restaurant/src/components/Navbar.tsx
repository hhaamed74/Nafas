import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  UtensilsCrossed,
  Menu,
  LogOut,
  LogIn,
  UserPlus,
  Moon,
  Sun,
  X,
  type LucideIcon,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";
import { selectCartItemsCount } from "../store/slices/cartSlice";
import type { RootState } from "../store";
import { useTheme } from "../context/ThemeProvider";
import { toast } from "react-hot-toast";

interface NavIconProps {
  icon: LucideIcon;
  label: string;
  to: string;
  onClick?: () => void;
}

const NavIcon: React.FC<NavIconProps> = ({
  icon: Icon,
  label,
  to,
  onClick,
}) => (
  <div className="group relative flex flex-col items-center">
    <Link
      to={to}
      onClick={onClick}
      className="p-2 rounded-full transition
        text-[var(--color-text)]
        hover:bg-black/5 dark:hover:bg-white/10"
    >
      <Icon size={24} />
    </Link>
    <span
      className="absolute top-full mt-2 scale-0 group-hover:scale-100 transition-all duration-200
      bg-slate-800 dark:bg-white text-white dark:text-slate-900 text-[10px] font-bold
      py-1.5 px-3 rounded-lg whitespace-nowrap z-[100] shadow-xl pointer-events-none"
    >
      {label}
    </span>
  </div>
);

const Navbar: React.FC = () => {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth,
  );
  const cartCount = useSelector((state: RootState) =>
    selectCartItemsCount(state),
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  // State للقائمة في الموبايل
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    setIsMenuOpen(false);
    toast.success("تم تسجيل الخروج، نشوفك قريب يا بطل!");
    navigate("/login");
  };

  const navLinks = [
    { to: "/menu", label: "المنيو" },
    { to: "/orders", label: "طلباتي" },
  ];

  return (
    <nav
      className="sticky top-0 z-[60] shadow-sm transition-colors
      bg-[var(--color-bg)]
      border-b border-[var(--color-border)]"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-2 group">
          <UtensilsCrossed
            size={28}
            className="text-[var(--color-primary)]
            group-hover:rotate-12 transition-transform"
          />
          <span className="text-2xl font-black tracking-tighter text-[var(--color-text)]">
            نَفَس
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-black transition-all hover:text-[var(--color-primary)] ${
                  isActive
                    ? "text-[var(--color-primary)] border-b-2 border-[var(--color-primary)] pb-1"
                    : "opacity-60 text-[var(--color-text)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Actions Area */}
        <div className="flex items-center gap-3">
          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            {theme === "dark" ? (
              <Sun size={22} className="text-yellow-400" />
            ) : (
              <Moon size={22} className="text-slate-600" />
            )}
          </button>

          {/* Cart Icon */}
          <div className="relative">
            <NavIcon icon={ShoppingCart} label="السلة" to="/cart" />
            {cartCount > 0 && (
              <span
                className="absolute -top-1 -right-1
                bg-[var(--color-primary)] text-white
                text-[10px] w-5 h-5 rounded-full
                flex items-center justify-center font-black
                shadow-lg border-2 border-[var(--color-bg)]"
              >
                {cartCount}
              </span>
            )}
          </div>

          <div className="h-6 w-px bg-[var(--color-border)] mx-1 hidden sm:block" />

          {/* User Auth Section (Desktop) */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <span className="hidden lg:inline text-xs font-black opacity-80 text-[var(--color-text)] bg-gray-100 dark:bg-white/5 px-3 py-1.5 rounded-xl border border-black/5 dark:border-white/5">
                  يا هلا، {user?.name?.split(" ")[0]} 👋
                </span>
                <NavIcon icon={User} label="لوحة التحكم" to="/dashboard" />
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full text-red-500 hover:bg-red-500/10 transition group relative"
                >
                  <LogOut size={22} />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <NavIcon icon={LogIn} label="تسجيل دخول" to="/login" />
                <Link
                  to="/register"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-2xl
                  bg-[var(--color-text)] text-[var(--color-bg)] text-sm font-black
                  hover:scale-105 active:scale-95 transition-all shadow-md"
                >
                  <UserPlus size={18} />
                  <span>اشترك</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden p-2 rounded-xl bg-black/5 dark:bg-white/5 text-[var(--color-text)]"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Sidebar Content */}
          <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-[var(--color-bg)] shadow-2xl flex flex-col p-6 animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center mb-10">
              <span className="text-2xl font-black text-[var(--color-primary)]">
                القائمة
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-full bg-black/5 dark:bg-white/5 text-[var(--color-text)]"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 p-4 rounded-2xl text-lg font-black transition-all ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/20"
                        : "text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/5"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <hr className="my-2 border-[var(--color-border)]" />

              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-4 p-4 rounded-2xl text-lg font-black text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/5"
                  >
                    <User size={24} />
                    <span>لوحة التحكم</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-4 p-4 rounded-2xl text-lg font-black text-red-500 hover:bg-red-500/5"
                  >
                    <LogOut size={24} />
                    <span>تسجيل الخروج</span>
                  </button>
                </>
              ) : (
                <div className="space-y-3 pt-4">
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full p-4 rounded-2xl font-black border-2 border-[var(--color-border)] text-[var(--color-text)]"
                  >
                    <LogIn size={20} />
                    <span>تسجيل الدخول</span>
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full p-4 rounded-2xl font-black bg-[var(--color-primary)] text-white"
                  >
                    <UserPlus size={20} />
                    <span>انضم إلينا</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
