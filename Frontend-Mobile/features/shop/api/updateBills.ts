// api/updateBills.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { UpdateBillsInput } from "../types/shop.types";

export async function updateBills(body: UpdateBillsInput) {
  const { data } = await api.post(ENDPOINTS.shop.UPDATE_BILLS, body);
  return data;
}