import axios from "axios";
import type { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { getAccessToken } from "./auth";
import { clearAuthSession } from "../../features/auth/utils/authSession";

export const setupInterceptors = (client: AxiosInstance) => {
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = getAccessToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },

    (error) => Promise.reject(error),
  );

  client.interceptors.response.use(
    (response) => response,

    (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        clearAuthSession();
      }

      return Promise.reject(error);
    },
  );
};
