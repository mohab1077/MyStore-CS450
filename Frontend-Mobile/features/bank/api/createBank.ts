// src/features/bank/api/createBank.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { CreateBankInput } from "../types/bank.types";

export async function createBank(body: CreateBankInput) {
  const { data } = await api.post(ENDPOINTS.bank.CREATE, body);
  return data;
}