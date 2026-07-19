// validations/user.validation.ts

import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Invalid email address.")
  .max(100, "Email must not exceed 100 characters.");

const passwordSchema = z
  .string()
  .min(8, "Password must contain at least 8 characters.")
  .max(100, "Password must not exceed 100 characters.");

const loginPasswordSchema = z
  .string()
  .min(1, "Password is required.")
  .max(100, "Password must not exceed 100 characters.");

const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must contain at least 2 characters.")
  .max(100, "Name must not exceed 100 characters.");

const phoneSchema = z
  .string()
  .trim()
  .regex(
    /^09[1-4]\d{7}$/,
    "Phone number must be a valid Libyan number from 091 to 094."
  );

const codeSchema = z.coerce
  .string()
  .trim()
  .regex(/^\d{6}$/, "Code must contain exactly 6 digits.");

/* =========================
   Login
========================= */

export const loginUserSchema = z.object({
  body: z
    .object({
      email: emailSchema,
      password: loginPasswordSchema,
    })
    .strict(),
});

/* =========================
   Signup
========================= */

export const signupUserSchema = z.object({
  body: z
    .object({
      email: emailSchema,
      password: passwordSchema,
      phone: phoneSchema,
      name: nameSchema,
    })
    .strict(),
});

/* =========================
   Send reset code
========================= */

export const sendUserCodeSchema = z.object({
  body: z
    .object({
      email: emailSchema,
    })
    .strict(),
});

/* =========================
   Confirm reset code
========================= */

export const confirmUserCodeSchema = z.object({
  body: z
    .object({
      code: codeSchema,
      email: emailSchema,
    })
    .strict(),
});

/* =========================
   Change password after code
========================= */

export const changeUserPasswordSchema = z.object({
  body: z
    .object({
      password: passwordSchema,
    })
    .strict(),
});

/* =========================
   Change password using old password
========================= */

export const changeUserPasswordWithOldSchema = z
  .object({
    body: z
      .object({
        oldpassword: loginPasswordSchema,
        password: passwordSchema,
      })
      .strict(),
  })
  .refine(
    (data) => data.body.password !== data.body.oldpassword,
    {
      message: "New password must be different from old password.",
      path: ["body", "password"],
    }
  );

/* =========================
   Update user info
========================= */

export const updateUserInfoSchema = z.object({
  body: z
    .object({
      name: nameSchema,
      email: emailSchema,
      phone: phoneSchema,
    })
    .strict(),
});