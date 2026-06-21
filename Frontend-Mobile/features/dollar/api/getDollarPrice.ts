// src/features/dollar/api/getDollarPrice.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getDollarPrice() {
  const { data } = await api.get(ENDPOINTS.dollar.GET);
  return data;
}