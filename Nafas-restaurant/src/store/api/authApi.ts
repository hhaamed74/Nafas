import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../index";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/v1/auth",
    // إضافة الـ PrepareHeaders عشان يبعت التوكن تلقائياً في طلبات التحديث
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // 1. تسجيل الدخول
    login: builder.mutation({
      query: (credentials) => ({
        url: "/login",
        method: "POST",
        body: credentials,
      }),
    }),

    // 2. إنشاء حساب جديد
    register: builder.mutation({
      query: (userData) => ({
        url: "/register",
        method: "POST",
        body: userData,
      }),
    }),

    // 3. تحديث بيانات المستخدم (الجديدة للداشبورد)
    updateProfile: builder.mutation({
      query: (userData) => ({
        url: "/updateMe", // تأكد أن هذا هو المسار في الـ Backend لديك
        method: "PATCH",
        body: userData,
      }),
    }),
  }),
});

// تصدير الـ Hooks لاستخدامها في المكونات
export const {
  useLoginMutation,
  useRegisterMutation,
  useUpdateProfileMutation,
} = authApi;
