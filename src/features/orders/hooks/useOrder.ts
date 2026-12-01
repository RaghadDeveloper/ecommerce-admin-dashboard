import { useQuery } from "@tanstack/react-query";
import { getOrderApi } from "../api";

export const useOrder = (orderId: string) => {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      const response = await getOrderApi(orderId);
      return response.data.data;
    },
  });
};
