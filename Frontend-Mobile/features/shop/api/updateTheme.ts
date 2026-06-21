import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { UpdateThemeInput } from "../types/shop.types";

export async function updateTheme(params: UpdateThemeInput) {
  const { data } = await api.put(ENDPOINTS.shop.THEME, null, {
    params: {
      storeId: params.storeId,
      bgColor: params.bgColor,
      btColor: params.btColor,
    },
  });

  return data;
}