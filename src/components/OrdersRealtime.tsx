import { useEffect } from "react";
import Echo from "laravel-echo";
import Pusher from "pusher-js";

import { queryClient } from "../services/query/client";
import { selectAccessToken } from "../features/auth/store/authSelector";
import { useAppSelector } from "../store/hooks";
import { env } from "../config/env";

export default function OrdersRealtime() {
  const accessToken = useAppSelector(selectAccessToken);

  useEffect(() => {
    const key = env.REVERB_APP_KEY;
    const host = env.REVERB_HOST;
    const port = env.REVERB_PORT;
    const scheme = env.REVERB_SCHEME;
    const authEndpoint = env.BROADCAST_AUTH_URL;

    if (!key || !host || !port || !scheme || !authEndpoint) {
      console.error("Reverb configuration is incomplete.");
      return;
    }

    if (!accessToken) {
      return;
    }

    (window as unknown as { Pusher: typeof Pusher }).Pusher = Pusher;

    const echo = new Echo({
      broadcaster: "reverb",
      key,
      wsHost: host,
      wsPort: port,
      wssPort: port,
      forceTLS: scheme === "https",
      enabledTransports: ["ws", "wss"],

      authEndpoint,

      auth: {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      },
    });

    const channel = echo.private("admin.orders");

    channel.listen(".OrderCreated", () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    });

    channel.listen(".OrderStatusUpdated", () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });

      queryClient.invalidateQueries({
        queryKey: ["order"],
      });
    });

    return () => {
      echo.leave("admin.orders");
      echo.disconnect();
    };
  }, [accessToken]);

  return null;
}
