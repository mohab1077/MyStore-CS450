import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateShopStatus } from "../api/updateShopStatus";

export function useUpdateShopStatus() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateShopStatus,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["shops", "admin"] });
    },
  });
}