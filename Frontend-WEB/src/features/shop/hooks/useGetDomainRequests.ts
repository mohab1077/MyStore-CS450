import { useQuery } from "@tanstack/react-query";
import { getDomainRequests } from "../api/getDomainRequests";
import { shopKeys } from "../api/shopKeys";

export function useGetDomainRequests(page: number) {
  return useQuery({
    queryKey: shopKeys.domainRequests(page),
    queryFn: () => getDomainRequests(page),
  });
}