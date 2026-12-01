import { useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAppSelector } from "../store/hooks";
import { AdminAccessCheckUnexpectedSuccessError } from "../features/auth/api";
import {
  selectIsAuthenticated,
  selectIsInitialized,
} from "../features/auth/store/authSelector";
import { useCheckAdminAccess } from "../features/auth/hooks/useCheckAdminAccess";
import { clearAuthSession } from "../features/auth/utils/authSession";
import Loader from "../components/Loader";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const initialized = useAppSelector(selectIsInitialized);
  const adminCheck = useCheckAdminAccess();
  const handledNonAdmin = useRef(false);

  useEffect(() => {
    if (
      isAuthenticated &&
      adminCheck.isSuccess &&
      adminCheck.data === false &&
      !adminCheck.isFetching &&
      !handledNonAdmin.current
    ) {
      handledNonAdmin.current = true;
      clearAuthSession();
      toast.error("Administrator access is required.");
    }
  }, [
    adminCheck.data,
    adminCheck.isFetching,
    adminCheck.isSuccess,
    isAuthenticated,
  ]);

  if (!initialized) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (
    adminCheck.isPending ||
    adminCheck.isFetching ||
    adminCheck.data === false
  ) {
    return <Loader />;
  }

  if (adminCheck.isError) {
    const unexpectedSuccess =
      adminCheck.error instanceof AdminAccessCheckUnexpectedSuccessError;

    return (
      <div className="p-6 text-center" role="alert">
        <p className="mb-3 text-red-600">
          {unexpectedSuccess
            ? "The admin check unexpectedly succeeded. An empty product may have been created; verify the products list."
            : "Unable to verify administrator access. Sign out and try again later."}
        </p>
        <button
          type="button"
          className="text-primary-600 underline"
          onClick={clearAuthSession}
        >
          Return to login
        </button>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
