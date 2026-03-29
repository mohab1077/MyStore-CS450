// src/features/ticket/api/createTicket.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { CreateTicketInput } from "../types/ticket.types";

export async function createTicket(body: CreateTicketInput) {
  const { data } = await api.post(
    ENDPOINTS.ticket.CREATE_TICKET,
    body
  );
  return data;
}