import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export const getWebsiteApi = async (websiteId: string) => {
  const res = await api.get(ENDPOINTS.shop.WEBSITE, {
    params: { websiteId },
  });

  return res.data;
};