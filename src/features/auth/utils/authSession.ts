import { authStorage } from "../../../storage/authStorage";
import { store } from "../../../store";
import { logout } from "../store/authSlice";

export const clearAuthSession = () => {
  authStorage.remove();
  store.dispatch(logout());
};
