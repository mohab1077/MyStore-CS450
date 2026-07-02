import { useQuery } from "@tanstack/react-query";
import { getRefund } from "../api/getrefund";
import { refundKeys } from "../api/refundKeys";


export function useGetRefund(page: number) {
  return useQuery({
    queryKey: refundKeys.list(page),
    queryFn: () => getRefund(page),
  });
}