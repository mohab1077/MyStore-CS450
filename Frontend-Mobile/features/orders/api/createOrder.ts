// src/features/order/api/createOrder.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { CreateOrderInput } from "../types/order.types";

export async function createOrder(body: CreateOrderInput) {
  const { data } = await api.post(ENDPOINTS.order.NEW_ORDER, body);
  return data;
}