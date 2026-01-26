import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Dish } from "../../types";

export const dishApi = createApi({
  reducerPath: "dishApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/v1",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  // أضفنا Orders و AdminOrders لتنظيم الكاش وتحديث البيانات تلقائياً
  tagTypes: ["Dish", "Stats", "Orders", "AdminOrders"],
  endpoints: (builder) => ({
    // 1. جلب كل الأطباق
    getDishes: builder.query<
      { status: string; data: { dishes: Dish[] } },
      void
    >({
      query: () => "/dishes",
      providesTags: ["Dish"],
    }),

    // 2. جلب طبق واحد بالتفصيل
    getDish: builder.query<{ status: string; data: { dish: Dish } }, string>({
      query: (id) => `/dishes/${id}`,
      providesTags: (result, error, id) => [{ type: "Dish", id }],
    }),

    // 3. جلب إحصائيات المستخدم (للداشبورد)
    getUserStats: builder.query<
      {
        status: string;
        data: {
          totalOrders: number;
          activeOrders: number;
          totalSpent: number;
          addressCount: number;
        };
      },
      void
    >({
      query: () => "/orders/user-stats",
      providesTags: ["Stats"],
    }),

    // 4. جلب طلبات المستخدم الحالي (لصفحة طلباتي)
    getMyOrders: builder.query<
      { status: string; data: { orders: any[] } },
      void
    >({
      query: () => "/orders/my-orders",
      providesTags: ["Orders"],
    }),

    // 5. إنشاء طلب جديد (الدفع عند الاستلام أو التوثيق بعد سترايب)
    createOrder: builder.mutation<any, any>({
      query: (body) => ({
        url: "/orders",
        method: "POST",
        body,
      }),
      // تحديث قائمة الطلبات والإحصائيات فوراً
      invalidatesTags: ["Orders", "Stats", "AdminOrders"],
    }),

    // 6. إنشاء جلسة دفع إلكتروني (Stripe Checkout)
    createCheckoutSession: builder.mutation<
      { url: string },
      { cartItems: any[] }
    >({
      query: (body) => ({
        url: "/orders/create-checkout-session",
        method: "POST",
        body,
      }),
    }),

    // 7. جلب كل طلبات النظام (للأدمن فقط)
    getAllOrders: builder.query<
      { status: string; data: { orders: any[] } },
      void
    >({
      query: () => "/orders", // تأكد أن هذا الراوت موجود في الباك إند للأدمن
      providesTags: ["AdminOrders"],
    }),

    // 8. تحديث حالة الطلب (للأدمن)
    updateOrderStatus: builder.mutation<any, { id: string; status: string }>({
      query: ({ id, status }) => ({
        url: `/orders/${id}/status`, // المسار الذي سننشئه في الباك إند
        method: "PATCH",
        body: { orderStatus: status },
      }),
      // عند نجاح التحديث، يتم تحديث قائمة الأدمن وقائمة المستخدم والإحصائيات
      invalidatesTags: ["AdminOrders", "Orders", "Stats"],
    }),

    // 9. إضافة طبق جديد (للأدمن)
    addDish: builder.mutation<Dish, Partial<Dish>>({
      query: (body) => ({
        url: "/dishes",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Dish"],
    }),
  }),
});

// تصدير جميع الهوكس المنشأة تلقائياً
export const {
  useGetDishesQuery,
  useGetDishQuery,
  useGetUserStatsQuery,
  useGetMyOrdersQuery,
  useCreateOrderMutation,
  useCreateCheckoutSessionMutation,
  useGetAllOrdersQuery, // هوك جلب كل الطلبات
  useUpdateOrderStatusMutation, // هوك تحديث الحالة
  useAddDishMutation,
} = dishApi;
