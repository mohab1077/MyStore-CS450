// api/getDomainRequests.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getDomainRequests(page: number) {
  const { data } = await api.get(ENDPOINTS.shop.GET_DOMAIN_REQUESTS, {
    params: { page },
  });
  return data;
}