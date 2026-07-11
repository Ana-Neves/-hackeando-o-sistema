import { Request, Response } from 'express';
import prisma from '../../config/prisma';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { matchingService } from '../matching/matching.service';

/**
 * Responsabilidade:
 * Gerenciar as regras de negócio e rotas de Oportunidades (Opportunity).
 * Controla os filtros avançados, paginação, algoritmos de recomendação (matchingService),
 * favoritar/salvar e as operações do painel Administrativo (CRUD).
 */

/**
 * Retorna as oportunidades que são recomendadas para o usuário.
 * O cálculo é delegado ao matchingService, que avalia o perfil do estudante contra a lista de Oportunidades.
 */
export const getRecommendedOpportunities = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    // Fetch complete user profile
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        capitals: {
          include: { capitalType: true },
        },
      },
    });

    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    // Fetch all active opportunities
    // In a massive scale, we'd pre-filter, but for now we score all
    const opportunities = await prisma.opportunity.findMany({
      include: {
        relatedCapitals: {
          include: { capitalType: true },
        },
      },
    });

    // Delegate to matching engine
    const recommended = matchingService.getRecommended(user, opportunities);

    res.json({
      data: recommended,
    });
  } catch (error) {
    console.error('Error getting recommended opportunities:', error);
    res.status(500).json({ error: 'Internal server error calculating recommendations.' });
  }
};

export const getOpportunities = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      page = '1',
      limit = '10',
      category,
      provider,
      state,
      city,
      isRemote,
      capital,
      search,
    } = req.query;

    const pageNumber = parseInt(page as string, 10);
    const limitNumber = parseInt(limit as string, 10);
    const skip = (pageNumber - 1) * limitNumber;

    // Build the dynamic WHERE clause
    const where: any = {};

    if (category) where.category = category as string;
    if (provider) where.provider = { contains: provider as string, mode: 'insensitive' };
    if (state) where.state = state as string;
    if (city) where.city = city as string;
    if (isRemote !== undefined) where.isRemote = isRemote === 'true';

    if (search) {
      where.OR = [
        { title: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    if (capital) {
      where.relatedCapitals = {
        some: {
          capitalType: {
            name: (capital as string).toUpperCase(),
          },
        },
      };
    }

    const [opportunities, total] = await Promise.all([
      prisma.opportunity.findMany({
        where,
        skip,
        take: limitNumber,
        orderBy: { id: 'asc' }, // Fallback sorting
        include: {
          relatedCapitals: {
            include: {
              capitalType: true,
            },
          },
        },
      }),
      prisma.opportunity.count({ where }),
    ]);

    // Format the related capitals to a simpler array
    const formattedOpportunities = opportunities.map((opp) => ({
      ...opp,
      relatedCapitals: opp.relatedCapitals.map((rc) => rc.capitalType.name),
    }));

    res.json({
      data: formattedOpportunities,
      meta: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber),
      },
    });
  } catch (error) {
    console.error('Error fetching opportunities:', error);
    res.status(500).json({ error: 'Internal server error fetching opportunities.' });
  }
};

export const getOpportunityById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;

    const opportunity = await prisma.opportunity.findUnique({
      where: { id },
      include: {
        relatedCapitals: {
          include: {
            capitalType: true,
          },
        },
      },
    });

    if (!opportunity) {
      res.status(404).json({ error: 'Opportunity not found.' });
      return;
    }

    const formattedOpportunity = {
      ...opportunity,
      relatedCapitals: (opportunity as any).relatedCapitals.map((rc: any) => rc.capitalType.name),
    };

    res.json({ data: formattedOpportunity });
  } catch (error) {
    console.error('Error fetching opportunity by ID:', error);
    res.status(500).json({ error: 'Internal server error fetching opportunity.' });
  }
};

export const createOpportunity = async (req: Request, res: Response): Promise<void> => {
  try {
    const { capitals, ...opportunityData } = req.body;

    // If capitals are provided, fetch their IDs to link them
    let capitalRecords: any[] = [];
    if (capitals && Array.isArray(capitals)) {
      const capitalTypes = await prisma.capitalType.findMany({
        where: { name: { in: capitals.map((c) => c.toUpperCase()) } },
      });
      capitalRecords = capitalTypes.map((ct) => ({
        capitalTypeId: ct.id,
      }));
    }

    const opportunity = await prisma.opportunity.create({
      data: {
        ...opportunityData,
        relatedCapitals: {
          create: capitalRecords,
        },
      },
      include: {
        relatedCapitals: {
          include: { capitalType: true },
        },
      },
    });

    const formattedOpportunity = {
      ...opportunity,
      relatedCapitals: (opportunity as any).relatedCapitals.map((rc: any) => rc.capitalType.name),
    };

    res.status(201).json({
      message: 'Opportunity created successfully',
      data: formattedOpportunity,
    });
  } catch (error) {
    console.error('Error creating opportunity:', error);
    res.status(500).json({ error: 'Internal server error creating opportunity.' });
  }
};

export const updateOpportunity = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const { capitals, ...updateData } = req.body;

    const existing = await prisma.opportunity.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ error: 'Opportunity not found.' });
      return;
    }

    const updatePayload: any = { ...updateData };

    // If capitals array is provided, we need to update the relationships.
    // Easiest approach: delete existing OpportunityCapital records and recreate them.
    if (capitals && Array.isArray(capitals)) {
      await prisma.opportunityCapital.deleteMany({
        where: { opportunityId: id },
      });

      const capitalTypes = await prisma.capitalType.findMany({
        where: { name: { in: capitals.map((c) => c.toUpperCase()) } },
      });

      updatePayload.relatedCapitals = {
        create: capitalTypes.map((ct) => ({
          capitalTypeId: ct.id,
        })),
      };
    }

    const opportunity = await prisma.opportunity.update({
      where: { id },
      data: updatePayload,
      include: {
        relatedCapitals: {
          include: { capitalType: true },
        },
      },
    });

    const formattedOpportunity = {
      ...opportunity,
      relatedCapitals: (opportunity as any).relatedCapitals.map((rc: any) => rc.capitalType.name),
    };

    res.json({
      message: 'Opportunity updated successfully',
      data: formattedOpportunity,
    });
  } catch (error) {
    console.error('Error updating opportunity:', error);
    res.status(500).json({ error: 'Internal server error updating opportunity.' });
  }
};

export const deleteOpportunity = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;

    const existing = await prisma.opportunity.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ error: 'Opportunity not found.' });
      return;
    }

    // Delete related records manually since there's no onDelete: Cascade in Prisma schema
    await prisma.$transaction([
      prisma.opportunityCapital.deleteMany({ where: { opportunityId: id } }),
      prisma.userSavedOpportunity.deleteMany({ where: { opportunityId: id } }),
      prisma.opportunity.delete({ where: { id } }),
    ]);

    res.json({ message: 'Opportunity deleted successfully' });
  } catch (error) {
    console.error('Error deleting opportunity:', error);
    res.status(500).json({ error: 'Internal server error deleting opportunity.' });
  }
};

export const saveOpportunity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const opportunityId = req.params.id as string;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const opportunity = await prisma.opportunity.findUnique({ where: { id: opportunityId } });
    if (!opportunity) {
      res.status(404).json({ error: 'Opportunity not found.' });
      return;
    }

    // Check if already saved
    const existing = await prisma.userSavedOpportunity.findUnique({
      where: {
        userId_opportunityId: {
          userId,
          opportunityId,
        },
      },
    });

    if (existing) {
      res.status(400).json({ error: 'Opportunity already saved.' });
      return;
    }

    await prisma.userSavedOpportunity.create({
      data: {
        userId,
        opportunityId,
      },
    });

    res.status(201).json({ message: 'Opportunity saved successfully' });
  } catch (error) {
    console.error('Error saving opportunity:', error);
    res.status(500).json({ error: 'Internal server error saving opportunity.' });
  }
};

export const removeSavedOpportunity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const opportunityId = req.params.id as string;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const existing = await prisma.userSavedOpportunity.findUnique({
      where: {
        userId_opportunityId: {
          userId,
          opportunityId,
        },
      },
    });

    if (!existing) {
      res.status(404).json({ error: 'Saved opportunity not found.' });
      return;
    }

    await prisma.userSavedOpportunity.delete({
      where: {
        userId_opportunityId: {
          userId,
          opportunityId,
        },
      },
    });

    res.json({ message: 'Saved opportunity removed successfully' });
  } catch (error) {
    console.error('Error removing saved opportunity:', error);
    res.status(500).json({ error: 'Internal server error removing saved opportunity.' });
  }
};

export const getSavedOpportunities = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    const saved = await prisma.userSavedOpportunity.findMany({
      where: { userId },
      include: {
        opportunity: {
          include: {
            relatedCapitals: {
              include: { capitalType: true },
            },
          },
        },
      },
      orderBy: { savedAt: 'desc' },
    });

    const formattedOpportunities = saved.map((s) => ({
      ...s.opportunity,
      relatedCapitals: (s.opportunity as any).relatedCapitals.map((rc: any) => rc.capitalType.name),
    }));

    res.json({ data: formattedOpportunities });
  } catch (error) {
    console.error('Error fetching saved opportunities:', error);
    res.status(500).json({ error: 'Internal server error fetching saved opportunities.' });
  }
};
