// src/features/order/api/getAdminMonthlySells.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { AdminMonthlySellsInput } from "../types/order.types";

export async function getAdminMonthlySells(body: AdminMonthlySellsInput) {
  const { data } = await api.post(ENDPOINTS.order.ADMIN_SELLS_MONTHLY, body);
  return data;
}