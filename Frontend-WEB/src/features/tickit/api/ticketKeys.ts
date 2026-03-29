// src/features/ticket/api/ticketKeys.ts

export const ticketKeys = {
  all: ["tickets"] as const,
  list: (page: number) => [...ticketKeys.all, "list", page] as const,
};