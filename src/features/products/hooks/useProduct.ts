import { useQuery } from "@tanstack/react-query";
import { getProductApi } from "../api";

export const useProduct = (productId: string) => {
  return useQuery({
    queryKey: ["product", productId],
    queryFn: () => getProductApi(productId),
  });
};
