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


  const isAuthenticated = Boolean(token);
  const isAuthenticatedAdmin = Boolean(admintoken);
  const isAuthenticatedStroe = Boolean(storeID);

  const login = (newToken: string) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };
   const forgetlogin = (newToken: string) => {
    localStorage.setItem("forgettoken", newToken);
    setToken(newToken);
  };
  const forgetlogout = () => {
    localStorage.removeItem("forgettoken");
    
  };

  const adminlogin = (newToken: string) => {
    localStorage.setItem("admintoken", newToken);
    setadmintoken(newToken);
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

   const setShopInfobackup = (name: string, logo: string) => {
    localStorage.setItem("storeName", name);
    setstoreName(name);
    localStorage.setItem("logo", logo);
    setlogo(logo)

  }

  return (
    <AuthContext.Provider
      value={{
        token,
        admintoken,
        storeName,
        websiteId,
        storeID,
        logo,
        isAuthenticated,
        isAuthenticatedAdmin,
        isAuthenticatedStroe,
        login,
        adminlogin,
        forgetlogin,
        logout,
        forgetlogout,
        adminlogout,
        setStoreID,
        setShopInfo,
        setShopInfobackup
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