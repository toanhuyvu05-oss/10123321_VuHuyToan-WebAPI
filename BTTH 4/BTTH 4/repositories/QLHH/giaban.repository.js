import { pool } from "../../config/database.js";
import { logger } from "../../config/logger.js";

export const giabanRepository = {
  // ===============================
  // 1. Lấy tất cả Giá Bán
  // ===============================
  getAll: async () => {
    logger.info("Repository: Fetching all giaban records");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM GiaBan ORDER BY NgayBD DESC");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll GiaBan failed", err);
      throw err;
    }
  },

  // ===============================
  // 2. Lấy theo mã Giá Bán (MaGB)
  // ===============================
  getByMaGB: async (MaGB) => {
    logger.info(`Repository: Fetching GiaBan with MaGB = ${MaGB}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM GiaBan WHERE MaGB = ?",
        [MaGB]
      );
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaGB failed for ${MaGB}`, err);
      throw err;
    }
  },

  // ===============================
  // 3. Lấy danh sách Giá theo MaHang
  // ===============================
  getByMaHang: async (MaHang) => {
    logger.info(`Repository: Fetching GiaBan list for MaHang = ${MaHang}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM GiaBan WHERE MaHang = ? ORDER BY NgayBD DESC",
        [MaHang]
      );
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByMaHang failed for ${MaHang}`, err);
      throw err;
    }
  },

  // ===============================
  // 4. Lấy Giá Bán hiện tại của 1 mặt hàng
  //    → giá mới nhất trước hoặc bằng hôm nay
  // ===============================
  getCurrentPriceByMaHang: async (MaHang) => {
    logger.info(`Repository: Fetching CURRENT price for MaHang = ${MaHang}`);
    try {
      const db = await pool;

      const sql = `
        SELECT * FROM GiaBan
        WHERE MaHang = ?
          AND NgayBD <= CURRENT_DATE()
        ORDER BY NgayBD DESC
        LIMIT 1;
      `;

      const [rows] = await db.query(sql, [MaHang]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getCurrentPriceByMaHang failed for ${MaHang}`, err);
      throw err;
    }
  },
  getGiaMinMax : async (GiaMin,GiaMax)=>{
    logger.info(
      `Repository: Fetching current prices in range ${GiaMin} - ${GiaMax}`
    );
    try{
      const db =await pool;
      const sql=`
      WITH CurrentPrices AS (
            SELECT 
                MaHang,
                Gia AS GiaBanHienTai,
                ROW_NUMBER() OVER (PARTITION BY MaHang ORDER BY NgayBD DESC) AS rn
            FROM GiaBan
            WHERE NgayBD <= CURRENT_DATE()
        )
        SELECT HH.*, CP.GiaBanHienTai
        FROM HangHoa HH
        INNER JOIN CurrentPrices CP ON HH.MaHang = CP.MaHang
        WHERE CP.rn = 1 AND CP.GiaBanHienTai BETWEEN ? AND ?;`
        const [rows]= await db.query(sql,[GiaMin,GiaMax]);
        return rows;
    }catch(err){
      logger.error("Repository Error : getGiaMinMax loi ",err);
      throw err;
    }
  },
  //Gia Ban
   create: async ({ MaGB, MaHang, Gia, DVTinh, NgayBD }) => {
    logger.info(`Repository: Creating GiaBan for MaHang ${MaHang}`);
    try {
      const db = await pool;

      const sql = `
        INSERT INTO GiaBan (MaGB, MaHang, Gia, DVTinh, NgayBD)
        VALUES (?, ?, ?, ?, ?)
      `;

      await db.query(sql, [MaGB, MaHang, Gia, DVTinh, NgayBD]);
      return true;
    } catch (err) {
      logger.error("Repository Error: create GiaBan failed", err);
      throw err;
    }
  },
  //cap nhat gia ban
  update: async (MaGB, { Gia, DVTinh, NgayBD }) => {
    logger.info(`Repository: Updating GiaBan ${MaGB}`);
    try {
      const db = await pool;
      const sql = `
        UPDATE GiaBan SET Gia = ?, DVTinh = ?, NgayBD = ?
        WHERE MaGB = ?
      `;

      await db.query(sql, [Gia, DVTinh, NgayBD, MaGB]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: update GiaBan failed for ${MaGB}`, err);
      throw err;
    }
  },
  //xoa giaban
  delete: async (MaGB) => {
    logger.info(`Repository: Deleting GiaBan ${MaGB}`);
    try {
      const db = await pool;
      await db.query(`DELETE FROM GiaBan WHERE MaGB = ?`, [MaGB]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete GiaBan failed (${MaGB})`, err);
      throw err;
    }
  },
  getByHangHoaVaGiaBan: async () => {
    logger.info("Repository: Fetching hanghoa & current prices");

    try {
      const db = await pool;

      const sql = `
        WITH CurrentPrices AS (
            SELECT 
                MaHang,
                Gia AS GiaBanHienTai,
                ROW_NUMBER() OVER (PARTITION BY MaHang ORDER BY NgayBD DESC) AS rn
            FROM GiaBan
            WHERE NgayBD <= CURRENT_DATE()
        )
        SELECT HH.*, CP.GiaBanHienTai
        FROM HangHoa HH
        LEFT JOIN CurrentPrices CP 
            ON HH.MaHang = CP.MaHang AND CP.rn = 1;
      `;

      const [rows] = await db.query(sql);
      return rows;
    } catch (err) {
      logger.error("Repository Error: getByHangHoaVaGiaBan failed", err);
      throw err;
    }
  },
};
