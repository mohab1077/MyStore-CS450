// src/features/invoice/api/searchTotalInvoices.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SearchTotalInvoicesInput } from "../types/invoice.types";

export async function searchTotalInvoices(params: SearchTotalInvoicesInput) {
  const { data } = await api.post(ENDPOINTS.invoice.SEARCH_TOTAL, null, {
    params: {
      q: params.q,
      page: params.page ?? 1,
    },
  });

  return data;
}