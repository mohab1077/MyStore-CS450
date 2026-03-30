// src/features/product/api/searchTraderProducts.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { SearchTraderProductsInput } from "../types/product.types";

export async function searchTraderProducts(params: SearchTraderProductsInput) {
  const { data } = await api.get(ENDPOINTS.product.TRADER_SEARCH, {
    params: {
      q: params.q,
      storeID: params.storeID,
    },
  });

  return data;
}