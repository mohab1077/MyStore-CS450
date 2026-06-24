import { createContext, useContext, useState } from "react";

interface AuthContextType {
  logo: string| null;
  storeName:string| null;
  websiteId  :string| null;
  token:string | null;
  admintoken:string | null;
  csmtoken:string | null;
  loading:boolean;
  storeID: string | null;
  isAuthenticated: boolean;
  isAuthenticatedAdmin:boolean;
  isAuthenticatedStroe:boolean;
  isAuthenticatedCustomer:boolean;
  login: (token: string) => void;
  adminlogin: (token: string) => void;
  logincustomer : (token: string) => void;
  logout: () => void;
  logoutCustomer: () => void;
  adminlogout: () => void;
  setStoreID: (id: string) => void;
  setShopInfo : (name:string , id:string ,logo:string) => void
}

export const AuthContext = createContext<AuthContextType | null>(null);