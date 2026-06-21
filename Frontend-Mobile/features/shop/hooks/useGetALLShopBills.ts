// src/features/admin/hooks/useGetShopBills.ts
import { useQuery } from "@tanstack/react-query";
import { getShopBills } from "../api/getALLShopBills";


export function useGetShopBills(page: number = 1) {
  return useQuery({
    queryKey: ["admin", "shop-bills", page],
    queryFn: () => getShopBills({ page }),
    enabled: page > 0,
  });
}