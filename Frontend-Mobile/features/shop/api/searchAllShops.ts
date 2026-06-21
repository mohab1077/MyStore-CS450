// api/searchAllShops.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SearchAllInput } from "../types/shop.types";

export async function searchAllShops(params: SearchAllInput) {
  const { data } = await api.get(ENDPOINTS.shop.SEARCH_ALL, {
    params,
  });
  return data;
}