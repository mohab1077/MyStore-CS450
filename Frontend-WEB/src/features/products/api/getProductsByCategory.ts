// src/features/product/api/getProductsByCategory.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetProductsByCategoryInput } from "../types/product.types";

export async function getProductsByCategory(params: GetProductsByCategoryInput) {
  const { data } = await api.get(ENDPOINTS.product.GET_CATEGORY, {
    params: {
      websiteId: params.websiteId,
      category: params.category,
      page: params.page ?? 1,
    },
  });

  return data;
}