// src/features/dollar/api/editDollarPrice.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { EditDollarPriceInput } from "../types/dollar.types";

export async function editDollarPrice(body: EditDollarPriceInput) {
  const { data } = await api.post(ENDPOINTS.dollar.EDIT, body);
  return data;
}