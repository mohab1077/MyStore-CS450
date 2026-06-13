import { useQuery } from "@tanstack/react-query";
import { getMyShops } from "../api/getMyShops";


export function useGetMyShops() {
  return useQuery({
    queryKey: ["my-shops"],
    queryFn: getMyShops,
  });
}