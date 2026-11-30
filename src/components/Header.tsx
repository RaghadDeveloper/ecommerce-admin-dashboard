import { HiOutlineLogout } from "react-icons/hi";
import Icon from "./Icon";
import { useLogout } from "../features/auth/hooks/useLogout";
import { selectUser } from "../features/auth/store/authSelector";
import { useAppSelector } from "../store/hooks";

export default function Header() {
  const { mutate: logout } = useLogout();
  const user = useAppSelector(selectUser);

  return (
    <header className="bg-surface flex min-w-0 justify-end items-center border-b border-border px-3 py-2.5 gap-4 shadow-md">
      <div className="min-w-0 text-right">
        <p className="truncate font-medium">{user?.name}</p>
        <p className="truncate text-xs text-secondary-text">{user?.email}</p>
      </div>
      <span
        aria-hidden="true"
        className="rounded-full bg-primary-100 p-3 font-semibold w-10 h-10 flex items-center justify-center"
      >
        {user?.name?.slice(0, 1).toUpperCase()}
      </span>
      <Icon Icon={HiOutlineLogout} onClick={logout} />
    </header>
  );
}
