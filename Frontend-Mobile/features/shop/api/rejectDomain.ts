// api/rejectDomain.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { AcceptRejectDomainInput } from "../types/shop.types";

export async function rejectDomain(body: AcceptRejectDomainInput) {
  const { data } = await api.post(ENDPOINTS.shop.REJECT_DOMAIN, body);
  return data;
}