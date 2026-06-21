// src/features/invoice/api/getAdminInvoices.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetAdminInvoicesInput } from "../types/invoice.types";

export async function getAdminInvoices(params: GetAdminInvoicesInput) {
  const { data } = await api.get(ENDPOINTS.invoice.ADMIN_GET_INVOICES, {
    params: {
      page: params.page ?? 1,
    },
  });

  return data;
}