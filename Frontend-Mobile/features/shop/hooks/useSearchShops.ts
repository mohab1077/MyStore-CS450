import { useQuery } from "@tanstack/react-query";
import { searchShops } from "../api/searchShops";
import { shopKeys } from "../api/shopKeys";

export function useSearchShops(q: string) {
  return useQuery({
    queryKey: shopKeys.search(q),
    queryFn: () => searchShops({ q }),
    enabled: !!q,
  });
}