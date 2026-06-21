// src/features/order/hooks/useGetAdminDaySells.ts

import { useQuery } from "@tanstack/react-query";
import { getAdminDaySells } from "../api/getAdminDaySells";
import { orderKeys } from "../api/orderKeys";

export function useGetAdminDaySells() {
  return useQuery({
    queryKey: orderKeys.adminDaySells(),
    queryFn: getAdminDaySells,
  });
}