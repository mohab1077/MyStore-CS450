// src/features/product/hooks/useGetTraderProducts.ts

import { useQuery } from "@tanstack/react-query";
import { getTraderProducts } from "../api/getTraderProducts";
import { productKeys } from "../api/productKeys";

export function useGetTraderProducts(storeID: string, page: number = 1) {
  return useQuery({
    queryKey: productKeys.traderList(storeID, page),
    queryFn: () => getTraderProducts({ storeID, page }),
    enabled: Boolean(storeID),
  });
}