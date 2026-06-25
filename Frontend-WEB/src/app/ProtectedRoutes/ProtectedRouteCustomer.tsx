import { Navigate, Outlet, useParams } from "react-router-dom";

import { useAuthCsm } from "../../contexts/CsmProvider";

export function ProtectedRouteCustomer() {
    const { isAuthenticatedCustomer, loading } = useAuthCsm();
    const { websiteId } = useParams();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!isAuthenticatedCustomer) {
        return <Navigate to={`/${websiteId}/login`} replace />;
    }

    return <Outlet />;
}