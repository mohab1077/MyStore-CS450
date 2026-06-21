// src/features/cart/api/getCart.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetCartInput } from "../types/cart.types";

export async function getCart(body: GetCartInput) {
  const { data } = await api.post(ENDPOINTS.cart.GET, body);
  return data;
}