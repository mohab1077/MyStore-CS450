import { createContext, useContext, useState } from "react";

interface AuthContextType {
  logo: string| null;
  storeName:string| null;
  websiteId  :string| null;
  token:string | null;
  admintoken:string | null;
  storeID: string | null;
  isAuthenticated: boolean;
  isAuthenticatedAdmin:boolean;
  isAuthenticatedStroe:boolean;
  login: (token: string) => void;
  forgetlogin: (token: string) => void;
  adminlogin: (token: string) => void;
  logout: () => void;
  forgetlogout: () => void;
  adminlogout: () => void;
  setStoreID: (id: string) => void;
  setShopInfo : (name:string , id:string ,logo:string) => void;
  setShopInfobackup : (name:string ,logo:string) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);