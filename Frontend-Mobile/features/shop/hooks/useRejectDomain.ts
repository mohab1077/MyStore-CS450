import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rejectDomain } from "../api/rejectDomain";
import { shopKeys } from "../api/shopKeys";

export function useRejectDomain() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: rejectDomain,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: shopKeys.domainRequests(1) });
    },
  });
}