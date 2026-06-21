// src/features/invoice/hooks/useGetAdminInvoices.ts

import { useQuery } from "@tanstack/react-query";
import { getAdminInvoices } from "../api/getAdminInvoices";
import { invoiceKeys } from "../api/invoiceKeys";

export function useGetAdminInvoices(page: number = 1) {
  return useQuery({
    queryKey: invoiceKeys.adminList(page),
    queryFn: () => getAdminInvoices({ page }),
  });
}