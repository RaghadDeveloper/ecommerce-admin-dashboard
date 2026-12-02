import apiClient from "../../../lib/axios/client";
import { API } from "../constants/api";
import type { ProductFilters, ProductsListResponse } from "../types";

export const getProductsApi = (filters: ProductFilters = {}, etag?: string) =>
  apiClient.get<ProductsListResponse>(API.PRODUCTS.LIST, {
    params: filters,
    headers: etag ? { "If-None-Match": etag } : undefined,
    validateStatus: (status) =>
      (status >= 200 && status < 300) || status === 304,
  });

export const createProductApi = (data: FormData) =>
  apiClient.post(API.PRODUCTS.CREATE, data);

export const getProductApi = (id: string) =>
  apiClient.get(API.PRODUCTS.GET.replace(":id", id));

export const deleteProductApi = (id: string) =>
  apiClient.delete(API.PRODUCTS.DELETE.replace(":id", id));

export const retryProductStockInitializationApi = (productId: number) =>
  apiClient.post(
    API.PRODUCTS.STOCK_INITIALIZATION.replace(
      ":productId",
      String(productId),
    ),
  );
