// src/features/copon/hooks/useShowCopons.ts

import { useQuery } from "@tanstack/react-query";
import { showCopons } from "../api/showCopons";
import { coponKeys } from "../api/coponKeys";

export function useShowCopons(storeId: string, page: number = 1) {
  return useQuery({
    queryKey: coponKeys.traderList(storeId, page),
    queryFn: () => showCopons({ storeId, page }),
    enabled: Boolean(storeId),
  });
}