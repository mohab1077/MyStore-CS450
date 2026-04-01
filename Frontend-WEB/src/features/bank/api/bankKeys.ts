// src/features/bank/api/bankKeys.ts

export const bankKeys = {
  all: ["bank"] as const,

  trader: () => [...bankKeys.all, "trader"] as const,
  traderOne: (storeId: string) => [...bankKeys.trader(), storeId] as const,

  admin: () => [...bankKeys.all, "admin"] as const,
  adminOne: (_id: string) => [...bankKeys.admin(), "one", _id] as const,
  adminRequests: (page: number) => [...bankKeys.admin(), "requests", page] as const,
};