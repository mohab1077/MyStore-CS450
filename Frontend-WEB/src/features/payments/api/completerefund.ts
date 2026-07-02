import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { CompleteRefundInput } from "../types/refund.types";


export async function completeRefund(body: CompleteRefundInput) {
  const { data } = await api.put(ENDPOINTS.payment.COMPLETE_REFUND, body);
  return data;
}