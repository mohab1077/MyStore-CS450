// validations/product.validation.ts
import { z } from "zod";

const attributeSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Attribute name is required.")
    .max(50, "Attribute name must not exceed 50 characters."),

  value: z
    .string()
    .trim()
    .min(1, "Attribute value is required.")
    .max(50, "Attribute value must not exceed 50 characters."),
});

export const createProductSchema = z.object({
  body: z
    .object({
      id: z
        .string()
        .trim()
        .regex(/^[0-9a-fA-F]{24}$/, "Invalid shop ID."),

      name: z
        .string()
        .trim()
        .min(2, "Product name must contain at least 2 characters.")
        .max(100, "Product name must not exceed 100 characters.")
        .transform((value) =>
          value
            .toLowerCase()
            .split(/\s+/)
            .map(
              (word) => word.charAt(0).toUpperCase() + word.slice(1)
            )
            .join(" ")
        ),

      price: z.coerce
        .number()
        .positive("Price must be greater than 0.")
        .max(1_000_000, "Price is too large."),

      description: z
        .string()
        .trim()
        .max(1000, "Description must not exceed 1000 characters.")
        .default(""),

      imgs: z
        .array(
          z
            .string()
            .trim()
            .min(1, "Image path cannot be empty.")
        )
        .max(10, "You can upload a maximum of 10 images.")
        .default([]),

      attributes: z
        .array(attributeSchema)
        .max(6, "You can add a maximum of 6 attributes.")
        .default([]),

      stock: z.coerce
        .number()
        .int("Stock must be an integer.")
        .min(0, "Stock cannot be negative.")
        .max(1_000_000, "Stock is too large."),

      category: z
        .string()
        .trim()
        .min(1, "Category is required.")
        .max(100, "Category must not exceed 100 characters."),
    })
    .strict(),
});



// validations/product.validation.ts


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
  .min(1, "Website ID is required.")
  .max(100, "Website ID must not exceed 100 characters.");

const categorySchema = z
  .string()
  .trim()
  .min(1, "Category is required.")
  .max(100, "Category must not exceed 100 characters.");

const searchQuerySchema = z
  .string()
  .trim()
  .min(1, "Search query is required.")
  .max(100, "Search query must not exceed 100 characters.");



/* =========================
   Edit product
========================= */

export const editProductSchema = z.object({
  body: z
    .object({
      // Product ID
      id: objectIdSchema,

      // Shop ID
      _id: objectIdSchema,

      name: z
        .string()
        .trim()
        .min(2, "Product name must contain at least 2 characters.")
        .max(100, "Product name must not exceed 100 characters."),

      price: z.coerce
        .number()
        .positive("Price must be greater than 0.")
        .max(1_000_000, "Price is too large."),

      description: z
        .string()
        .trim()
        .max(1000, "Description must not exceed 1000 characters.")
        .default(""),

      imgs: z
        .array(
          z.string().trim().min(1, "Image path cannot be empty.")
        )
        .max(10, "You can upload a maximum of 10 images.")
        .default([]),

      attributes: z
        .array(attributeSchema)
        .max(6, "You can add a maximum of 6 attributes.")
        .default([]),

      stock: z.coerce
        .number()
        .int("Stock must be an integer.")
        .min(0, "Stock cannot be negative.")
        .max(1_000_000, "Stock is too large."),

      category: categorySchema,

      statuss: z.enum(["active", "hidden"], {
        message: "Status must be either active or hidden.",
      }),
    })
    .strict(),
});

/* =========================
   Delete product
========================= */

export const deleteProductSchema = z.object({
  body: z
    .object({
      // Product ID
      id: objectIdSchema,

      // Shop ID
      _id: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Public products
========================= */

export const getProductsSchema = z.object({
  query: z
    .object({
      websiteId: websiteIdSchema,
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Public products by category
========================= */

export const getProductsByCategorySchema = z.object({
  query: z
    .object({
      websiteId: websiteIdSchema,
      category: categorySchema,
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Public limited search
========================= */

export const searchProductsSchema = z.object({
  query: z
    .object({
      q: searchQuerySchema,
      websiteId: websiteIdSchema,
    })
    .strict(),
});

/* =========================
   Public full search
========================= */

export const searchAllProductsSchema = z.object({
  query: z
    .object({
      q: searchQuerySchema,
      websiteId: websiteIdSchema,
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Trader products
========================= */

export const getTraderProductsSchema = z.object({
  query: z
    .object({
      storeID: objectIdSchema,
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Trader products by category
========================= */

export const getTraderProductsByCategorySchema = z.object({
  query: z
    .object({
      storeID: objectIdSchema,
      category: categorySchema,
      page: pageSchema,
    })
    .strict(),
});

/* =========================
   Trader limited search
========================= */

export const searchTraderProductsSchema = z.object({
  query: z
    .object({
      q: searchQuerySchema,
      storeID: objectIdSchema,
    })
    .strict(),
});

/* =========================
   Trader full search
========================= */

export const searchAllTraderProductsSchema = z.object({
  query: z
    .object({
      q: searchQuerySchema,
      storeID: objectIdSchema,
      page: pageSchema,
    })
    .strict(),
});