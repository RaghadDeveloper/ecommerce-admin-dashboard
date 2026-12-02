export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface ProductFilters {
  category?: string;
  page?: string;
  per_page?: string;
}

export interface ProductsListResponse {
  data: Product[];
  meta?: {
    total?: number;
  };
  pagination?: {
    total_items?: number;
  };
}