// src/features/bank/api/getBank.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetBankInput } from "../types/bank.types";

export async function getBank(body: GetBankInput) {
  const { data } = await api.post(ENDPOINTS.bank.GET, body);
  return data;
}