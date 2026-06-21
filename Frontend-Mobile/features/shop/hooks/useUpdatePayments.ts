import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePayments } from "../api/updatePayments";
import { paymentKeys } from "../api/shopKeys";

export function useUpdatePayments() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updatePayments,
    onSuccess: (_res, variables) => {
      qc.invalidateQueries({
        queryKey: paymentKeys.traderList(variables.storeId),
      });
    },
  });
}