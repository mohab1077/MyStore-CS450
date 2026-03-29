// api/searchShops.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SearchInput } from "../types/shop.types";

export async function searchShops(params: SearchInput) {
  const { data } = await api.get(ENDPOINTS.shop.SEARCH, {
    params,
  });
  return data;
}