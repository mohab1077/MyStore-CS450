// validations/order.validation.ts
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

const dateSchema = z
  .string()
  .trim()
  .min(1, "Date is required.")
  .refine(
    (value) => !Number.isNaN(new Date(value).getTime()),
    "Invalid date."
  );

const monthSchema = z.coerce
  .number()
  .int("Month must be an integer.")
  .min(1, "Month must be between 1 and 12.")
  .max(12, "Month must be between 1 and 12.");

const yearSchema = z.coerce
  .number()
  .int("Year must be an integer.")
  .min(2000, "Year must be 2000 or later.")
  .max(2100, "Year must not exceed 2100.");

const orderStatusSchema = z.enum(
  ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
  {
    message:
      "Order status must be Pending, Processing, Shipped, Delivered, or Cancelled.",
  }
);

/* =========================
   Show trader orders
========================= */

export const showTraderOrdersSchema = z.object({
  query: z
    .object({
      storeId: objectIdSchema,
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Update order status
========================= */

export const updateTraderOrderSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
      _id: objectIdSchema,
      orderStatus: orderStatusSchema,
    })
    .strict(),
});

/* =========================
   Show today's sales
========================= */

export const todaySalesSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Sales between two dates
========================= */

export const salesHistorySchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
      startDate: dateSchema,
      endDate: dateSchema,
    })
    .strict()
    .refine(
      (data) =>
        new Date(data.endDate).getTime() >=
        new Date(data.startDate).getTime(),
      {
        message: "End date must be after or equal to start date.",
        path: ["endDate"],
      }
    ),
});

/* =========================
   Monthly trader sales
========================= */

export const monthlySalesSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
      month: monthSchema,
      year: yearSchema,
    })
    .strict(),
});

/* =========================
   Create new order
========================= */

export const createOrderSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,

      method: z.enum(
        [ "stripe", "moamalat"],
        {
          message:
            "Payment method must be cash, stripe, moamalat",
        }
      ),

      copon: z
        .string()
        .trim()
        .max(30, "Coupon code must not exceed 30 characters.")
        .optional()
        .default(""),

      address: z
        .string()
        .trim()
        .min(1, "Shipping address is required.")
        .max(500, "Shipping address must not exceed 500 characters."),
    })
    .strict(),
});

/* =========================
   Cancel order
========================= */

export const cancelOrderSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema,
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Confirm order
========================= */

export const confirmOrderSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema,
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Show customer orders
========================= */

export const customerOrdersSchema = z.object({
  query: z
    .object({
      storeId: objectIdSchema,
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Admin sales history
========================= */

export const adminSalesHistorySchema = z.object({
  body: z
    .object({
      startDate: dateSchema,
      endDate: dateSchema,
    })
    .strict()
    .refine(
      (data) =>
        new Date(data.endDate).getTime() >=
        new Date(data.startDate).getTime(),
      {
        message: "End date must be after or equal to start date.",
        path: ["endDate"],
      }
    ),
});

/* =========================
   Admin monthly sales
========================= */

export const adminMonthlySalesSchema = z.object({
  body: z
    .object({
      month: monthSchema,
      year: yearSchema,
    })
    .strict(),
});

/* =========================
   Show refund requests
========================= */

export const getRefundSchema = z.object({
  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Complete refund
========================= */

export const completeRefundSchema = z.object({
  body: z
    .object({
      id: objectIdSchema,
    })
    .strict(),
});