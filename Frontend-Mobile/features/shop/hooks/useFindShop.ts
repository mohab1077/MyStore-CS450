import { useMutation } from "@tanstack/react-query";
import { findShop } from "../api/findShop";

export function useFindShop() {
  return useMutation({
    mutationFn: findShop,
  });
}