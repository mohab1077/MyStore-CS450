// src/features/cart/hooks/useEditCart.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editCart } from "../api/editCart";
import { cartKeys } from "../api/cartKeys";

export function useEditCart() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: editCart,
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: cartKeys.one(variables.storeId) });
    },
  });
}