import SidebarItem from "./SidebarItem";
import { FaBasketShopping } from "react-icons/fa6";
import Divider from "./Divider";
import { sidebarItems } from "../data/sidbar-items";
import { useLogout } from "../features/auth/hooks/useLogout";

export default function Sidebar() {
  const { mutate: logout } = useLogout();

  return (
    <aside
      aria-label="Main navigation"
      className="row-span-full bg-surface shadow-md overflow-y-auto border-e border-border w-16 lg:w-auto"
    >
      <div className="p-3 lg:p-6 my-6">
        <FaBasketShopping
          aria-hidden="true"
          className="text-3xl lg:text-5xl text-primary-500 mx-auto"
        />
        <h2 className="text-xl font-semibold text-center hidden lg:block mt-4">
          Ecommerce Dashboard
        </h2>
      </div>
      <nav>
        {sidebarItems.map((item, index) => {
          const isLogoutItem = item.title === "logout";

          return index % 2 !== 0 && index !== sidebarItems.length - 1 ? (
            <div
              className="flex flex-col items-center gap-2 w-full"
              key={item.title}
            >
              <SidebarItem nav={item} />
              <Divider />
            </div>
          ) : (
            <SidebarItem
              key={item.title}
              nav={item}
              onClick={isLogoutItem ? logout : undefined}
            />
          );
        })}
      </nav>
    </aside>
  );
}
