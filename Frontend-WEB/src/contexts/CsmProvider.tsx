import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthContextCsm } from "./CsmContext";

export function AuthProviderCsm({ children }: { children: React.ReactNode }) {

  /// for customer

  const [csmtoken, csmsetToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const csmwebsiteId = params.websiteId;
  useEffect(() => {
    if (!csmwebsiteId) {
      setLoading(false);
      return;
    }
    csmsetToken(localStorage.getItem(`${csmwebsiteId}_token`));
    setLoading(false);
  }, [csmwebsiteId]);

  const isAuthenticatedCustomer = Boolean(csmtoken);
  

  const logincustomer = (newToken: string) => {
    localStorage.setItem(`${csmwebsiteId}_token`, newToken);
    csmsetToken(newToken);
  };

  const logoutCustomer = () => {
    localStorage.removeItem(`${csmwebsiteId}_token`);
    csmsetToken(null);

  };


  return (
    <AuthContextCsm.Provider
      value={{
        csmtoken,
        loading,
        isAuthenticatedCustomer,
        logincustomer,
        logoutCustomer
      }}
    >
      {children}
    </AuthContextCsm.Provider>
  );
}

export function useAuthCsm() {
  const context = useContext(AuthContextCsm);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}