import type { APIRequestContext } from '@playwright/test';
import { z } from 'zod';
import { env } from '../config/env';

const loginSchema = z.object({ access_token: z.string() });
const favoritesSchema = z.array(z.object({ id: z.union([z.string(), z.number()]) }));

export class FavoritesApi {
  private token?: string;

  constructor(private readonly request: APIRequestContext) {}

  private async headers() {
    if (!this.token) {
      const response = await this.request.post(`${env.API_URL}/users/login`, {
        data: { email: env.TEST_USER_EMAIL, password: env.TEST_USER_PASSWORD },
      });
      if (!response.ok()) throw new Error(`Login failed with status ${response.status()}`);
      this.token = loginSchema.parse(await response.json()).access_token;
    }
    return { Authorization: `Bearer ${this.token}` };
  }

  /** Removes all favorites of the test user, so the test starts clean. */
  async clear(): Promise<void> {
    const headers = await this.headers();
    const response = await this.request.get(`${env.API_URL}/favorites`, { headers });
    for (const favorite of favoritesSchema.parse(await response.json())) {
      await this.request.delete(`${env.API_URL}/favorites/${favorite.id}`, { headers });
    }
  }

  async add(productId: string): Promise<void> {
    const response = await this.request.post(`${env.API_URL}/favorites`, {
      headers: await this.headers(),
      data: { product_id: productId },
    });
    if (!response.ok()) {
      throw new Error(`POST /favorites failed: ${response.status()} ${await response.text()}`);
    }
  }
}