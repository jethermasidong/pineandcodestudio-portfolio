import type { Pool } from 'pg';
import type { Project } from './projects.types.js';

export class ProjectsService {
  constructor(private readonly db: Pool) {}

  async list(): Promise<Project[]> {
    const result = await this.db.query<Project>(
      `
      SELECT *
      FROM projects
      ORDER BY created_at DESC
      `
    );

    return result.rows;
  }

  async getByIdOrSlug(idOrSlug: string): Promise<Project | null> {
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);

    const result = await this.db.query<Project>(
      isUuid
        ? 'SELECT * FROM projects WHERE id = $1 LIMIT 1'
        : 'SELECT * FROM projects WHERE slug = $1 LIMIT 1',
      [idOrSlug]
    );

    return result.rows[0] ?? null;
  }
}