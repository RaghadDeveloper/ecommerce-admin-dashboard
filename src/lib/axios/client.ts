import axios from "axios";
import { env } from "../../config/env";
import { setupInterceptors } from "./interceptors";

const apiClient = axios.create({
  baseURL: env.API_URL,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

setupInterceptors(apiClient);

export default apiClient;
