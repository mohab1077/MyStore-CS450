// src/features/cart/api/addCart.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { AddCartInput } from "../types/cart.types";

export async function addCart(body: AddCartInput) {
  const { data } = await api.post(ENDPOINTS.cart.ADD, body);
  return data;
}