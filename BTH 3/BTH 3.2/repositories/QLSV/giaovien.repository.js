import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const GiaoVienRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all GiaoVien");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM GiaoVien");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMAGV: async (MAGV) => {
    logger.info(`Repository: Fetching GiaoVien with MAGV ${MAGV}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM GiaoVien WHERE MaGV = ?", [MAGV]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMAGV failed for MAGV ${MAGV}`, err);
      throw err;
    }
  },
   getByTENGV: async (TENGV) => {
    logger.info(`Repository: Fetching GiaoVien with TENGV ${TENGV}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM GiaoVien WHERE TENGV = ?", [TENGV]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByTENMONHOC failed for TENMONHOC ${TENGV}`, err);
      throw err;
    }
  },
   create: async (data) => {
    logger.info("Repository: Creating LopHoc");
    try {
      const db = await pool;
      await db.query("INSERT INTO GiaoVien SET ?", data);
      return { message: "Created" };
    } catch (err) {
      logger.error("Repository Error: create GiaoVien failed", err);
      throw err;
    }
  },

  // ==========================================
  // 8. Cập nhật GV
  // ==========================================
  update: async (TENGV, data) => {
    logger.info(`Repository: Updating GiaoVien ${TENGV}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE GiaoVien SET ? WHERE TENGV = ?", 
        [data, TENGV]
      );
      return { message: "Updated" };
    } catch (err) {
      logger.error(`Repository Error: update failed (${TENGV})`, err);
      throw err;
    }
  },

  // ==========================================
  // 9. Xóa GV
  // ==========================================
  delete: async (TENGV) => {
    logger.info(`Repository: Deleting LopHoc ${TENGV}`);
    try {
      const db = await pool;
      await db.query(
        "DELETE FROM GiaoVien WHERE TENGV = ?", 
        [TENGV]
      );
      return { message: "Deleted" };
    } catch (err) {
      logger.error(`Repository Error: delete failed (${TENGV})`, err);
      throw err;
    }
  }
};
