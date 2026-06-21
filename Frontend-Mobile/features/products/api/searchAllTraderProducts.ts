// src/features/product/api/searchAllTraderProducts.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SearchAllTraderProductsInput } from "../types/product.types";

export async function searchAllTraderProducts(
  params: SearchAllTraderProductsInput
) {
  const { data } = await api.get(ENDPOINTS.product.TRADER_SEARCH_ALL, {
    params: {
      q: params.q,
      storeID: params.storeID,
      page: params.page ?? 1,
    },
  });

  return data;
}