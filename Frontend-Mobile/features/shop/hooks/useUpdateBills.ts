import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBills } from "../api/updateBills";

export function useUpdateBills() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateBills,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["shops-bills"] });
    },
  });
}