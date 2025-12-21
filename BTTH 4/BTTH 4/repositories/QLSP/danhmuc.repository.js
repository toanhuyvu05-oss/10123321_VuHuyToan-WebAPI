import { pool } from "../../config/database.js";
import { logger } from "../../config/logger.js";

export const DanhMucRepository = {
  // Lấy tất cả danh mục
  getAll: async () => {
    logger.info("Repository: Fetching all DanhMuc");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM DanhMuc");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  // Lấy theo mã danh mục
  getByMaDanhMuc: async (MaDanhMuc) => {
    logger.info(`Repository: Fetching DanhMuc with MaDanhMuc ${MaDanhMuc}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM DanhMuc WHERE MaDanhMuc = ?",
        [MaDanhMuc]
      );
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaDanhMuc failed`, err);
      throw err;
    }
  },

  // Lấy theo tên danh mục
  getByTenDanhMuc: async (TenDanhMuc) => {
    logger.info(`Repository: Fetching DanhMuc by TenDanhMuc ${TenDanhMuc}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM DanhMuc WHERE TenDanhMuc LIKE ?",
        [`%${TenDanhMuc}%`]
      );
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByTenDanhMuc failed`, err);
      throw err;
    }
  },

  // Thêm danh mục
  create: async (data) => {
    logger.info("Repository: Creating DanhMuc");
    try {
      const db = await pool;
      await db.query("INSERT INTO DanhMuc SET ?", data);
      return { message: "Created" };
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  // Cập nhật danh mục
  update: async (MaDanhMuc, data) => {
    logger.info(`Repository: Updating DanhMuc ${MaDanhMuc}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE DanhMuc SET ? WHERE MaDanhMuc = ?",
        [data, MaDanhMuc]
      );
      return { message: "Updated" };
    } catch (err) {
      logger.error(`Repository Error: update failed`, err);
      throw err;
    }
  },

  // Xóa danh mục
  delete: async (MaDanhMuc) => {
    logger.info(`Repository: Deleting DanhMuc ${MaDanhMuc}`);
    try {
      const db = await pool;
      await db.query(
        "DELETE FROM DanhMuc WHERE MaDanhMuc = ?",
        [MaDanhMuc]
      );
      return { message: "Deleted" };
    } catch (err) {
      logger.error(`Repository Error: delete failed`, err);
      throw err;
    }
  }
};
