// src/features/copon/types/copon.types.ts

export type CreateCoponInput = {
  storeId: string;
  Code: string;
  value: number;
  daysOfTheCopon: number;
};

export type DeleteCoponInput = {
  storeId: string;
  _id: string;
};

export type ShowCoponsInput = {
  storeId: string;
  page?: number;
};

export type ValidCoponInput = {
  storeId: string;
  copon: string;
};