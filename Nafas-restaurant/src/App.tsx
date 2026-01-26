import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeProvider";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import DishDetails from "./pages/DishDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
// استيراد الصفحات الجديدة
import About from "./pages/About";
import TermsAndPolicy from "./pages/TermsAndPolicy";
import MyOrders from "./pages/MyOrders";
// استيراد صفحة النجاح
import Success from "./pages/Success";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: {
              fontFamily: "Cairo, sans-serif",
              fontWeight: "bold",
            },
          }}
        />

        <div className="flex flex-col min-h-screen bg-[var(--color-bg)] transition-colors duration-300">
          <Navbar />

          <main className="flex-grow pt-16 md:pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/orders" element={<MyOrders />} />
              <Route path="/dish/:id" element={<DishDetails />} />
              <Route path="/cart" element={<Cart />} />

              {/* مسار نجاح الدفع (Stripe Success) */}
              <Route path="/success" element={<Success />} />

              {/* مسارات الـ Auth */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />

              {/* مسارات الصفحات التعريفية الجديدة */}
              <Route path="/about" element={<About />} />
              <Route path="/terms" element={<TermsAndPolicy />} />

              {/* مسار احتياطي */}
              <Route
                path="*"
                element={
                  <div className="text-center py-20 font-black text-2xl text-[var(--color-primary)]">
                    404 - الصفحة تاهت مننا في شوارع الرياض
                  </div>
                }
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;
