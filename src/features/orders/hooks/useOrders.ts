import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { PAGE_SIZE } from "../../../utils/constants";
import { queryClient } from "../../../services/query/client";
import { getOrdersApi } from "../api";

export const useOrders = () => {
  const [searchParams] = useSearchParams();

  const page = searchParams.get("page") ?? "1";

  const filters = {
    page,
    perPage: String(PAGE_SIZE),
  };

  const { data, isPending } = useQuery({
    queryKey: ["orders", filters],
    queryFn: async () => {
      const response = await getOrdersApi(filters);
      return response.data;
    },
  });
  const pageCount = Math.ceil(data?.pagination?.total_items / PAGE_SIZE);

  if (Number(page) < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["orders", { ...filters, page: String(Number(page) + 1) }],
      queryFn: async () => {
        const response = await getOrdersApi({
          ...filters,
          page: String(Number(page) + 1),
        });
        return response.data;
      },
    });

  if (Number(page) > 1)
    queryClient.prefetchQuery({
      queryKey: ["orders", { ...filters, page: String(Number(page) - 1) }],
      queryFn: async () => {
        const response = await getOrdersApi({
          ...filters,
          page: String(Number(page) - 1),
        });
        return response.data;
      },
    });

  return { data, isPending };
};
