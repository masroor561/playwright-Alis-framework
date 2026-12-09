import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  BASE_URL: z.url(),
  API_URL: z.url(),
  TEST_USER_EMAIL: z.email(),
  TEST_USER_PASSWORD: z.string().min(1),
});

export const env = envSchema.parse(process.env);
