import type { APIRequestContext } from '@playwright/test';
import { env } from '../config/env';
import { productPageSchema } from './schemas';

export class ProductsApi {
  constructor(private readonly request: APIRequestContext) {}

  async list(params: { page?: number; sort?: string } = {}) {
  const url = `${env.API_URL}/products`;
  const response = await this.request.get(url, { params });
  if (!response.ok()) {
    throw new Error(`GET ${response.url()} failed with status ${response.status()}`);
  }
  return productPageSchema.parse(await response.json());
}
}