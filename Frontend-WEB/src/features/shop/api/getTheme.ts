import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetThemeInput } from "../types/shop.types";

export async function getTheme(params: GetThemeInput) {
  const { data } = await api.get(ENDPOINTS.shop.THEME, {
    params: {
      storeId: params.storeId,
    },
  });

  return data;
}