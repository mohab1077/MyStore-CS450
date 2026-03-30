// src/features/invoice/types/invoice.types.ts

export type GetTraderInvoicesInput = {
  storeId: string;
  page?: number;
};

export type GetAdminInvoicesInput = {
  page?: number;
};

export type SearchLimitInvoicesInput = {
  q: string;
};

export type SearchTotalInvoicesInput = {
  q: string;
  page?: number;
};