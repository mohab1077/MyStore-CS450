// src/features/customer/api/getCustomerInfo.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getCustomerInfo() {
  const { data } = await api.get(ENDPOINTS.customer.GET_INFO);
  return data;
}