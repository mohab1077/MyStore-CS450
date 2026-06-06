import { useQuery } from "@tanstack/react-query";
import { getTheme } from "../api/getTheme";
import { themeKeys } from "../api/shopKeys";

export function useGetTheme(storeId: string) {
  return useQuery({
    queryKey: themeKeys.traderOne(storeId),
    queryFn: () => getTheme({ storeId }),
    enabled: Boolean(storeId),
  });
}