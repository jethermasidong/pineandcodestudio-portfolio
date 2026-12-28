import type { Pool } from 'pg';
import type { ServiceItem } from './services.types.js';

export class ServicesService {
  constructor(private readonly db: Pool) {}

  async list(): Promise<ServiceItem[]> {
    const result = await this.db.query<ServiceItem>(
      `
      SELECT *
      FROM services
      ORDER BY created_at ASC
      `
    );

    return result.rows;
  }

  async getByIdOrSlug(idOrSlug: string): Promise<ServiceItem | null> {
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);

    const result = await this.db.query<ServiceItem>(
      isUuid
        ? 'SELECT * FROM services WHERE id = $1 LIMIT 1'
        : 'SELECT * FROM services WHERE slug = $1 LIMIT 1',
      [idOrSlug]
    );

    return result.rows[0] ?? null;
  }
}