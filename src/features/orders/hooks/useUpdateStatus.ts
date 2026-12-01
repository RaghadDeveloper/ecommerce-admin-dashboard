import { useMutation } from "@tanstack/react-query";
import { updateOrderStatusApi } from "../api";
import { queryClient } from "../../../services/query/client";
import type { OrderStatus } from "../types";

type UpdateStatusVariables = {
  id: string;
  status: OrderStatus;
};

export const useUpdateStatus = () => {
  return useMutation({
    mutationFn: ({ id, status }: UpdateStatusVariables) =>
      updateOrderStatusApi(id, status),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({
        queryKey: ["order", variables.id],
      });
    },

    onError: () => {
      console.error("Failed to update order status");
    },
  });
};
