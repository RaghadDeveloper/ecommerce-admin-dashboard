import { useNavigate } from "react-router";
import type { AxiosError, AxiosResponse } from "axios";
import { useMutation } from "@tanstack/react-query";
import { logoutApi } from "../api";
import { clearAuthSession } from "../utils/authSession";

export const useLogout = () => {
  const navigate = useNavigate();

  return useMutation<AxiosResponse, AxiosError>({
    mutationFn: logoutApi,
    onSettled: () => {
      clearAuthSession();
      navigate("/login", { replace: true });
    },
  });
};
