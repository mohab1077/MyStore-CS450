import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
type CreateProductInput = {
  name: string;
  price: number;
  stock: number;
};
export async function createProduct(body: CreateProductInput) {
  const { data } = await api.post(ENDPOINTS.PRODUCTS, body);
  return data;
}