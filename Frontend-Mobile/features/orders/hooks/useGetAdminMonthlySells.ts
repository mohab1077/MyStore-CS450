// src/features/order/hooks/useGetAdminMonthlySells.ts

import { useMutation } from "@tanstack/react-query";
import { getAdminMonthlySells } from "../api/getAdminMonthlySells";

export function useGetAdminMonthlySells() {
  return useMutation({
    mutationFn: getAdminMonthlySells,
  });
}