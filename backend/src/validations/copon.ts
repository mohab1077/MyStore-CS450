// validations/copon.validation.ts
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

const couponCodeSchema = z
  .string()
  .trim()
  .min(2, "Coupon code must contain at least 2 characters.")
  .max(30, "Coupon code must not exceed 30 characters.")
  .regex(
    /^[A-Za-z0-9_-]+$/,
    "Coupon code can contain only letters, numbers, underscores, and hyphens."
  );

/* =========================
   Create coupon
========================= */

export const createCoponSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,

      Code: couponCodeSchema,

      value: z.coerce
        .number()
        .positive("Coupon value must be greater than 0.")
        .max(100, "Coupon value must not exceed 100."),

      daysOfTheCopon: z.coerce
        .number()
        .int("Coupon days must be an integer.")
        .min(1, "Coupon duration must be at least 1 day.")
        .max(365, "Coupon duration must not exceed 365 days."),
    })
    .strict(),
});

/* =========================
   Delete coupon
========================= */

export const deleteCoponSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
      _id: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Show store coupons
========================= */

export const showCoponSchema = z.object({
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
   Validate coupon
========================= */

export const validCoponSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
      copon: couponCodeSchema,
    })
    .strict(),
});