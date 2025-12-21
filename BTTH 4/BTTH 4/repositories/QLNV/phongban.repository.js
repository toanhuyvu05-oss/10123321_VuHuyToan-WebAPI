import { pool } from "../../config/database.js";
import { logger } from "../../config/logger.js";

export const PhongBanRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all PhongBan");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM PhongBan");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMaPB: async (MAPB) => {
    logger.info(`Repository: Fetching PhongBan with MAPB ${MAPB}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM PhongBan WHERE MAPB = ?", [MAPB]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaPB failed for MAPB ${MAPB}`, err);
      throw err;
    }
  },
 getByTenPB: async (TENPB) => {
    logger.info(`Repository: Fetching PhongBan by TENPB: ${TENPB}`);
    try {
        const db = await pool;
        const sql = `
            SELECT PB.* FROM PhongBan PB
            INNER JOIN PhongBan PB ON PB.TENPB = PB.TENPB
            WHERE PB.TENPB = ?;
        `;
        const [rows] = await db.query(sql, [TenLoai]);
        return rows;
    } catch (err) {
        logger.error(`Repository Error: getByTenPB failed for TenPB ${TENPB}`, err);
        throw err;
    }
},
  create: async (data) => {
    logger.info("Repository: Creating PhongBan");
    try {
      const db = await pool;
      await db.query("INSERT INTO PhongBan SET ?", data);
      return { message: "Created" };
    } catch (err) {
      logger.error("Repository Error: create PhongBan failed", err);
      throw err;
    }
  },

  // ==========================================
  // 8. Cập nhật
  // ==========================================
  update: async (TENPB, data) => {
    logger.info(`Repository: Updating PhongBan ${TENPB}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE PhongBan SET ? WHERE TENPB = ?", 
        [data, TENPB]
      );
      return { message: "Updated" };
    } catch (err) {
      logger.error(`Repository Error: update failed (${TENPB})`, err);
      throw err;
    }
  },

  // ==========================================
  // 9. Xóa 
  // ==========================================
  delete: async (TENPB) => {
    logger.info(`Repository: Deleting PhongBan ${TENPB}`);
    try {
      const db = await pool;
      await db.query(
        "DELETE FROM PhongBan WHERE TENPB = ?", 
        [TENPB]
      );
      return { message: "Deleted" };
    } catch (err) {
      logger.error(`Repository Error: delete failed (${TENPB})`, err);
      throw err;
    }
  }
};
