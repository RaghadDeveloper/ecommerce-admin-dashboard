import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../../services/query/client";
import { createProductApi } from "../api";
import toast from "react-hot-toast";

export const useCreateProduct = () => {
  return useMutation({
    mutationFn: createProductApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product created successfully");
    },
    onError: () => {
      toast.error("Failed to create product");
    },
  });
};
