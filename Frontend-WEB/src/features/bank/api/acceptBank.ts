// src/features/bank/api/acceptBank.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { AcceptBankInput } from "../types/bank.types";

export async function acceptBank(body: AcceptBankInput) {
  const { data } = await api.post(ENDPOINTS.bank.ACCEPT, body);
  return data;
}