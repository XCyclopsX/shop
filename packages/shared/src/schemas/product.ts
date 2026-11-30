import { z } from "zod";
import { priceSchema, slugSchema } from "./common.js";

export const productVariantSchema = z.object({
  id: z.string(),
  sku: z
    .string()
    .regex(
      /^[A-Z0-9]+(?:-[A-Z0-9]+)*$/,
      "SKU can only contain uppercase letters, numbers, and single dashes",
    ),
  name: z.string().trim().min(1).max(100),
  price: priceSchema,
  stock: z.int().min(0),
});

export type ProductVariant = z.infer<typeof productVariantSchema>;

export const productImageSchema = z.object({
  id: z.string(),
  url: z.url(),
  alt: z.string().trim().max(200),
  position: z.int().min(0),
});

export type ProductImage = z.infer<typeof productImageSchema>;

export const productSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(2).max(150),
  slug: slugSchema,
  description: z.string().trim().max(5000),
  brand: z.string().trim().min(1).max(50),
  categoryId: z.string(),
  isActive: z.boolean(),
  variants: z.array(productVariantSchema).min(1),
  images: z.array(productImageSchema),
});

export type Product = z.infer<typeof productSchema>;
