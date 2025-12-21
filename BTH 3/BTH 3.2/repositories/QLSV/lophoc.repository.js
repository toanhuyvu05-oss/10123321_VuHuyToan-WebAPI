import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const lophocRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all LOPHOC");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM LopHoc");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByKYHIEU: async (KYHIEU) => {
    logger.info(`Repository: Fetching LopHoc with KYHIEU ${KYHIEU}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM LopHoc WHERE KYHIEU = ?", [KYHIEU]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByKYHIEU failed for KYHIEU ${KYHIEU}`, err);
      throw err;
    }
  },
   getByTENMONHOC: async (TENMONHOC) => {
    logger.info(`Repository: Fetching LopHoc with TENMONHOC ${TENMONHOC}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM LopHoc WHERE TENMONHOC = ?", [TENMONHOC]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByTENMONHOC failed for TENMONHOC ${TENMONHOC}`, err);
      throw err;
    }
  },
   getByTHOIGIAN: async (THOIGIAN) => {
    logger.info(`Repository: Fetching LopHoc with THOIGIAN ${THOIGIAN}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM LopHoc WHERE THOIGIAN = ?", [THOIGIAN]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByTHOIGIAN failed for THOIGIAN ${THOIGIAN}`, err);
      throw err;
    }
  },
   create: async (data) => {
    logger.info("Repository: Creating LopHoc");
    try {
      const db = await pool;
      await db.query("INSERT INTO LopHoc SET ?", data);
      return { message: "Created" };
    } catch (err) {
      logger.error("Repository Error: create LopHoc failed", err);
      throw err;
    }
  },

  // ==========================================
  // 8. Cập nhật LOPHOC
  // ==========================================
  update: async (KYHIEU, data) => {
    logger.info(`Repository: Updating LOPHOC ${KYHIEU}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE LopHoc SET ? WHERE KYHIEU = ?", 
        [data, KYHIEU]
      );
      return { message: "Updated" };
    } catch (err) {
      logger.error(`Repository Error: update failed (${KYHIEU})`, err);
      throw err;
    }
  },

  // ==========================================
  // 9. Xóa LOPHOC
  // ==========================================
  delete: async (KYHIEU) => {
    logger.info(`Repository: Deleting LopHoc ${KYHIEU}`);
    try {
      const db = await pool;
      await db.query(
        "DELETE FROM LopHoc WHERE KYHIEU = ?", 
        [KYHIEU]
      );
      return { message: "Deleted" };
    } catch (err) {
      logger.error(`Repository Error: delete failed (${KYHIEU})`, err);
      throw err;
    }
  }
};
