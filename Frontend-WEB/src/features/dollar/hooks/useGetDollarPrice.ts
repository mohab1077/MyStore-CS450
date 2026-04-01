// src/features/dollar/hooks/useGetDollarPrice.ts

import { useQuery } from "@tanstack/react-query";
import { getDollarPrice } from "../api/getDollarPrice";
import { dollarKeys } from "../api/dollarKeys";

export function useGetDollarPrice() {
  return useQuery({
    queryKey: dollarKeys.all,
    queryFn: getDollarPrice,
  });
}