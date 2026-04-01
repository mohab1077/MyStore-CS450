// src/features/bank/hooks/useAcceptBank.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { acceptBank } from "../api/acceptBank";
import { bankKeys } from "../api/bankKeys";

export function useAcceptBank() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: acceptBank,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: bankKeys.admin() });
    },
  });
}