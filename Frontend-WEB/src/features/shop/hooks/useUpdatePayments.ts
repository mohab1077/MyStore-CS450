import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePayments } from "../api/updatePayments";
import { shopKeys } from "../api/shopKeys";

export function useUpdatePayments() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updatePayments,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: shopKeys.all });
    },
  });
}