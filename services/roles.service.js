import { rolesRepository } from "../repositories/roles.repository.js";
import { RolesDTO } from "../dtos/roles/roles.dto.js";
import { logger } from "../config/logger.js";

export const rolesService = {

  // Lấy tất cả roles
  getAll: async () => {
    logger.info("Service: Getting all roles");
    const roles = await rolesRepository.getAll();
    return roles.map((r) => new RolesDTO(r));
  },

  // Lấy role theo ID
  getById: async (id) => {
    logger.info(`Service: Getting role by ID ${id}`);
    const role = await rolesRepository.getById(id);

    if (!role) {
      logger.warn(`Service Warning: Role ${id} not found`);
      throw new Error("Role not found");
    }

    return new RolesDTO(role);
  },

  // Tạo role mới
  create: async (dto) => {
    logger.info(`Service: Creating role ${dto.name}`);
    const created = await rolesRepository.create(dto);
    return new RolesDTO(created);
  },

  // Cập nhật role
  update: async (id, dto) => {
    logger.info(`Service: Updating role ${id}`);

    const existing = await rolesRepository.getById(id);
    if (!existing) {
      logger.warn(`Service Warning: Cannot update. Role ${id} not found`);
      throw new Error("Role not found");
    }

    const updated = await rolesRepository.update(id, dto);
    return new RolesDTO(updated);
  },

  // Xóa role
  delete: async (id) => {
    logger.info(`Service: Deleting role ${id}`);

    const existing = await rolesRepository.getById(id);
    if (!existing) {
      logger.warn(`Service Warning: Cannot delete. Role ${id} not found`);
      throw new Error("Role not found");
    }

    await rolesRepository.delete(id);
    return { message: "Role deleted successfully" };
  },
};
