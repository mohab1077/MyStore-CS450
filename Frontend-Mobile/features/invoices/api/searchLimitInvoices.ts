// src/features/invoice/api/searchLimitInvoices.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SearchLimitInvoicesInput } from "../types/invoice.types";

export async function searchLimitInvoices(params: SearchLimitInvoicesInput) {
  const { data } = await api.post(ENDPOINTS.invoice.SEARCH_LIMIT, null, {
    params: {
      q: params.q,
    },
  });

  return data;
}