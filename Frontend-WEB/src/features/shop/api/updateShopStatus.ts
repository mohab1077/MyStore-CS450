// api/updateShopStatus.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { UpdateStatusInput } from "../types/shop.types";

export async function updateShopStatus(body: UpdateStatusInput) {
  const { data } = await api.post(ENDPOINTS.shop.UPDATE_STATUS, body);
  return data;
}