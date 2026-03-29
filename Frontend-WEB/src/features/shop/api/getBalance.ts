// api/getBalance.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetBalanceInput } from "../types/shop.types";

export async function getBalance(body: GetBalanceInput) {
  const { data } = await api.post(ENDPOINTS.shop.GET_BALANCE, body);
  return data;
}