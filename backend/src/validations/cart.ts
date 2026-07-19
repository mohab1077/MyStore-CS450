// validations/cart.validation.ts
import { z } from "zod";

const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid ID.");

/* =========================
   Add to cart
========================= */

export const addCartSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema, // Product ID

      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Edit cart quantity
========================= */

export const editCartSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema, // Product ID

      storeId: objectIdSchema,

      quatity: z.coerce
        .number()
        .int("Quantity must be an integer.")
        .min(1, "Quantity must be at least 1.")
        .max(1000, "Quantity is too large."),
    })
    .strict(),
});

/* =========================
   Delete from cart
========================= */

export const deleteCartSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema, // Product ID

      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Show cart
========================= */

export const showCartSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
    })
    .strict(),
});