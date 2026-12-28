import type { FastifyInstance } from 'fastify';
import { getServiceHandler, listServicesHandler } from './services.controller.js';

export async function servicesRoutes(fastify: FastifyInstance) {
  fastify.get('/services', listServicesHandler);
  fastify.get('/services/:idOrSlug', getServiceHandler);
}