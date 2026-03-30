// src/features/invoice/hooks/useSearchTotalInvoices.ts

import { useQuery } from "@tanstack/react-query";
import { searchTotalInvoices } from "../api/searchTotalInvoices";
import { invoiceKeys } from "../api/invoiceKeys";

export function useSearchTotalInvoices(q: string, page: number = 1) {
  return useQuery({
    queryKey: invoiceKeys.totalSearch(q, page),
    queryFn: () => searchTotalInvoices({ q, page }),
    enabled: Boolean(q),
  });
}