// src/features/order/api/getCustomerOrders.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetCustomerOrdersInput } from "../types/order.types";

export async function getCustomerOrders(params: GetCustomerOrdersInput) {
  const { data } = await api.get(ENDPOINTS.order.CUSTOMER_ORDERS, {
    params: {
      storeId: params.storeId,
      page: params.page ?? 1,
    },
  });

  return data;
}