// src/features/copon/api/coponKeys.ts

export const coponKeys = {
  all: ["copons"] as const,

  trader: () => [...coponKeys.all, "trader"] as const,

  traderList: (storeId: string, page: number) =>
    [...coponKeys.trader(), "list", storeId, page] as const,

  valid: (storeId: string, copon: string) =>
    [...coponKeys.all, "valid", storeId, copon] as const,
};