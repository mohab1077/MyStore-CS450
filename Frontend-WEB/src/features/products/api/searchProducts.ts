// src/features/product/api/searchProducts.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SearchProductsInput } from "../types/product.types";

export async function searchProducts(params: SearchProductsInput) {
  const { data } = await api.get(ENDPOINTS.product.SEARCH, {
    params: {
      q: params.q,
      websiteId: params.websiteId,
    },
  });

  return data;
}