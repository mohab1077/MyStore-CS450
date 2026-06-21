// src/features/customer/hooks/useConfirmCustomerCode.ts

import { useMutation } from "@tanstack/react-query";
import { confirmCustomerCode } from "../api/confirmCustomerCode";

export function useConfirmCustomerCode() {
  return useMutation({
    mutationFn: confirmCustomerCode,
  });
}