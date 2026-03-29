// api/getAllShops.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getAllShops(page: number) {
  const { data } = await api.get(ENDPOINTS.shop.GET_ALL_SHOPS, {
    params: { page },
  });
  return data;
}