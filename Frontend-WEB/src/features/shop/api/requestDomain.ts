// api/requestDomain.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { DomainRequestInput } from "../types/shop.types";

export async function requestDomain(body: DomainRequestInput) {
  const { data } = await api.post(ENDPOINTS.shop.DOMAIN_REQUEST, body);
  return data;
}