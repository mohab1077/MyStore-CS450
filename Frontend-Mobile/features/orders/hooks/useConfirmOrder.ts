// src/features/order/hooks/useConfirmOrder.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { confirmOrder } from "../api/confirmOrder";
import { orderKeys } from "../api/orderKeys";

export function useConfirmOrder() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: confirmOrder,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.trader() });
      qc.invalidateQueries({ queryKey: orderKeys.customer() });
    },
  });
}