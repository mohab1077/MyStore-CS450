// src/features/user/types/user.types.ts

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  email: string;
  password: string;
  phone: string;
  name: string;
};

export type SendCodeInput = {
  email: string;
};

export type ConfirmCodeInput = {
  email: string;
  code: string;
};

export type ChangePasswordInput = {
  password: string;
};

export type EditInfoInput = {
  name: string;
  email: string;
  phone: string;
};

export type UserInfo = {
  
  name: string;
  email: string;
  phone: string;
};

export type ChangePasswordInput2 = {
  oldpassword: string;
  password: string;
};