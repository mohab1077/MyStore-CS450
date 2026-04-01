// src/features/customer/hooks/useLoginCustomer.ts

import { useMutation } from "@tanstack/react-query";
import { loginCustomer } from "../api/loginCustomer";

export function useLoginCustomer() {
  return useMutation({
    mutationFn: loginCustomer,
  });
}