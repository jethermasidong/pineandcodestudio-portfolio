import type { FastifyReply, FastifyRequest } from 'fastify';
import { ServicesService } from './services.service.js';
import type { ServiceParams } from './services.types.js';

export async function listServicesHandler(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const service = new ServicesService(request.server.db);
  const services = await service.list();
  return reply.send({ data: services });
}

export async function getServiceHandler(
  request: FastifyRequest<{ Params: ServiceParams }>,
  reply: FastifyReply
) {
  const service = new ServicesService(request.server.db);
  const item = await service.getByIdOrSlug(request.params.idOrSlug);

  if (!item) {
    return reply.code(404).send({ message: 'Service not found' });
  }

  return reply.send({ data: item });
}