// src/features/customer/api/getCustomerOrders.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetCustomerOrdersInput } from "../types/customer.types";

export async function getCustomerOrders(body: GetCustomerOrdersInput) {
  const { data } = await api.post(
    ENDPOINTS.customer.GET_CUSTOMER_ORDERS,
    {
      storeId: body.storeId,
      _id: body._id,
    },
    {
      params: {
        page: body.page ?? 1,
      },
    }
  );

  return data;
}