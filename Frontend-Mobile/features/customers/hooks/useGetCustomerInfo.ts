// src/features/customer/hooks/useGetCustomerInfo.ts

import { useQuery } from "@tanstack/react-query";
import { getCustomerInfo } from "../api/getCustomerInfo";
import { customerKeys } from "../api/customerKeys";

export function useGetCustomerInfo() {
  return useQuery({
    queryKey: customerKeys.myInfo(),
    queryFn: getCustomerInfo,
  });
}