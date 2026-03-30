// src/features/invoice/hooks/useGetTraderInvoices.ts

import { useQuery } from "@tanstack/react-query";
import { getTraderInvoices } from "../api/getTraderInvoices";
import { invoiceKeys } from "../api/invoiceKeys";

export function useGetTraderInvoices(storeId: string, page: number = 1) {
  return useQuery({
    queryKey: invoiceKeys.traderList(storeId, page),
    queryFn: () => getTraderInvoices({ storeId, page }),
    enabled: Boolean(storeId),
  });
}