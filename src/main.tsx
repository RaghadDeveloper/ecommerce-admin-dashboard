import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { queryClient } from "./services/query/client";
import { Provider } from "react-redux";
import { store } from "./store";
import AppBootstrap from "./components/AppBootstrap";
import "./style/globals.css";
import OrdersRealtime from "./components/OrdersRealtime";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <AppBootstrap />
        <OrdersRealtime />

        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            success: {
              duration: 3000,
            },
            error: {
              duration: 5000,
            },
            style: {
              fontSize: "16px",
              maxWidth: "500px",
              padding: "16px",
              backgroundColor: "bg-secondary",
              color: "text-secondary",
            },
          }}
        />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
