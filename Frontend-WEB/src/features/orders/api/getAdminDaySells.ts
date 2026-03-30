// src/features/order/api/getAdminDaySells.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getAdminDaySells() {
  const { data } = await api.post(ENDPOINTS.order.ADMIN_DAY_SELLS);
  return data;
}