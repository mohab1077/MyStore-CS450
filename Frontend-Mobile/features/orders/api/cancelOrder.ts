// src/features/order/api/cancelOrder.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { CancelOrderInput } from "../types/order.types";

export async function cancelOrder(body: CancelOrderInput) {
  const { data } = await api.post(ENDPOINTS.order.CANCEL_ORDER, body);
  return data;
}