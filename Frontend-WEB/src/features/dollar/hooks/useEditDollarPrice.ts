// src/features/dollar/hooks/useEditDollarPrice.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editDollarPrice } from "../api/editDollarPrice";
import { dollarKeys } from "../api/dollarKeys";

export function useEditDollarPrice() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: editDollarPrice,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: dollarKeys.all });
    },
  });
}