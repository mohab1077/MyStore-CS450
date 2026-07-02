import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getRefund(page: number) {
  const { data } = await api.get(ENDPOINTS.payment.GET_REFUND, {
    params: { page },
  });

  return data;
}