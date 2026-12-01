import type { Product } from "../../products/types";

export interface Order {
  id: string;
  user_id: string;
  items: OrderItem[];
  total_amount: number;
  status: string;
  created_at?: string;
}

export interface OrderItem extends Product {
  product_id: string;
  quantity: number;
  unit_price: number;
}

export type OrderStatus = "pending" | "confirmed" | "cancelled";
