import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const rolesRepository = {

  // Lấy tất cả role
  getAll: async () => {
    logger.info("Repository: Fetching all roles");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Roles");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  // Lấy role theo id
  getById: async (id) => {
    logger.info(`Repository: Fetching role with ID ${id}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM Roles WHERE id = ?",
        [id]
      );
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getById failed for ID ${id}`, err);
      throw err;
    }
  },

  // Tạo role mới
  create: async ({ id, name }) => {
    logger.info(`Repository: Creating role ${name}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO Roles (id, name) VALUES (?, ?)",
        [id, name]
      );
      return { id, name };
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  // Cập nhật role
  update: async (id, { name }) => {
    logger.info(`Repository: Updating role ${id}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE Roles SET name = ? WHERE id = ?",
        [name, id]
      );
      return { id, name };
    } catch (err) {
      logger.error(`Repository Error: update failed for ID ${id}`, err);
      throw err;
    }
  },

  // Xóa role
  delete: async (id) => {
    logger.info(`Repository: Deleting role ${id}`);
    try {
      const db = await pool;
      await db.query(
        "DELETE FROM Roles WHERE id = ?",
        [id]
      );
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for ID ${id}`, err);
      throw err;
    }
  },
};
