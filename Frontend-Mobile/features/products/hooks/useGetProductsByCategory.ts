// src/features/product/hooks/useGetProductsByCategory.ts

import { useQuery } from "@tanstack/react-query";
import { getProductsByCategory } from "../api/getProductsByCategory";
import { productKeys } from "../api/productKeys";

export function useGetProductsByCategory(
  websiteId: string,
  category: string,
  page: number = 1
) {
  return useQuery({
    queryKey: productKeys.publicCategory(websiteId, category, page),
    queryFn: () => getProductsByCategory({ websiteId, category, page }),
    enabled: Boolean(websiteId && category),
  });
}