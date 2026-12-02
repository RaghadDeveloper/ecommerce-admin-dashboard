import axios from "axios";

interface StockInitializationFailureResponse {
  data?: {
    product_id?: unknown;
  };
  message?: unknown;
  errorCode?: unknown;
}

export const getStockInitializationFailure = (error: unknown) => {
  if (
    !axios.isAxiosError<StockInitializationFailureResponse>(error) ||
    error.response?.status !== 503 ||
    error.response.data?.errorCode !== "STOCK_INITIALIZATION_FAILED"
  ) {
    return null;
  }

  const productId = error.response.data?.data?.product_id;

  if (
    typeof productId !== "number" ||
    !Number.isSafeInteger(productId) ||
    productId <= 0
  ) {
    return null;
  }

  return {
    productId,
    message:
      typeof error.response.data.message === "string"
        ? error.response.data.message
        : "Product stock initialization failed. Retry to initialize stock.",
  };
};

export const getServerErrorMessage = (error: unknown) => {
  if (!axios.isAxiosError<{ message?: unknown }>(error)) {
    return undefined;
  }

  const message = error.response?.data?.message;

  return typeof message === "string" ? message : undefined;
};
