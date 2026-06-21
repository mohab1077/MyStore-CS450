// src/features/customer/api/registerCustomer.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { RegisterCustomerInput } from "../types/customer.types";

export async function registerCustomer(body: RegisterCustomerInput) {
  const { data } = await api.post(ENDPOINTS.customer.REGISTER, body);
  return data;
}