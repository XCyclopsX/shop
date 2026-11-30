import { z } from "zod";
import { slugSchema } from "./common.js";

export const categorySchema = z.object({
  id: z.string(),
  name: z.string().trim().min(2).max(50),
  slug: slugSchema,
  description: z.string().max(500).optional(),
});

export type Category = z.infer<typeof categorySchema>;
