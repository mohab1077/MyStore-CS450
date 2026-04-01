// src/features/cart/api/editCart.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { EditCartInput } from "../types/cart.types";

export async function editCart(body: EditCartInput) {
  const { data } = await api.post(ENDPOINTS.cart.EDIT, body);
  return data;
}