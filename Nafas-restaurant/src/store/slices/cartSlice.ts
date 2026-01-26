import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Dish } from "../../types";

interface CartItem extends Dish {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalPrice: number;
}

// دالة مساعدة لحساب الإجمالي لمنع التكرار
const calculateTotal = (items: CartItem[]) =>
  items.reduce((acc, item) => acc + item.price * item.quantity, 0);

// --- محرك الاسترجاع (Hydration) ---
const savedCart = localStorage.getItem("nafas_cart");
const initialState: CartState = savedCart
  ? JSON.parse(savedCart)
  : { items: [], totalPrice: 0 };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ dish: Dish; quantity: number }>,
    ) => {
      const existingItem = state.items.find(
        (item) => item._id === action.payload.dish._id,
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push({
          ...action.payload.dish,
          quantity: action.payload.quantity,
        });
      }

      state.totalPrice = calculateTotal(state.items);
      // حفظ التعديل في ذاكرة المتصفح
      localStorage.setItem("nafas_cart", JSON.stringify(state));
    },

    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item._id !== action.payload);
      state.totalPrice = calculateTotal(state.items);
      // تحديث الذاكرة بعد المسح
      localStorage.setItem("nafas_cart", JSON.stringify(state));
    },

    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      // تنظيف ذاكرة المتصفح
      localStorage.removeItem("nafas_cart");
    },
  },
});

// Selectors
export const selectCartItems = (state: { cart: CartState }): CartItem[] =>
  state.cart.items;
export const selectCartTotal = (state: { cart: CartState }): number =>
  state.cart.totalPrice;

export const selectCartItemsCount = (state: { cart: CartState }): number =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
