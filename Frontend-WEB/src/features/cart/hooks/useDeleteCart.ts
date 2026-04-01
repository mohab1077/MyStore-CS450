// src/features/cart/hooks/useDeleteCart.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCart } from "../api/deleteCart";
import { cartKeys } from "../api/cartKeys";

export function useDeleteCart() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: deleteCart,
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: cartKeys.one(variables.storeId) });
    },
  });
}