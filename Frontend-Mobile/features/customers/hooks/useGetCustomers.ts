// src/features/customer/hooks/useGetCustomers.ts

import { useQuery } from "@tanstack/react-query";
import { getCustomers } from "../api/getCustomers";
import { customerKeys } from "../api/customerKeys";

export function useGetCustomers(storeId: string, page: number = 1) {
  return useQuery({
    queryKey: customerKeys.traderList(storeId, page),
    queryFn: () => getCustomers({ storeId, page }),
    enabled: Boolean(storeId),
  });
}