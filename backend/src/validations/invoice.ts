// validations/invoice.validation.ts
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

const searchSchema = z
  .string()
  .trim()
  .min(1, "Search query is required.")
  .max(100, "Search query must not exceed 100 characters.");

/* =========================
   Trader invoices
========================= */

export const showInvoiceSchema = z.object({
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
   Show all invoices (Admin)
========================= */

export const showAllInvoicesSchema = z.object({
  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Invoice search (limit)
========================= */

export const limitSearchInvoiceSchema = z.object({
  query: z
    .object({
      q: searchSchema,
    })
    .strict(),
});

/* =========================
   Invoice search (all)
========================= */

export const totalSearchInvoiceSchema = z.object({
  query: z
    .object({
      q: searchSchema,
      page: pageSchema,
    })
    .strict(),
});