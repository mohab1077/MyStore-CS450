// src/features/invoice/api/invoiceKeys.ts

export const invoiceKeys = {
  all: ["invoices"] as const,

  trader: () => [...invoiceKeys.all, "trader"] as const,
  traderList: (storeId: string, page: number) =>
    [...invoiceKeys.trader(), "list", storeId, page] as const,

  admin: () => [...invoiceKeys.all, "admin"] as const,
  adminList: (page: number) =>
    [...invoiceKeys.admin(), "list", page] as const,

  limitSearch: (q: string) =>
    [...invoiceKeys.admin(), "limit-search", q] as const,

  totalSearch: (q: string, page: number) =>
    [...invoiceKeys.admin(), "total-search", q, page] as const,
};