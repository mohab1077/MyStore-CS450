// src/features/customer/hooks/useChangeCustomerPassword.ts

import { useMutation } from "@tanstack/react-query";
import { changeCustomerPassword } from "../api/changeCustomerPassword";

export function useChangeCustomerPassword() {
  return useMutation({
    mutationFn: changeCustomerPassword,
  });
}