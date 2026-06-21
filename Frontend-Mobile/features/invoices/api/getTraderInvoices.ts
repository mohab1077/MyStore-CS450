// src/features/invoice/api/getTraderInvoices.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetTraderInvoicesInput } from "../types/invoice.types";

export async function getTraderInvoices(body: GetTraderInvoicesInput) {
  const { data } = await api.post(
    ENDPOINTS.invoice.GET_INVOICES,
    { storeId: body.storeId },
    {
      params: {
        page: body.page ?? 1,
      },
    }
  );

  return data;
}