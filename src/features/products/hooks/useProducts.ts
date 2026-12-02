import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { getProductsApi } from "../api";
import { PAGE_SIZE } from "../../../utils/constants";
import { queryClient } from "../../../services/query/client";
import type { ProductFilters, ProductsListResponse } from "../types";

interface ProductsQueryData {
  response: ProductsListResponse;
  etag?: string;
}

const productsQueryOptions = (filters: ProductFilters) => {
  const queryKey = ["products", filters] as const;

  return {
    queryKey,
    queryFn: async (): Promise<ProductsQueryData> => {
      const cachedData = queryClient.getQueryData<ProductsQueryData>(queryKey);
      const response = await getProductsApi(filters, cachedData?.etag);

      if (response.status === 304) {
        if (!cachedData) {
          throw new Error("Received a 304 response without cached products.");
        }

        return cachedData;
      }

      return {
        response: response.data,
        etag: response.headers.etag,
      };
    },
    select: (queryData: ProductsQueryData) => queryData.response,
  };
};

export const useProducts = () => {
  const [searchParams] = useSearchParams();

  const filters: ProductFilters = {};

  const category = searchParams.get("category");
  const page = searchParams.get("page") ?? "1";

  if (category && category !== "all") filters.category = category;
  if (page) filters.page = page;
  filters.per_page = String(PAGE_SIZE);

  const query = useQuery(productsQueryOptions(filters));
  const totalItems = query.data?.pagination?.total_items ?? 0;
  const pageCount = Math.ceil(totalItems / PAGE_SIZE);

  if (Number(page) < pageCount)
    queryClient.prefetchQuery(
      productsQueryOptions({
        ...filters,
        page: String(Number(page) + 1),
      }),
    );

  if (Number(page) > 1)
    queryClient.prefetchQuery(
      productsQueryOptions({
        ...filters,
        page: String(Number(page) - 1),
      }),
    );

  return query;
};
