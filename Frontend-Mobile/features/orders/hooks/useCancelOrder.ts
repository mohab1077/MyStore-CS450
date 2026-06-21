// src/features/order/hooks/useCancelOrder.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelOrder } from "../api/cancelOrder";
import { orderKeys } from "../api/orderKeys";

export function useCancelOrder() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: cancelOrder,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.trader() });
      qc.invalidateQueries({ queryKey: orderKeys.customer() });
    },
  });
}