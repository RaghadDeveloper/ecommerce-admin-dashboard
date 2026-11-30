import { Outlet } from "react-router";
import { useInitializeAuth } from "../features/auth/hooks/useInitializeAuth";

const MainAppLayout = () => {
  useInitializeAuth();

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default MainAppLayout;
