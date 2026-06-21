import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTheme } from "../api/updateTheme";
import { themeKeys } from "../api/shopKeys";

export function useUpdateTheme() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateTheme,
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: themeKeys.traderOne(variables.storeId),
      });
    },
  });
}