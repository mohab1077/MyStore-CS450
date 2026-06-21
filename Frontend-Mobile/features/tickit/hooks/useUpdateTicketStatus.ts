// src/features/ticket/hooks/useUpdateTicketStatus.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTicketStatus } from "../api/updateTicketStatus";
import { ticketKeys } from "../api/ticketKeys";

export function useUpdateTicketStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTicketStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ticketKeys.all });
    },
  });
}