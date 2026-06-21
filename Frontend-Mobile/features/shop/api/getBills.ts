// api/getBills.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getBills() {
  const { data } = await api.get(ENDPOINTS.shop.GET_BILLS);
  return data;
}