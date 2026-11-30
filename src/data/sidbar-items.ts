import { TbDashboard } from "react-icons/tb";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { MdNotificationsActive, MdOutlineShoppingCart } from "react-icons/md";
import { GoReport } from "react-icons/go";
import { HiOutlineLogout } from "react-icons/hi";

export const sidebarItems = [
  { Icon: TbDashboard, title: "dashboard", path: "/dashboard" },
  { Icon: HiOutlineShoppingBag, title: "products", path: "/products" },
  { Icon: MdOutlineShoppingCart, title: "orders", path: "/orders" },
  { Icon: MdNotificationsActive, title: "notifications" },
  { Icon: GoReport, title: "complaints" },
  { Icon: HiOutlineLogout, title: "logout" },
];
