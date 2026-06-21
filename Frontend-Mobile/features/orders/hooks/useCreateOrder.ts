// src/features/order/hooks/useCreateOrder.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createOrder } from "../api/createOrder";
import { orderKeys } from "../api/orderKeys";

export function useCreateOrder() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.customer() });
      qc.invalidateQueries({ queryKey: orderKeys.trader() });
    },
  });
}