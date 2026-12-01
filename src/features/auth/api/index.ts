import axios from "axios";
import apiClient from "../../../lib/axios/client";
import { API } from "../constants/api";
import { API as productsApi } from "../../products/constants/api";
import type { LoginPayload, LoginResponse } from "../types";

export class AdminAccessCheckUnexpectedSuccessError extends Error {
  constructor() {
    super("The admin access check unexpectedly created a product.");
    this.name = "AdminAccessCheckUnexpectedSuccessError";
  }
}

export const loginApi = (data: LoginPayload) =>
  apiClient.post<LoginResponse>(API.AUTH.LOGIN, data);

export const logoutApi = () => apiClient.post(API.AUTH.LOGOUT);

export const getMeApi = () => apiClient.get(API.AUTH.ME);

export const checkAdminAccessApi = async (): Promise<boolean> => {
  try {
    await apiClient.post(productsApi.PRODUCTS.CREATE, new FormData());
  } catch (error) {
    if (!axios.isAxiosError(error)) {
      throw error;
    }

    if (error.response?.status === 422) {
      return true;
    }

    if (error.response?.status === 403) {
      return false;
    }

    throw error;
  }

  throw new AdminAccessCheckUnexpectedSuccessError();
};
