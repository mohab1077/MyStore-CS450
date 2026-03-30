// src/features/product/api/getTraderProductsByCategory.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetTraderProductsByCategoryInput } from "../types/product.types";

export async function getTraderProductsByCategory(
  params: GetTraderProductsByCategoryInput
) {
  const { data } = await api.get(ENDPOINTS.product.TRADER_CATEGORY, {
    params: {
      storeID: params.storeID,
      category: params.category,
      page: params.page ?? 1,
    },
  });

  return data;
}