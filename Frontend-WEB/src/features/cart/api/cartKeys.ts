// src/features/cart/api/cartKeys.ts

export const cartKeys = {
  all: ["cart"] as const,

  one: (storeId: string) => [...cartKeys.all, storeId] as const,
};