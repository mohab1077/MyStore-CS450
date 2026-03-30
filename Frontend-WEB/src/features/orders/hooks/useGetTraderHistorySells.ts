// src/features/order/hooks/useGetTraderHistorySells.ts

import { useMutation } from "@tanstack/react-query";
import { getTraderHistorySells } from "../api/getTraderHistorySells";

export function useGetTraderHistorySells() {
  return useMutation({
    mutationFn: getTraderHistorySells,
  });
}