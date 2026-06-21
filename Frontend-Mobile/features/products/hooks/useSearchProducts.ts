// src/features/product/hooks/useSearchProducts.ts

import { useQuery } from "@tanstack/react-query";
import { searchProducts } from "../api/searchProducts";
import { productKeys } from "../api/productKeys";

export function useSearchProducts(websiteId: string, q: string) {
  return useQuery({
    queryKey: productKeys.publicSearch(websiteId, q),
    queryFn: () => searchProducts({ websiteId, q }),
    enabled: Boolean(websiteId && q),
  });
}