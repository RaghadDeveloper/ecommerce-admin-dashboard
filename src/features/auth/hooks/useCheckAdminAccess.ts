import { useQuery } from "@tanstack/react-query";
import { checkAdminAccessApi } from "../api";
import { useAppSelector } from "../../../store/hooks";
import { selectAccessToken } from "../store/authSelector";

export const useCheckAdminAccess = () => {
  const accessToken = useAppSelector(selectAccessToken);

  return useQuery({
    queryKey: ["auth", "admin-access"],
    queryFn: checkAdminAccessApi,
    enabled: Boolean(accessToken),
    retry: false,
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: false,
  });
};
