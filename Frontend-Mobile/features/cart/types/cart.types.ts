// src/features/cart/types/cart.types.ts

export type AddCartInput = {
  _id: string;
  storeId: string;
};

export type EditCartInput = {
  _id: string;
  storeId: string;
  quatity: number;
};

export type DeleteCartInput = {
  _id: string;
  storeId: string;
};

export type GetCartInput = {
  storeId: string;
};