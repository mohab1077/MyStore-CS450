// src/features/copon/hooks/useValidCopon.ts

import { useMutation } from "@tanstack/react-query";
import { validCopon } from "../api/validCopon";

export function useValidCopon() {
  return useMutation({
    mutationFn: validCopon,
  });
}