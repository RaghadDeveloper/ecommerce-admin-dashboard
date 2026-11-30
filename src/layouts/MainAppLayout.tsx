import { Outlet } from "react-router";
import { useInitializeAuth } from "../features/auth/hooks/useInitializeAuth";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { useMe } from "../features/auth/hooks/useMe";

const MainAppLayout = () => {
  useInitializeAuth();
  useMe();

  return (
    <section className="grid grid-cols-[4rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] grid-rows-[auto_1fr] h-dvh">
      <Header />
      <Sidebar />
      <main className="bg-background p-5 overflow-auto">
        <Outlet />
      </main>
    </section>
  );
};

export default MainAppLayout;
