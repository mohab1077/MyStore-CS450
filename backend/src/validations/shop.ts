// validations/shop.validation.ts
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

const websiteIdSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Website ID must contain at least 3 characters.")
  .max(40, "Website ID must not exceed 40 characters.")
  .regex(
    /^[a-z0-9-]+$/,
    "Website ID can contain only lowercase letters, numbers, and hyphens."
  );

const shopNameSchema = z
  .string()
  .trim()
  .min(2, "Shop name must contain at least 2 characters.")
  .max(80, "Shop name must not exceed 80 characters.");

const shopNumberSchema = z
  .string()
  .trim()
  .regex(
    /^09[1-4]\d{7}$/,
    "Shop number must be a valid Libyan phone number from 091 to 094."
  );

const searchSchema = z
  .string()
  .trim()
  .min(1, "Search query is required.")
  .max(100, "Search query must not exceed 100 characters.");

const colorSchema = z
  .string()
  .trim()
  .regex(
    /^#[0-9A-Fa-f]{6}$/,
    "Color must be a valid HEX color such as #FFFFFF."
  );

const paymentSchema = z.enum(
  ["stripe", "moamalat"],
  {
    message:
      "Payment method must be stripe, moamalat.",
  }
);

const lyPayInfoSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Account holder name must contain at least 2 characters.")
      .max(100, "Account holder name must not exceed 100 characters."),

    BankName: z
      .string()
      .trim()
      .min(2, "Bank name must contain at least 2 characters.")
      .max(100, "Bank name must not exceed 100 characters."),

    Iban: z
      .string()
      .trim()
      .min(5, "IBAN must contain at least 5 characters.")
      .max(50, "IBAN must not exceed 50 characters."),
  })
  .strict();

/* =========================
   Create shop
========================= */

export const createShopSchema = z.object({
  body: z
    .object({
      websiteId: websiteIdSchema,
      ShopName: shopNameSchema,
      shopNumber: shopNumberSchema,
    })
    .strict(),
});

/* =========================
   Find shop
========================= */

export const findShopSchema = z.object({
  body: z
    .object({
      websiteId: websiteIdSchema,
    })
    .strict(),
});

/* =========================
   Get shop info
========================= */

export const getShopInfoSchema = z.object({
  query: z
    .object({
      id: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Edit shop
========================= */

export const editShopSchema = z.object({
  body: z
    .object({
      id: objectIdSchema,

      ShopName: shopNameSchema,

      logo: z
        .string()
        .trim()
        .max(500, "Logo path must not exceed 500 characters.")
        .default(""),

      description: z
        .string()
        .trim()
        .max(500, "Description must not exceed 500 characters.")
        .default(""),

      shopNumber: shopNumberSchema,

      defaultCurrency: z.enum(["LYD", "USD"], {
        message: "Default currency must be LYD or USD.",
      }),

      LyPayInfo: lyPayInfoSchema.optional(),
    })
    .strict(),
});

/* =========================
   Get categories
========================= */

export const getShopCategorySchema = z.object({
  query: z
    .object({
      id: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Edit categories
========================= */

export const editShopCategorySchema = z.object({
  body: z
    .object({
      id: objectIdSchema,

      categorys: z
        .array(
          z
            .string()
            .trim()
            .min(1, "Category name cannot be empty.")
            .max(50, "Category name must not exceed 50 characters.")
        )
        .max(20, "You can add a maximum of 20 categories.")
        .refine(
          (categories) =>
            new Set(categories.map((category) => category.toLowerCase()))
              .size === categories.length,
          "Category names must not be duplicated."
        ),
    })
    .strict(),
});

/* =========================
   Request domain
========================= */

export const requestDomainSchema = z.object({
  body: z
    .object({
      id: objectIdSchema,

      domain: z
        .string()
        .trim()
        .toLowerCase()
        .min(4, "Domain is required.")
        .max(253, "Domain must not exceed 253 characters.")
        .regex(
          /^(?!:\/\/)([a-z0-9-]+\.)+[a-z]{2,}$/,
          "Domain must be valid, such as example.com."
        ),
    })
    .strict(),
});

/* =========================
   Show domain requests
========================= */

export const showDomainRequestsSchema = z.object({
  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Accept domain
========================= */

export const acceptDomainSchema = z.object({
  body: z
    .object({
      id: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Reject domain
========================= */

export const rejectDomainSchema = z.object({
  body: z
    .object({
      id: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Show shop balance
========================= */

export const showBalanceSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Update shop payments
========================= */

export const updatePaymentsSchema = z.object({
  body: z
    .object({
      storeId: objectIdSchema,

      payments: z
        .array(paymentSchema)
        .min(1, "At least one payment method is required.")
        .max(5, "A maximum of 5 payment methods is allowed.")
        .refine(
          (payments) => new Set(payments).size === payments.length,
          "Payment methods must not be duplicated."
        ),
    })
    .strict(),
});

/* =========================
   Get shop payments
========================= */

export const getPaymentsSchema = z.object({
  query: z
    .object({
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Show all shops
========================= */

export const showAllShopsSchema = z.object({
  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Show shops requiring bills
========================= */

export const showShopBillsSchema = z.object({
  query: z
    .object({
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Limited shop search
========================= */

export const searchShopSchema = z.object({
  query: z
    .object({
      q: searchSchema,
    })
    .strict(),
});

/* =========================
   Full shop search
========================= */

export const searchAllShopsSchema = z.object({
  query: z
    .object({
      q: searchSchema,
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Change shop status
========================= */

export const updateShopStatusSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema,

      Status: z.enum(["active", "banned"], {
        message: "Shop status must be active or banned.",
      }),
    })
    .strict(),
});

/* =========================
   Update shop balance/create invoice
========================= */

export const updateShopBillSchema = z.object({
  body: z
    .object({
      _id: objectIdSchema,

      amount: z.coerce
        .number()
        .positive("Amount must be greater than 0.")
        .max(1_000_000, "Amount must not exceed 1,000,000."),
    })
    .strict(),
});

/* =========================
   Get theme
========================= */

export const getThemeSchema = z.object({
  query: z
    .object({
      storeId: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Update theme
========================= */

export const updateThemeSchema = z.object({
  query: z
    .object({
      storeId: objectIdSchema,
      bgColor: colorSchema,
      btColor: colorSchema,
    })
    .strict(),
});

/* =========================
   Public website information
========================= */

export const getWebsiteSchema = z.object({
  query: z
    .object({
      websiteId: websiteIdSchema,
    })
    .strict(),
});