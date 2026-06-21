// src/features/bank/hooks/useGetBankAdmin.ts

import { useQuery } from "@tanstack/react-query";
import { getBankAdmin } from "../api/getBankAdmin";
import { bankKeys } from "../api/bankKeys";

export function useGetBankAdmin(_id: string) {
  return useQuery({
    queryKey: bankKeys.adminOne(_id),
    queryFn: () => getBankAdmin({ _id }),
    enabled: Boolean(_id),
  });
}