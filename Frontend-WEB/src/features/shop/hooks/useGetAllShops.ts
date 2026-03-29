import { useQuery } from "@tanstack/react-query";
import { getAllShops } from "../api/getAllShops";
import { shopKeys } from "../api/shopKeys";

export function useGetAllShops(page: number) {
  return useQuery({
    queryKey: shopKeys.adminList(page),
    queryFn: () => getAllShops(page),
  });
}