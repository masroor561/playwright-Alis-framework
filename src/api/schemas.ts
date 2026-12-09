import { z } from 'zod';

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
});

export const productPageSchema = z.object({
  data: z.array(productSchema),
  total: z.number(),
  last_page: z.number(),
});

export type Product = z.infer<typeof productSchema>;