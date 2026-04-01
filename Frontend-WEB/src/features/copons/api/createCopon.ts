// src/features/copon/api/createCopon.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { CreateCoponInput } from "../types/copon.types";

export async function createCopon(body: CreateCoponInput) {
  const { data } = await api.post(ENDPOINTS.copon.CREATE, body);
  return data;
}