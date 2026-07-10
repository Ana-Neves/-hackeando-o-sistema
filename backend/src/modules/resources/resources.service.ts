import prisma from '../../config/prisma';

export class ResourcesService {
  public async getResources() {
    return prisma.resource.findMany();
  }

  public async getResourceById(id: string) {
    return prisma.resource.findUnique({ where: { id } });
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
