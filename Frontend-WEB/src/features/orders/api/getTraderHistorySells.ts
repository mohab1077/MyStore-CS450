// src/features/order/api/getTraderHistorySells.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { TraderHistorySellsInput } from "../types/order.types";

export async function getTraderHistorySells(body: TraderHistorySellsInput) {
  const { data } = await api.post(ENDPOINTS.order.TRADER_HISTORY, body);
  return data;
}