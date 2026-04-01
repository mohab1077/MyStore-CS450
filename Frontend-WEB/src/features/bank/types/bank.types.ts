// src/features/bank/types/bank.types.ts

export type CreateBankInput = {
  storeId: string;
  iban: string;
  bankName: string;
  name: string;
};

export type GetBankInput = {
  storeId: string;
};

export type GetBankAdminInput = {
  _id: string;
};

export type ShowBankRequestsInput = {
  page?: number;
};

export type AcceptBankInput = {
  _id: string;
};

export type RejectBankInput = {
  _id: string;
};