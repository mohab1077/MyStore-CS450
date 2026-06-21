// src/features/cart/hooks/useGetCart.ts

import { useQuery } from "@tanstack/react-query";
import { getCart } from "../api/getCart";
import { cartKeys } from "../api/cartKeys";

export function useGetCart(storeId: string) {
  return useQuery({
    queryKey: cartKeys.one(storeId),
    queryFn: () => getCart({ storeId }),
    enabled: Boolean(storeId),
  });
}