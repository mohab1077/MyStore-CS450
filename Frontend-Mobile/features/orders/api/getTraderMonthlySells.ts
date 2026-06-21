// src/features/order/api/getTraderMonthlySells.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { TraderMonthlySellsInput } from "../types/order.types";

export async function getTraderMonthlySells(body: TraderMonthlySellsInput) {
  const { data } = await api.post(ENDPOINTS.order.TRADER_SELLS_MONTHLY, body);
  return data;
}