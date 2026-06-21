// src/features/copon/api/validCopon.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { ValidCoponInput } from "../types/copon.types";

export async function validCopon(body: ValidCoponInput) {
  const { data } = await api.post(ENDPOINTS.copon.VALID, body);
  return data;
}