export const refundKeys = {
  all: ["refunds"] as const,
  list: (page: number) => [...refundKeys.all, page] as const,
};