import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { selectAccessToken } from "../store/authSelector";

import { setUser } from "../store/authSlice";
import { getMeApi } from "../api";

export const useMe = () => {
  const dispatch = useAppDispatch();
  const accessToken = useAppSelector(selectAccessToken);

  const query = useQuery({
    queryKey: ["auth", "me"],
    queryFn: getMeApi,
    enabled: !!accessToken,
    staleTime: 0,
    refetchInterval: 60 * 1000,
    retry: false,
  });

  useEffect(() => {
    if (query.data) {
      dispatch(setUser(query.data.data.data));
    }
  }, [query.data, dispatch]);

  return query;
};
