// src/features/ticket/types/ticket.types.ts

export type GetTicketsParams = {
  page?: number;
};

export type CreateTicketInput = {
  storeId: string;
  subject: string;
  decription: string;
  email: string;
  number: string;
};

export type UpdateTicketStatusInput = {
  _id: string;
};

export type Ticket = {
  _id: string;
  subject: string;
  decription: string;
  email: string;
  number: string;
  status?: string;
};