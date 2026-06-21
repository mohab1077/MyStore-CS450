// src/features/product/hooks/useSearchAllTraderProducts.ts

import { useQuery } from "@tanstack/react-query";
import { searchAllTraderProducts } from "../api/searchAllTraderProducts";
import { productKeys } from "../api/productKeys";

export function useSearchAllTraderProducts(
  storeID: string,
  q: string,
  page: number = 1
) {
  return useQuery({
    queryKey: productKeys.traderSearchAll(storeID, q, page),
    queryFn: () => searchAllTraderProducts({ storeID, q, page }),
    enabled: Boolean(storeID && q),
  });
}