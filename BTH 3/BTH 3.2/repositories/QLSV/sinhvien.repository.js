import { pool } from "../../config/database.js";
import { logger } from "../../config/logger.js";

export const sinhvienRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all sinhvien");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM SinhVien");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMaSV: async (MaSV) => {
    logger.info(`Repository: Fetching SinhVien with MaSV ${MaSV}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM SinhVien WHERE MASV = ?", [MaSV]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaSV failed for MASV ${MaSV}`, err);
      throw err;
    }
  },
   getByHoTen: async (HOTEN) => {
    logger.info(`Repository: Fetching SinhVien with HoTen ${HOTEN}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM SinhVien WHERE HOTEN = ?", [HOTEN]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByHOTEN failed for HOTEN ${HOTEN}`, err);
      throw err;
    }
  },

};
