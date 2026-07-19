// validations/bank.validation.ts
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

/* =========================
   Create or edit bank info
========================= */

export const createBankSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,

      iban: z
        .string()
        .trim()
        .min(5, "IBAN is required.")
        .max(50, "IBAN must not exceed 50 characters."),

      bankName: z
        .string()
        .trim()
        .min(2, "Bank name must contain at least 2 characters.")
        .max(100, "Bank name must not exceed 100 characters."),

      name: z
        .string()
        .trim()
        .min(2, "Account holder name must contain at least 2 characters.")
        .max(100, "Account holder name must not exceed 100 characters."),
    })
    .strict(),
});

/* =========================
   Get bank info for admin
========================= */

export const getBankForAdminSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Get trader bank info
========================= */

export const getBankSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Show requested bank info
========================= */

export const showRequestedBankSchema = z.object({
  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Accept bank request
========================= */

export const acceptBankSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Reject bank request
========================= */

export const rejectBankSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema,
    })
    .strict(),
});