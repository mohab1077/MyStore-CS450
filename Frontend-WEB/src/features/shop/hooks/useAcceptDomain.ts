import { useMutation, useQueryClient } from "@tanstack/react-query";
import { acceptDomain } from "../api/acceptDomain";
import { shopKeys } from "../api/shopKeys";

export function useAcceptDomain() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: acceptDomain,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: shopKeys.domainRequests(1) });
    },
  });
}