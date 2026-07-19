// validations/contact.validation.ts
import { z } from "zod";

/* =========================
   Update company contacts
========================= */

export const editContactSchema = z.object({
    body: z
        .object({

            number: z
                .string()
                .trim()
                .regex(
                    /^09[1-4]\d{7}$/,
                    "Phone number must be a valid Libyan number (091-094) with 10 digits."
                ),

            email: z
                .string()
                .trim()
                .email("Invalid email address.")
                .max(100, "Email must not exceed 100 characters."),
        })
        .strict(),
});