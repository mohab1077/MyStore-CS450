import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthProvider";

export function ProtectedRouteadmin() {
  const { isAuthenticatedAdmin } = useAuth();

  if (!isAuthenticatedAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}