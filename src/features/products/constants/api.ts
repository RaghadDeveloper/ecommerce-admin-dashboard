export const API = {
  PRODUCTS: {
    LIST: "/products",
    CREATE: "/products",
    GET: "/products/:id",
    DELETE: "/products/:id",
    STOCK_INITIALIZATION: "/products/:productId/stock-initialization",
  },
} as const;
