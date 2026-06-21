// src/features/order/hooks/useGetCustomerOrders.ts

import { useQuery } from "@tanstack/react-query";
import { getCustomerOrders } from "../api/getCustomerOrders";
import { orderKeys } from "../api/orderKeys";

export function useGetCustomerOrders(storeId: string, page: number = 1) {
  return useQuery({
    queryKey: orderKeys.customerList(storeId, page),
    queryFn: () => getCustomerOrders({ storeId, page }),
    enabled: Boolean(storeId),
  });
}