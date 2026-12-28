import Fastify from 'fastify';
import { pool } from './config/db.js';
import { projectsRoutes } from './modules/projects/projects.routes.js';
import { servicesRoutes } from './modules/services/services.routes.js';

export function buildApp() {
  const fastify = Fastify({ logger: true });

  fastify.addHook('onClose', async () => {
    await pool.end();
  });

  fastify.register(projectsRoutes, { prefix: '/api' });
  fastify.register(servicesRoutes, { prefix: '/api' });

  return fastify;
}