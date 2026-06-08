export interface User {
  id: number;
  name: string;
  email: string;
  role: "ADMIN" | "STAFF";
  created_at: string;
}

export interface AuthResponse {
  id: number;
  name: string;
  email: string;
  role: "ADMIN" | "STAFF";
  token: string;
}

export interface Category {
  id: number;
  name: string;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  banner: string;
  disabled: boolean;
  category_id: number;
  created_at: string;
}

export interface Order {
  id: number;
  table: number;
  name?: string;
  status: boolean // false = produçao, true = finalizado
  draft: boolean; // true = rascunho, false = enviado para cozinha
  order_items?: OrderItem[];
  created_at: string;
}

export interface OrderItem {
  id: number;
  amount: number;
  product: { id: number, name: string, banner: string, price: number, description: string, };
}
