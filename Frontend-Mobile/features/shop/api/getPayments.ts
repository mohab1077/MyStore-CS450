import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetPaymentsInput } from "../types/shop.types";


export async function getPayments(params: GetPaymentsInput) {
  const { data } = await api.get(ENDPOINTS.shop.UPDATE_PAYMENTS, {
    params: {
      storeId: params.storeId,
    },
  });

  return data;
}