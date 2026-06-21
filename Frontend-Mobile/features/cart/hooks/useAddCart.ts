// src/features/cart/hooks/useAddCart.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCart } from "../api/addCart";
import { cartKeys } from "../api/cartKeys";

export function useAddCart() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: addCart,
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: cartKeys.one(variables.storeId) });
    },
  });
}