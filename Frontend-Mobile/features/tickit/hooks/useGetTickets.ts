// src/features/ticket/hooks/useGetTickets.ts
import { useQuery } from "@tanstack/react-query";
import { getTickets } from "../api/getTickets";
import { ticketKeys } from "../api/ticketKeys";

export function useGetTickets(page: number) {
  return useQuery({
    queryKey: ticketKeys.list(page),
    queryFn: () => getTickets({ page }),
  });
}