// src/features/customer/api/editCustomerInfo.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { EditCustomerInfoInput } from "../types/customer.types";

export async function editCustomerInfo(body: EditCustomerInfoInput) {
  const { data } = await api.put(ENDPOINTS.customer.EDIT_INFO, body);
  return data;
}