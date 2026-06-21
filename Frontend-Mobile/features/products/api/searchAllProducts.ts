// src/features/product/api/searchAllProducts.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SearchAllProductsInput } from "../types/product.types";

export async function searchAllProducts(params: SearchAllProductsInput) {
  const { data } = await api.get(ENDPOINTS.product.SEARCH_ALL, {
    params: {
      q: params.q,
      websiteId: params.websiteId,
      page: params.page ?? 1,
    },
  });

  return data;
}