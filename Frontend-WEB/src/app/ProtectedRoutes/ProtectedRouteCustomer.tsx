import { Navigate, Outlet, useParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthProvider";

export function ProtectedRouteCustomer() {
    const { isAuthenticatedCustomer, loading } = useAuth();
    const { websiteId } = useParams();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!isAuthenticatedCustomer) {
        return <Navigate to={`/${websiteId}/login`} replace />;
    }

    return <Outlet />;
}