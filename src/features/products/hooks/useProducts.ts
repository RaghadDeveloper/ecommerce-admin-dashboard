import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { getProductsApi } from "../api";
import { PAGE_SIZE } from "../../../utils/constants";
import { queryClient } from "../../../services/query/client";
import type { ProductFilters } from "../types";

export const useProducts = () => {
  const [searchParams] = useSearchParams();

  const filters: ProductFilters = {};

  const category = searchParams.get("category");
  const page = searchParams.get("page") ?? "1";

  if (category && category !== "all") filters.category = category;
  if (page) filters.page = page;
  filters.per_page = String(PAGE_SIZE);

  const { data, isPending } = useQuery({
    queryKey: ["products", filters],
    queryFn: async () => {
      const response = await getProductsApi(filters);
      return response.data;
    },
  });
  const pageCount = Math.ceil(data?.pagination?.total_items / PAGE_SIZE);

  if (Number(page) < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["products", { ...filters, page: String(Number(page) + 1) }],
      queryFn: async () => {
        const response = await getProductsApi({
          ...filters,
          page: String(Number(page) + 1),
        });
        return response.data;
      },
    });

  if (Number(page) > 1)
    queryClient.prefetchQuery({
      queryKey: ["products", { ...filters, page: String(Number(page) - 1) }],
      queryFn: async () => {
        const response = await getProductsApi({
          ...filters,
          page: String(Number(page) - 1),
        });
        return response.data;
      },
    });

  return { data, isPending };
};
