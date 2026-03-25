import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/getProducts";

export function useProducts(params?: Record<string, any>) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => getProducts(params),
  });
}