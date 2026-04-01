// src/features/copon/hooks/useCreateCopon.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCopon } from "../api/createCopon";
import { coponKeys } from "../api/coponKeys";

export function useCreateCopon() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createCopon,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: coponKeys.trader() });
    },
  });
}