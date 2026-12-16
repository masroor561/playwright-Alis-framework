import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { z } from 'zod';

/** Reads a JSON file from src/data and checks it against a zod schema. */
export function loadData<T extends z.ZodType>(fileName: string, schema: T): z.infer<T> {
  const raw = readFileSync(join(__dirname, fileName), 'utf-8');
  return schema.parse(JSON.parse(raw));
}