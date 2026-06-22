import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function AuthProvider({ children }: { children: React.ReactNode }) {
 const [token, setToken] = useState<string | null>(null);
  const [admintoken, setadmintoken] = useState<string | null>(null);
  const [storeID, setStoreIDState] = useState<string | null>(null);
  const [storeName, setstoreName] = useState<string | null>(null);
  const [websiteId, setwebsiteId] = useState<string | null>(null);
  const [logo, setlogo] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const token = await AsyncStorage.getItem("token");
      const admintoken = await AsyncStorage.getItem("admintoken");
      const storeID = await AsyncStorage.getItem("storeID");
      const storeName = await AsyncStorage.getItem("storeName");
      const websiteId = await AsyncStorage.getItem("websiteId");
      const logo = await AsyncStorage.getItem("logo");

      setToken(token);
      setadmintoken(admintoken);
      setStoreIDState(storeID);
      setstoreName(storeName);
      setwebsiteId(websiteId);
      setlogo(logo);
      setLoading(false);
    };

    loadData();
  }, []);

  const isAuthenticated = Boolean(token);
  const isAuthenticatedAdmin = Boolean(admintoken);
  const isAuthenticatedStroe = Boolean(storeID);

  const login = (newToken: string) => {
    AsyncStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const adminlogin = (newToken: string) => {
    AsyncStorage.setItem("admintoken", newToken);
    setadmintoken(newToken);
  };

  const logout = () => {
    AsyncStorage.removeItem("token");
    AsyncStorage.removeItem("storeID");
    setToken(null);
    setStoreIDState(null);
  };

  const adminlogout = () => {
    AsyncStorage.removeItem("admintoken");
    setadmintoken(null);
  };

  const setStoreID = (id: string) => {
    AsyncStorage.setItem("storeID", id);
    setStoreIDState(id);
  };
  const setShopInfo = (name: string, id: string, logo: string) => {
    AsyncStorage.setItem("storeName", name);
    setstoreName(name);
    AsyncStorage.setItem("websiteId", id);
    setwebsiteId(id);
    AsyncStorage.setItem("logo", logo);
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
        loading,
        isAuthenticated,
        isAuthenticatedAdmin,
        isAuthenticatedStroe,
        login,
        adminlogin,
        logout,
        adminlogout,
        setStoreID,
        setShopInfo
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