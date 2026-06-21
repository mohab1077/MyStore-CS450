// src/features/invoice/hooks/useSearchLimitInvoices.ts

import { useQuery } from "@tanstack/react-query";
import { searchLimitInvoices } from "../api/searchLimitInvoices";
import { invoiceKeys } from "../api/invoiceKeys";

export function useSearchLimitInvoices(q: string) {
  return useQuery({
    queryKey: invoiceKeys.limitSearch(q),
    queryFn: () => searchLimitInvoices({ q }),
    enabled: Boolean(q),
  });
}