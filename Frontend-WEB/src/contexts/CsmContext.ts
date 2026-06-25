import { createContext, useContext, useState } from "react";

interface AuthContextType {
  csmtoken:string | null;
  isAuthenticatedCustomer:boolean;
  logincustomer : (token: string) => void;
  logoutCustomer: () => void;
  loading:boolean;
}

export const AuthContextCsm = createContext<AuthContextType | null>(null);