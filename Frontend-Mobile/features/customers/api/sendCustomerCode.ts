// src/features/customer/api/sendCustomerCode.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SendCustomerCodeInput } from "../types/customer.types";

export async function sendCustomerCode(body: SendCustomerCodeInput) {
  const { data } = await api.post(ENDPOINTS.customer.SEND_CODE, body);
  return data;
}