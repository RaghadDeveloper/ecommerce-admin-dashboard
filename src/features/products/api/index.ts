import apiClient from "../../../lib/axios/client";
import { API } from "../constants/api";

export const getProductsApi = (filters = {}) =>
  apiClient.get(API.PRODUCTS.LIST, { params: filters });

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
