// src/features/customer/types/customer.types.ts

export type AddressItem = {
  name: string;        // مثلا: "Home"
  googleMapLink: string; // رابط Google Maps
};

export type GetCustomersInput = {
  storeId: string;
  page?: number;
};

export type GetCustomerOrdersInput = {
  storeId: string;
  _id: string;
  page?: number;
};

export type GetMyOrdersInput = {
  page?: number;
};

export type RegisterCustomerInput = {
  email: string;
  password: string;
  phone: string;
  name: string;
  storeId: string;
};

export type LoginCustomerInput = {
  email: string;
  password: string;
  storeId: string;
};

export type EditCustomerInfoInput = {
  name: string;
  email: string;
  phone: string;
  addresses?: AddressItem[];
};

export type SendCustomerCodeInput = {
  email: string;
  storeId: string;
};

export type ConfirmCustomerCodeInput = {
  code: string;
  email: string;
  storeId: string;
  password: string;
};

export type ChangeCustomerPasswordInput = {
  password: string;
};