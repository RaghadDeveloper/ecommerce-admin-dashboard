import { useMutation } from "@tanstack/react-query";
import { deleteProductApi } from "../api";
import { queryClient } from "../../../services/query/client";
import toast from "react-hot-toast";

export const useDeleteProduct = () => {
  return useMutation({
    mutationFn: deleteProductApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
        toast.success("Product deleted successfully.");
    },
    onError: () => {
      toast.error("Unable to delete product. Please try again.");
    },
  });
};
