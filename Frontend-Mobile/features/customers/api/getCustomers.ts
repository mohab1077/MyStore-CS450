// src/features/customer/api/getCustomers.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetCustomersInput } from "../types/customer.types";

export async function getCustomers(body: GetCustomersInput) {
  const { data } = await api.post(
    ENDPOINTS.customer.GET_CUSTOMERS,
    { storeId: body.storeId },
    {
      params: {
        page: body.page ?? 1,
      },
    }
  );

  return data;
}