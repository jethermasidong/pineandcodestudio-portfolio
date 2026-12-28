import type { FastifyInstance } from 'fastify';
import { getProjectHandler, listProjectsHandler } from './projects.controller.js';

export async function projectsRoutes(fastify: FastifyInstance) {
  fastify.get('/projects', listProjectsHandler);
  fastify.get('/projects/:idOrSlug', getProjectHandler);
}