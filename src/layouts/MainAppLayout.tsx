import { Outlet } from "react-router";
import { useInitializeAuth } from "../features/auth/hooks/useInitializeAuth";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useMe } from "../features/auth/hooks/useMe";

const MainAppLayout = () => {
  useInitializeAuth();
  useMe();

  return (
    <section className="grid h-dvh grid-cols-[4rem_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] overflow-hidden lg:grid-cols-[20rem_minmax(0,1fr)]">
      <Header />
      <Sidebar />
      <main className="col-start-2 row-start-2 min-h-0 min-w-0 overflow-auto bg-background p-5">
        <Outlet />
      </main>
    </section>
  );
};

export default MainAppLayout;
