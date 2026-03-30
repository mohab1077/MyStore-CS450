// src/features/product/hooks/useSearchAllProducts.ts

import { useQuery } from "@tanstack/react-query";
import { searchAllProducts } from "../api/searchAllProducts";
import { productKeys } from "../api/productKeys";

export function useSearchAllProducts(
  websiteId: string,
  q: string,
  page: number = 1
) {
  return useQuery({
    queryKey: productKeys.publicSearchAll(websiteId, q, page),
    queryFn: () => searchAllProducts({ websiteId, q, page }),
    enabled: Boolean(websiteId && q),
  });
}