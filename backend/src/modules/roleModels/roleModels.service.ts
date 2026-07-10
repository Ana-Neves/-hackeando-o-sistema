import prisma from '../../config/prisma';

export class RoleModelsService {
  public async getRoleModels() {
    return prisma.roleModel.findMany();
  }

  public async getRoleModelById(id: string) {
    return prisma.roleModel.findUnique({ where: { id } });
  }

  public async createRoleModel(data: any) {
    return prisma.roleModel.create({ data });
  }

  public async updateRoleModel(id: string, data: any) {
    return prisma.roleModel.update({ where: { id }, data });
  }

  public async deleteRoleModel(id: string) {
    return prisma.roleModel.delete({ where: { id } });
  }
}

export const roleModelsService = new RoleModelsService();
