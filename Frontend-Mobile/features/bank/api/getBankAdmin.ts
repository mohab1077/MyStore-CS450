// src/features/bank/api/getBankAdmin.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetBankAdminInput } from "../types/bank.types";

export async function getBankAdmin(body: GetBankAdminInput) {
  const { data } = await api.post(ENDPOINTS.bank.GET_ADMIN, body);
  return data;
}