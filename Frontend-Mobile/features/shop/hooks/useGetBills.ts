import { useQuery } from "@tanstack/react-query";
import { getBills } from "../api/getBills";

export function useGetBills() {
  return useQuery({
    queryKey: ["shops-bills"],
    queryFn: getBills,
  });
}