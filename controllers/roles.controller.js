import { CreateRolesDTO } from "../dtos/roles/create.dto.js";
import { UpdateRolesDTO } from "../dtos/roles/update.dto.js";
import { rolesService } from "../services/roles.service.js";

import { validateCreateRoles } from "../validators/roles/create-roles.validator.js";
import { validateUpdateRoles } from "../validators/roles/update-roles.validator.js";

import { logger } from "../config/logger.js";

export const rolesController = {

  // GET /roles
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /roles");
      const roles = await rolesService.getAll();
      res.json(roles);
    } catch (err) {
      logger.error("Controller Error: getAll roles failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  // GET /roles/:id
  getById: async (req, res) => {
    const id = +req.params.id;
    logger.info(`Controller: GET /roles/${id}`);

    try {
      const role = await rolesService.getById(id);
      res.json(role);
    } catch (err) {
      logger.error(`Controller Error: get role failed (${id})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  // POST /roles
  create: async (req, res) => {
    try {
      logger.info("Controller: POST /roles");

      // VALIDATE INPUT
      const validData = validateCreateRoles(req.body);

      // CREATE DTO
      const dto = new CreateRolesDTO(validData);

      const role = await rolesService.create(dto);
      res.status(201).json(role);
    } catch (err) {
      logger.error("Controller Error: create role failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  // PUT /roles/:id
  update: async (req, res) => {
    const id = +req.params.id;
    logger.info(`Controller: PUT /roles/${id}`);

    try {
      // VALIDATE INPUT
      const validData = validateUpdateRoles(req.body);

      // CREATE DTO
      const dto = new UpdateRolesDTO(validData);

      const role = await rolesService.update(id, dto);
      res.json(role);
    } catch (err) {
      logger.error(`Controller Error: update role failed (${id})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  // DELETE /roles/:id
  delete: async (req, res) => {
    const id = +req.params.id;
    logger.info(`Controller: DELETE /roles/${id}`);

    try {
      const result = await rolesService.delete(id);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete role failed (${id})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};
