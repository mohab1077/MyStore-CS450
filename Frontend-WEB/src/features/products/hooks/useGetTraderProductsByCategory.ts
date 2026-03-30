// src/features/product/hooks/useGetTraderProductsByCategory.ts

import { useQuery } from "@tanstack/react-query";
import { getTraderProductsByCategory } from "../api/getTraderProductsByCategory";
import { productKeys } from "../api/productKeys";

export function useGetTraderProductsByCategory(
  storeID: string,
  category: string,
  page: number = 1
) {
  return useQuery({
    queryKey: productKeys.traderCategory(storeID, category, page),
    queryFn: () => getTraderProductsByCategory({ storeID, category, page }),
    enabled: Boolean(storeID && category),
  });
}