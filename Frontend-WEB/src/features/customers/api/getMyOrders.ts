// src/features/customer/api/getMyOrders.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetMyOrdersInput } from "../types/customer.types";

export async function getMyOrders(params: GetMyOrdersInput = {}) {
  const { data } = await api.get(ENDPOINTS.customer.MY_ORDERS, {
    params: {
      page: params.page ?? 1,
    },
  });

  return data;
}