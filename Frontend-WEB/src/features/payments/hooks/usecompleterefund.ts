import { useMutation, useQueryClient } from "@tanstack/react-query";
import { completeRefund } from "../api/completerefund";
import { refundKeys } from "../api/refundKeys";


export function useCompleteRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: completeRefund,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: refundKeys.all });
    },
  });
}