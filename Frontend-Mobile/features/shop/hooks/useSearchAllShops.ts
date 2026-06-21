import { useQuery } from "@tanstack/react-query";
import { searchAllShops } from "../api/searchAllShops";

export function useSearchAllShops(q: string, page: number) {
  return useQuery({
    queryKey: ["shops-search-all", q, page],
    queryFn: () => searchAllShops({ q, page }),
    enabled: !!q,
  });
}