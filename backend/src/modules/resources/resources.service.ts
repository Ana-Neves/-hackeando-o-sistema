import { ResourceType } from '@prisma/client';
import prisma from '../../config/prisma';

interface ResourceFilters {
  type?: ResourceType;
  category?: string;
  state?: string;
  search?: string;
  featured?: boolean;
  online?: boolean;
}

export class ResourcesService {
  public async getResources(filters: ResourceFilters = {}) {
    const { type, category, state, search, featured, online } = filters;
    const where: any = {};

    if (type) where.type = type;
    if (category) where.category = category;
    if (state) where.state = state;
    if (featured !== undefined) where.featured = featured;
    if (online !== undefined) where.online = online;

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } },
      ];
    }

    return prisma.resource.findMany({
      where,
      include: {
        relatedCapitals: {
          include: {
            capitalType: true,
          },
        },
      },
      orderBy: [
        { featured: 'desc' },
        { order: 'asc' },
        { title: 'asc' },
      ],
    });
  }

  public async getResourceById(id: string) {
    return prisma.resource.findUnique({
      where: { id },
      include: {
        relatedCapitals: {
          include: {
            capitalType: true,
          },
        },
      },
    });
  }
  public async createResource(data: any) {
    return prisma.resource.create({ data });
  }

  public async updateResource(id: string, data: any) {
    return prisma.resource.update({ where: { id }, data });
  }

  public async deleteResource(id: string) {
    // Delete associations first to avoid foreign key constraints
    await prisma.userSavedResource.deleteMany({ where: { resourceId: id } });
    return prisma.resource.delete({ where: { id } });
  }

  public async saveResource(userId: string, resourceId: string) {
    const existing = await prisma.userSavedResource.findUnique({
      where: { userId_resourceId: { userId, resourceId } },
    });
    if (existing) throw new Error('Resource already saved');

    return prisma.userSavedResource.create({
      data: { userId, resourceId },
    });
  }

  public async removeSavedResource(userId: string, resourceId: string) {
    return prisma.userSavedResource.delete({
      where: { userId_resourceId: { userId, resourceId } },
    });
  }

  public async getSavedResources(userId: string) {
    const saved = await prisma.userSavedResource.findMany({
      where: { userId },
      include: { resource: true },
    });
    return saved.map((s) => s.resource);
  }
}

export const resourcesService = new ResourcesService();
