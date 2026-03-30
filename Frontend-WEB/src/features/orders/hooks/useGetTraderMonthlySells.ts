// src/features/order/hooks/useGetTraderMonthlySells.ts

import { useMutation } from "@tanstack/react-query";
import { getTraderMonthlySells } from "../api/getTraderMonthlySells";

export function useGetTraderMonthlySells() {
  return useMutation({
    mutationFn: getTraderMonthlySells,
  });
}