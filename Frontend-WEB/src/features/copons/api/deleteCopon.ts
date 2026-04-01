// src/features/copon/api/deleteCopon.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { DeleteCoponInput } from "../types/copon.types";

export async function deleteCopon(body: DeleteCoponInput) {
  const { data } = await api.delete(ENDPOINTS.copon.DELETE, {
    data: body,
  });
  return data;
}