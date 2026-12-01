import apiClient from "../../../lib/axios/client";
import { API } from "../constants/api";

export const getOrdersApi = (filters = {}) =>
  apiClient.get(API.ORDERS.LIST, { params: filters });

export const getOrderApi = (id: string) =>
  apiClient.get(API.ORDERS.GET.replace(":id", id));

export const updateOrderStatusApi = (id: string, status: string) =>
  apiClient.patch(API.ORDERS.UPDATE_STATUS.replace(":id", id), { status });
