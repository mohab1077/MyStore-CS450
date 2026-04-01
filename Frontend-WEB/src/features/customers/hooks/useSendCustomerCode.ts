// src/features/customer/hooks/useSendCustomerCode.ts

import { useMutation } from "@tanstack/react-query";
import { sendCustomerCode } from "../api/sendCustomerCode";

export function useSendCustomerCode() {
  return useMutation({
    mutationFn: sendCustomerCode,
  });
}