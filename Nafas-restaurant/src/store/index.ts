import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { dishApi } from "./api/dishApi";
import { authApi } from "./api/authApi"; // استيراد الـ API الجديد
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";

export const store = configureStore({
  reducer: {
    // الأقسام الخاصة بالـ APIs (RTK Query)
    [dishApi.reducerPath]: dishApi.reducer,
    [authApi.reducerPath]: authApi.reducer,

    // الأقسام الخاصة بالـ Local State
    auth: authReducer,
    cart: cartReducer,
  },
  // إضافة الـ Middleware الخاص بالـ authApi عشان الـ Caching والـ Requests
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(dishApi.middleware, authApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
