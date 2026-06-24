import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { useParams } from "react-router-dom";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("token");
  });
  const [admintoken, setadmintoken] = useState<string | null>(() => {
    return localStorage.getItem("admintoken");
  });

  const [storeID, setStoreIDState] = useState<string | null>(() => {
    return localStorage.getItem("storeID");
  });

  const [storeName, setstoreName] = useState<string | null>(() => {
    return localStorage.getItem("storeName");
  })

  const [websiteId, setwebsiteId] = useState<string | null>(() => {
    return localStorage.getItem("websiteId");
  })

  const [logo, setlogo] = useState<string | null>(() => {
    return localStorage.getItem("logo");
  })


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
  const isAuthenticated = Boolean(token);
  const isAuthenticatedAdmin = Boolean(admintoken);
  const isAuthenticatedStroe = Boolean(storeID);

  const login = (newToken: string) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const adminlogin = (newToken: string) => {
    localStorage.setItem("admintoken", newToken);
    setadmintoken(newToken);
  };

  const logincustomer = (newToken: string) => {
    localStorage.setItem(`${csmwebsiteId}_token`, newToken);
    csmsetToken(newToken);
  };

  const logoutCustomer = () => {
    localStorage.removeItem(`${csmwebsiteId}_token`);
    csmsetToken(null);

  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("storeID");
    setToken(null);
    setStoreIDState(null);
  };

  const adminlogout = () => {
    localStorage.removeItem("admintoken");
    setadmintoken(null);
  };

  const setStoreID = (id: string) => {
    localStorage.setItem("storeID", id);
    setStoreIDState(id);
  };
  const setShopInfo = (name: string, id: string, logo: string) => {
    localStorage.setItem("storeName", name);
    setstoreName(name);
    localStorage.setItem("websiteId", id);
    setwebsiteId(id);
    localStorage.setItem("logo", logo);
    setlogo(logo)

  }

  return (
    <AuthContext.Provider
      value={{
        token,
        admintoken,
        csmtoken,
        loading,
        storeName,
        websiteId,
        storeID,
        logo,
        isAuthenticated,
        isAuthenticatedAdmin,
        isAuthenticatedStroe,
        isAuthenticatedCustomer,
        login,
        adminlogin,
        logout,
        adminlogout,
        setStoreID,
        setShopInfo,
        logincustomer,
        logoutCustomer
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}