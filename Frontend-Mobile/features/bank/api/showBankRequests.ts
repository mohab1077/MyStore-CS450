// src/features/bank/api/showBankRequests.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { ShowBankRequestsInput } from "../types/bank.types";

export async function showBankRequests(params: ShowBankRequestsInput = {}) {
  const { data } = await api.get(ENDPOINTS.bank.SHOW_REQUESTS, {
    params: {
      page: params.page ?? 1,
    },
  });

  return data;
}