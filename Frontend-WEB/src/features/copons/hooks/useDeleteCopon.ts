// src/features/copon/hooks/useDeleteCopon.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCopon } from "../api/deleteCopon";
import { coponKeys } from "../api/coponKeys";

export function useDeleteCopon() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: deleteCopon,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: coponKeys.trader() });
    },
  });
}