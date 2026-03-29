import { useMutation } from "@tanstack/react-query";
import { requestDomain } from "../api/requestDomain";

export function useRequestDomain() {
  return useMutation({
    mutationFn: requestDomain,
  });
}