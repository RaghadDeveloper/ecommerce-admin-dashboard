import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../../services/query/client";
import { createProductApi } from "../api";
import toast from "react-hot-toast";
import { getStockInitializationFailure } from "../stockInitialization";

export const useCreateProduct = () => {
  return useMutation({
    mutationFn: createProductApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product created successfully");
    },
    onError: (error) => {
      const stockInitializationFailure =
        getStockInitializationFailure(error);

      if (stockInitializationFailure) {
        queryClient.invalidateQueries({ queryKey: ["products"] });
        return;
      }

      toast.error("Failed to create product");
    },
  });
};
