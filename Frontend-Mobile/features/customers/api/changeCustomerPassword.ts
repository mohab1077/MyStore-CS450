// src/features/customer/api/changeCustomerPassword.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { ChangeCustomerPasswordInput } from "../types/customer.types";

export async function changeCustomerPassword(body: ChangeCustomerPasswordInput) {
  const { data } = await api.put(ENDPOINTS.customer.CHANGE_PASS, body);
  return data;
}