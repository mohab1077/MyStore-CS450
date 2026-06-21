// src/features/customer/hooks/useEditCustomerInfo.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editCustomerInfo } from "../api/editCustomerInfo";
import { customerKeys } from "../api/customerKeys";

export function useEditCustomerInfo() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: editCustomerInfo,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: customerKeys.myInfo() });
    },
  });
}