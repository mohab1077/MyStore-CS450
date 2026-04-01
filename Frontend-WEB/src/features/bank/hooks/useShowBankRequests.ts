// src/features/bank/hooks/useShowBankRequests.ts

import { useQuery } from "@tanstack/react-query";
import { showBankRequests } from "../api/showBankRequests";
import { bankKeys } from "../api/bankKeys";

export function useShowBankRequests(page: number = 1) {
  return useQuery({
    queryKey: bankKeys.adminRequests(page),
    queryFn: () => showBankRequests({ page }),
  });
}