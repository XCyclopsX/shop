import { z } from "zod";

export const slugSchema = z
  .string()
  .min(2)
  .max(100)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug can only contain lowercase letters, numbers, and single dashes",
  );

export const priceSchema = z
  .string()
  .regex(/^\d+(\.\d{1,2})?$/, "Price must be a number with up to 2 decimal places")
  .refine((value) => Number(value) > 0, "Price must be greater than 0");
