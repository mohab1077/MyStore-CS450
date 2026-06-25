import { useQuery } from "@tanstack/react-query";
import { getWebsiteApi } from "../api/getwebsite";

export const useGetWebsite = (websiteId: string) => {
  return useQuery({
    queryKey: ["website", websiteId],
    queryFn: () => getWebsiteApi(websiteId),
    enabled: !!websiteId,
  });
};