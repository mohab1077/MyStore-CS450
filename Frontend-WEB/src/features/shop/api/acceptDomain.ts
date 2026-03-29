// api/acceptDomain.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { AcceptRejectDomainInput } from "../types/shop.types";

export async function acceptDomain(body: AcceptRejectDomainInput) {
  const { data } = await api.post(ENDPOINTS.shop.ACCEPT_DOMAIN, body);
  return data;
}