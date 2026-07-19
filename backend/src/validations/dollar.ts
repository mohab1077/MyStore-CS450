import { z } from "zod";


export const editPriceSchema = z.object({
  body: z
    .object({
      price: z.coerce
        .number()
        .min(1, "Dollar price must be at least 1.")
        .max(20, "Dollar price must not exceed 20."),
    })
    .strict(),
});