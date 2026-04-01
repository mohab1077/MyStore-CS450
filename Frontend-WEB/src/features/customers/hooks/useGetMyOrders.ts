// src/features/customer/hooks/useGetMyOrders.ts

import { useQuery } from "@tanstack/react-query";
import { getMyOrders } from "../api/getMyOrders";
import { customerKeys } from "../api/customerKeys";

export function useGetMyOrders(page: number = 1) {
  return useQuery({
    queryKey: customerKeys.myOrders(page),
    queryFn: () => getMyOrders({ page }),
  });
}