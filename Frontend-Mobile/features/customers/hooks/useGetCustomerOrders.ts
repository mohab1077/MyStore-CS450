// src/features/customer/hooks/useGetCustomerOrders.ts

import { useQuery } from "@tanstack/react-query";
import { getCustomerOrders } from "../api/getCustomerOrders";
import { customerKeys } from "../api/customerKeys";

export function useGetCustomerOrders(
  storeId: string,
  customerId: string,
  page: number = 1
) {
  return useQuery({
    queryKey: customerKeys.traderCustomerOrders(storeId, customerId, page),
    queryFn: () =>
      getCustomerOrders({
        storeId,
        _id: customerId,
        page,
      }),
    enabled: Boolean(storeId && customerId),
  });
}