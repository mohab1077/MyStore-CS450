// src/features/cart/api/deleteCart.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { DeleteCartInput } from "../types/cart.types";

export async function deleteCart(body: DeleteCartInput) {
  const { data } = await api.delete(ENDPOINTS.cart.DELETE, {
    data: body,
  });
  return data;
}