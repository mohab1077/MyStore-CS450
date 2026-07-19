// validations/customer.validation.ts
import { z } from "zod";

const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid ID.");

const pageSchema = z.coerce
  .number()
  .int("Page must be an integer.")
  .min(1, "Page must be at least 1.")
  .default(1);

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Invalid email address.")
  .max(200, "Email must not exceed 200 characters.");

const passwordSchema = z
  .string()
  .min(8, "Password must contain at least 8 characters.")
  .max(100, "Password must not exceed 100 characters.");

const phoneSchema = z
  .string()
  .trim()
  .regex(
    /^09[1-4]\d{7}$/,
    "Phone number must be a valid Libyan number from 091 to 094 with 10 digits."
  );

const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must contain at least 2 characters.")
  .max(100, "Name must not exceed 100 characters.");

const addressSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Address name is required.")
      .max(50, "Address name must not exceed 50 characters."),

    googleMapLink: z
      .string()
      .trim()
      .url("Invalid Google Maps link.")
      .max(500, "Google Maps link must not exceed 500 characters."),
  })
  .strict();

/* =========================
   Show shop customers
========================= */

export const getCustomersSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
    })
    .strict(),

  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Show customer orders
========================= */

export const getCustomerOrdersSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
      _id: objectIdSchema, // Customer ID
    })
    .strict(),

  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Show my orders
========================= */

export const getMyOrdersSchema = z.object({
  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Customer signup
========================= */

export const signupCustomerSchema = z.object({
  body: z
    .object({
      email: emailSchema,
      password: passwordSchema,
      phone: phoneSchema,
      name: nameSchema,
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Customer login
========================= */

export const loginCustomerSchema = z.object({
  body: z
    .object({
      email: emailSchema,
      password: z
        .string()
        .min(1, "Password is required.")
        .max(100, "Password must not exceed 100 characters."),

      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Update customer info
========================= */

export const updateCustomerInfoSchema = z.object({
  body: z
    .object({
      name: nameSchema,
      email: emailSchema,
      phone: phoneSchema,

      addresses: z
        .array(addressSchema)
        .max(10, "You can add a maximum of 10 addresses.")
        .default([]),
    })
    .strict(),
});

/* =========================
   Send reset code
========================= */

export const sendCustomerCodeSchema = z.object({
  body: z
    .object({
      email: emailSchema,
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Confirm reset code
========================= */

export const confirmCustomerCodeSchema = z.object({
  body: z
    .object({
      code: z.coerce
        .string()
        .trim()
        .regex(/^\d{6}$/, "Code must contain exactly 6 digits."),

      email: emailSchema,
      storeId: objectIdSchema,
      password: passwordSchema,
    })
    .strict(),
});

/* =========================
   Change customer password
========================= */

export const changeCustomerPasswordSchema = z.object({
  body: z
    .object({
      password: passwordSchema,
    })
    .strict(),
});