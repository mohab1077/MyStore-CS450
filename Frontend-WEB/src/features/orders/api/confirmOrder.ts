// src/features/order/api/confirmOrder.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { ConfirmOrderInput } from "../types/order.types";

export async function confirmOrder(body: ConfirmOrderInput) {
  const { data } = await api.post(ENDPOINTS.order.CONFIRM_ORDER, body);
  return data;
}