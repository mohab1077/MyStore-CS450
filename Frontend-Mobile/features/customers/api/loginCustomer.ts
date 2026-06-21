// src/features/customer/api/loginCustomer.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { LoginCustomerInput } from "../types/customer.types";

export async function loginCustomer(body: LoginCustomerInput) {
  const { data } = await api.post(ENDPOINTS.customer.LOGIN, body);
  return data;
}