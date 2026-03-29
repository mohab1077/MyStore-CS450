import { useMutation } from "@tanstack/react-query";
import { getBalance } from "../api/getBalance";

export function useGetBalance() {
  return useMutation({
    mutationFn: getBalance,
  });
}