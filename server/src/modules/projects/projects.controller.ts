import type { FastifyReply, FastifyRequest } from 'fastify';
import { ProjectsService } from './projects.service.js';
import type { ProjectParams } from './projects.types.js';

export async function listProjectsHandler(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const service = new ProjectsService(request.server.db);
  const projects = await service.list();
  return reply.send({ data: projects });
}

export async function getProjectHandler(
  request: FastifyRequest<{ Params: ProjectParams }>,
  reply: FastifyReply
) {
  const service = new ProjectsService(request.server.db);
  const project = await service.getByIdOrSlug(request.params.idOrSlug);

  if (!project) {
    return reply.code(404).send({ message: 'Project not found' });
  }

  return reply.send({ data: project });
}