// src/features/bank/api/rejectBank.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { RejectBankInput } from "../types/bank.types";

export async function rejectBank(body: RejectBankInput) {
  const { data } = await api.post(ENDPOINTS.bank.REJECT, body);
  return data;
}