// src/features/order/api/getAdminHistorySells.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { AdminHistorySellsInput } from "../types/order.types";

export async function getAdminHistorySells(body: AdminHistorySellsInput) {
  const { data } = await api.post(ENDPOINTS.order.ADMIN_HISTORY, body);
  return data;
}