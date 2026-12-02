import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { queryClient } from "../../../services/query/client";
import { retryProductStockInitializationApi } from "../api";

export const useRetryProductStockInitialization = () =>
  useMutation({
    mutationFn: retryProductStockInitializationApi,
    onSuccess: (_, productId) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({
        queryKey: ["product", String(productId)],
      });
      toast.success("Product stock initialized successfully.");
    },
  });
