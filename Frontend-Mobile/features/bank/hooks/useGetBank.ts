// src/features/bank/hooks/useGetBank.ts

import { useQuery } from "@tanstack/react-query";
import { getBank } from "../api/getBank";
import { bankKeys } from "../api/bankKeys";

export function useGetBank(storeId: string) {
  return useQuery({
    queryKey: bankKeys.traderOne(storeId),
    queryFn: () => getBank({ storeId }),
    enabled: Boolean(storeId),
  });
}