export interface Review {
  _id: string;
  review: string;
  rating: number;
  user: {
    _id: string;
    name: string;
  };
  createdAt: string;
}

export interface Dish {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "طواجن" | "مشويات" | "مقبلات" | "حلويات" | "مشروبات";
  rating: number;
  isAvailable: boolean;
  prepTime?: number;
  calories?: number;
  reviews?: Review[]; // ده الحقل اللي هيشيل التعليقات اللي باعتها في بوست مان
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

export interface AuthResponse {
  status: string;
  token: string;
  data: { user: User };
}
