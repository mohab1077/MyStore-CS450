// validations/ticket.validation.ts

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
  .max(100, "Email must not exceed 100 characters.");

const phoneSchema = z
  .string()
  .trim()
  .regex(
    /^09[1-4]\d{7}$/,
    "Phone number must be a valid Libyan number from 091 to 094."
  );

/* =========================
   Show tickets
========================= */

export const showTicketsSchema = z.object({
  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Create ticket
========================= */

export const createTicketSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,

      subject: z
        .string()
        .trim()
        .min(3, "Subject must contain at least 3 characters.")
        .max(100, "Subject must not exceed 100 characters."),

      decription: z
        .string()
        .trim()
        .min(10, "Description must contain at least 10 characters.")
        .max(1000, "Description must not exceed 1000 characters."),

      email: emailSchema,

      number: phoneSchema,
    })
    .strict(),
});

/* =========================
   Complete ticket
========================= */

export const completeTicketSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema,
    })
    .strict(),
});