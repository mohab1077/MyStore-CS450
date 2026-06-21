// src/features/customer/api/confirmCustomerCode.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { ConfirmCustomerCodeInput } from "../types/customer.types";

export async function confirmCustomerCode(body: ConfirmCustomerCodeInput) {
  const { data } = await api.post(ENDPOINTS.customer.CONFIRM_CODE, body);
  return data;
}