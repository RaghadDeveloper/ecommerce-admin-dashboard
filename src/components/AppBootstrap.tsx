import { RouterProvider } from "react-router";
import { useInitializeAuth } from "../features/auth/hooks/useInitializeAuth";
import { routes } from "../routes/AppRoutes";

const AppBootstrap = () => {
  useInitializeAuth();

  return <RouterProvider router={routes} />;
};

export default AppBootstrap;