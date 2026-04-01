// src/features/bank/hooks/useRejectBank.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rejectBank } from "../api/rejectBank";
import { bankKeys } from "../api/bankKeys";

export function useRejectBank() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: rejectBank,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: bankKeys.admin() });
    },
  });
}