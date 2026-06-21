// src/features/product/hooks/useSearchTraderProducts.ts

import { useQuery } from "@tanstack/react-query";
import { searchTraderProducts } from "../api/searchTraderProducts";
import { productKeys } from "../api/productKeys";

export function useSearchTraderProducts(storeID: string, q: string) {
  return useQuery({
    queryKey: productKeys.traderSearch(storeID, q),
    queryFn: () => searchTraderProducts({ storeID, q }),
    enabled: Boolean(storeID && q),
  });
}