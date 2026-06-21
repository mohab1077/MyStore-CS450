// src/features/customer/hooks/useRegisterCustomer.ts

import { useMutation } from "@tanstack/react-query";
import { registerCustomer } from "../api/registerCustomer";

export function useRegisterCustomer() {
  return useMutation({
    mutationFn: registerCustomer,
  });
}