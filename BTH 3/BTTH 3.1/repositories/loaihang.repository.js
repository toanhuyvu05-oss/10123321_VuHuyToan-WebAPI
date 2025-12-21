import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const LoaiHangRepo = {
  getAll: async () => {
    logger.info("Repository: Fetching all hanghoas");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM LoaiHang");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },
  getByMaLoai: async (LoaiHang) => {
    logger.info(`Repository: Fetching hanghoa with LoaiHang ${LoaiHang}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM HangHoa WHERE LoaiHang = ?", [LoaiHang]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaLoai failed for LoaiHang ${LoaiHang}`, err);
      throw err;
    }
  }
};
