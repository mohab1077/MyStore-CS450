// src/features/ticket/api/updateTicketStatus.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { UpdateTicketStatusInput } from "../types/ticket.types";

export async function updateTicketStatus(body: UpdateTicketStatusInput) {
  const { data } = await api.post(
    ENDPOINTS.ticket.UPDATE_STATUS,
    body
  );
  return data;
}