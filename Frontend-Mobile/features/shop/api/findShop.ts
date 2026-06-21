// api/findShop.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { FindShopInput } from "../types/shop.types";

export async function findShop(body: FindShopInput) {
  const { data } = await api.post(ENDPOINTS.shop.FIND, body);
  return data;
}