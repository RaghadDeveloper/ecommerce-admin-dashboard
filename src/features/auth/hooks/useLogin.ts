import { useMutation } from "@tanstack/react-query";
import { loginApi } from "../api";
import type { AxiosError, AxiosResponse } from "axios";
import type { ServerValidationErrors } from "../../../types";
import type { LoginPayload, LoginResponse } from "../types";
import { authStorage } from "../../../storage/authStorage";
import { useAppDispatch } from "../../../store/hooks";
import { setAccessToken } from "../store/authSlice";

export const useLogin = () => {
  const dispatch = useAppDispatch();

  return useMutation<
    AxiosResponse<LoginResponse>,
    AxiosError<ServerValidationErrors<LoginPayload>>,
    LoginPayload
  >({
    mutationFn: loginApi,
    onSuccess: (response) => {
      const accessToken = response.data.data.access_token;
      authStorage.save(accessToken);
      dispatch(setAccessToken(accessToken));
    },
  });
};
