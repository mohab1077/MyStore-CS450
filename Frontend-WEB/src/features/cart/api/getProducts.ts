import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getProducts(params?: Record<string, any>) {
  const { data } = await api.get(ENDPOINTS.PRODUCTS, { params });
  return data;
}