import type { IconType } from "react-icons";
import { NavLink } from "react-router";

interface NavData {
  path?: string;
  Icon: IconType;
  title: string;
  children?: Array<NavData>;
}

interface SidebarItemProps {
  nav: NavData;
  onClick?: () => void;
}

export default function SidebarItem({ nav, onClick }: SidebarItemProps) {
  const style = {
    base: `w-full flex items-center gap-3 p-3 transition-all hover:text-primary-500 cursor-pointer justify-center lg:justify-start `,
    active: `text-primary-500 bg-background border-s-5 border-primary-500`,
    h2: `capitalize text-lg font-semibold hidden lg:block`,
    icon: `text-2xl text-primary-500`,
  };

  if (onClick || !nav.path) {
    return (
      <div className={style.base} onClick={onClick}>
        <nav.Icon className={style.icon} />
        <h2 className={style.h2}>{nav.title}</h2>
      </div>
    );
  } else
    return (
      <NavLink
        to={nav.path}
        title={nav.title}
        className={({ isActive }) =>
          `${style.base} ${isActive && style.active}`
        }
      >
        <nav.Icon className={style.icon} />
        <h2 className={style.h2}>{nav.title}</h2>
      </NavLink>
    );
}
