// src/features/copon/api/showCopons.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { ShowCoponsInput } from "../types/copon.types";

export async function showCopons(body: ShowCoponsInput) {
  const { data } = await api.post(
    ENDPOINTS.copon.SHOW,
    { storeId: body.storeId },
    {
      params: {
        page: body.page ?? 1,
      },
    }
  );

  return data;
}