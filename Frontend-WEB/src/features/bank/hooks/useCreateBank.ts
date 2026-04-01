// src/features/bank/hooks/useCreateBank.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBank } from "../api/createBank";
import { bankKeys } from "../api/bankKeys";

export function useCreateBank() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createBank,
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: bankKeys.traderOne(variables.storeId) });
      qc.invalidateQueries({ queryKey: bankKeys.admin() });
    },
  });
}