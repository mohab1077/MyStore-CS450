// src/features/order/hooks/useGetAdminHistorySells.ts

import { useMutation } from "@tanstack/react-query";
import { getAdminHistorySells } from "../api/getAdminHistorySells";

export function useGetAdminHistorySells() {
  return useMutation({
    mutationFn: getAdminHistorySells,
  });
}