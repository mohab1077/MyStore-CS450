// api/updatePayments.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { UpdatePaymentsInput } from "../types/shop.types";

export async function updatePayments(body: UpdatePaymentsInput) {
  const { data } = await api.put(ENDPOINTS.shop.UPDATE_PAYMENTS, body);
  return data;
}