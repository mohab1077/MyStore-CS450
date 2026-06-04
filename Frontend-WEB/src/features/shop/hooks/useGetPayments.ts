import { useQuery } from "@tanstack/react-query";
import { getPayments } from "../api/getPayments";
import { paymentKeys } from "../api/shopKeys";


export function useGetPayments(storeId: string) {
  return useQuery({
    queryKey: paymentKeys.traderList(storeId),
    queryFn: () => getPayments({ storeId }),
    enabled: Boolean(storeId),
  });
}