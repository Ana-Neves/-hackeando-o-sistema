import prisma from '../../config/prisma';

export class GuidesService {
  public async getGuides(filters: { search?: string; category?: string } = {}) {
    const where: any = {};
    
    if (filters.category) {
      where.category = filters.category;
    }
    
    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return prisma.guide.findMany({
      where,
      orderBy: [
        { featured: 'desc' },
        { order: 'asc' },
        { title: 'asc' }
      ],
      include: {
        relatedCapitals: { include: { capitalType: true } },
      }
    });
  }

  public async getGuideById(id: string) {
    return prisma.guide.findUnique({ 
      where: { id },
      include: {
        steps: { orderBy: { order: 'asc' } },
        documents: { orderBy: { order: 'asc' } },
        relatedCapitals: { include: { capitalType: true } },
        opportunities: { include: { opportunity: true } },
      }
    });
  }

  public async createGuide(data: any) {
    return prisma.guide.create({ data });
  }

  public async updateGuide(id: string, data: any) {
    return prisma.guide.update({ where: { id }, data });
  }

  public async deleteGuide(id: string) {
    await prisma.userCompletedGuide.deleteMany({ where: { guideId: id } });
    return prisma.guide.delete({ where: { id } });
  }

  public async markGuideAsCompleted(userId: string, guideId: string) {
    const existing = await prisma.userCompletedGuide.findUnique({
      where: { userId_guideId: { userId, guideId } },
    });
    if (existing) return existing; // idempotent

    // Find guide to maybe give points? The requirements don't mention giving points directly from guides,
    // only from missions. A mission could be "Complete the SISU guide". So we just mark it.
    return prisma.userCompletedGuide.create({
      data: { userId, guideId },
    });
  }

  public async getCompletedGuides(userId: string) {
    const completed = await prisma.userCompletedGuide.findMany({
      where: { userId },
      include: { guide: true },
    });
    return completed.map((c) => c.guide);
  }
}

export const guidesService = new GuidesService();
