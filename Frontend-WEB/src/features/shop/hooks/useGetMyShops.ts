import { useQuery } from "@tanstack/react-query";
import { getMyShops } from "../api/getMyShops";
import { shopKeys } from "../api/shopKeys";

export function useGetMyShops() {
  return useQuery({
    queryKey: shopKeys.my(),
    queryFn: getMyShops,
  });
}