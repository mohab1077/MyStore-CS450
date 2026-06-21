// src/features/ticket/api/getTickets.ts
import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { GetTicketsParams } from "../types/ticket.types";

export async function getTickets(params: GetTicketsParams) {
  const { data } = await api.get(ENDPOINTS.ticket.GET_TICKETS, {
    params,
  });
  return data;
}