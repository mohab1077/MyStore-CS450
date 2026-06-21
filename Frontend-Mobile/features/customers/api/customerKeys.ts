// src/features/customer/api/customerKeys.ts

export const customerKeys = {
  all: ["customers"] as const,

  trader: () => [...customerKeys.all, "trader"] as const,

  traderList: (storeId: string, page: number) =>
    [...customerKeys.trader(), "list", storeId, page] as const,

  traderCustomerOrders: (storeId: string, customerId: string, page: number) =>
    [...customerKeys.trader(), "orders", storeId, customerId, page] as const,

  auth: () => [...customerKeys.all, "auth"] as const,

  me: () => [...customerKeys.all, "me"] as const,
  myInfo: () => [...customerKeys.me(), "info"] as const,
  myOrders: (page: number) => [...customerKeys.me(), "orders", page] as const,
};