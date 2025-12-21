import { pool } from "../../config/database.js";
import { logger } from "../../config/logger.js";

export const hanghoaRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all hanghoas");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM HangHoa");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMaLoai: async (MaLoai) => {
    logger.info(`Repository: Fetching hanghoa with MaLoai ${MaLoai}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM HangHoa WHERE MaLoai = ?", [MaLoai]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaLoai failed for MaLoai ${MaLoai}`, err);
      throw err;
    }
  },
getByTenLoai: async (TenLoai) => {
    logger.info(`Repository: Fetching hanghoa by TenLoai: ${TenLoai}`);
    try {
        const db = await pool;
        const sql = `
            SELECT HH.* FROM HangHoa HH
            INNER JOIN LoaiHang LH ON HH.MaLoai = LH.MaLoai
            WHERE LH.TenLoai = ?;
        `;
        const [rows] = await db.query(sql, [TenLoai]);
        return rows;
    } catch (err) {
        logger.error(`Repository Error: getByTenLoai failed for TenLoai ${TenLoai}`, err);
        throw err;
    }
},
getByGiaBan: async (GiaMin, GiaMax) => {
        logger.info(`Repository: Fetching hanghoa in price range ${GiaMin} - ${GiaMax}`);
        try {
            const db = await pool;
            // Sử dụng CTE/Subquery để tìm giá hiện tại (như đã đề xuất trước đó)
            const sql = `
                WITH CurrentPrices AS (
                    SELECT MaHang,Gia AS GiaBanHienTai,ROW_NUMBER() OVER (PARTITION BY MaHang ORDER BY NgayBD DESC) as rn
                    FROM GiaBan 
                    WHERE NgayBD <= CURRENT_DATE()
                )
                SELECT  HH.*,CP.GiaBanHienTai FROM HangHoa HH
                INNER JOIN CurrentPrices CP ON HH.MaHang = CP.MaHang
                WHERE CP.rn = 1 AND CP.GiaBanHienTai BETWEEN ? AND ?;
            `;
            const [rows] = await db.query(sql, [GiaMin, GiaMax]);
            return rows;
        } catch (err) {
            logger.error(`Repository Error: getByGiaBan failed for range ${GiaMin}-${GiaMax}`, err);
            throw err;
        }
    },
  getByHangSapHet:async()=>
  {
    const db =await pool;
    const[rows]=await db.query("SELECT * FROM HangHoa WHERE SoLuongCon<5");
    return rows;
  },
  getByHangHoavaGiaban: async()=>{
    const db=await pool;
    const sql=`WITH CurrentPrices AS (
        SELECT MaHang, Gia, 
        ROW_NUMBER() OVER (PARTITION BY MaHang ORDER BY NgayBD DESC) rn
        FROM GiaBan
        WHERE NgayBD <= CURRENT_DATE()
      )
      SELECT HH.*, CP.Gia AS GiaHienTai
      FROM HangHoa HH
      LEFT JOIN CurrentPrices CP
        ON HH.MaHang = CP.MaHang AND CP.rn = 1;`
    const[rows]=await db.query(sql);
    return rows;
  },

  create: async (data) => {
    logger.info("Repository: Creating HangHoa");
    try {
      const db = await pool;
      await db.query("INSERT INTO HangHoa SET ?", data);
      return { message: "Created" };
    } catch (err) {
      logger.error("Repository Error: create HangHoa failed", err);
      throw err;
    }
  },

  // ==========================================
  // 8. Cập nhật hàng hóa
  // ==========================================
  update: async (MaHang, data) => {
    logger.info(`Repository: Updating HangHoa ${MaHang}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE HangHoa SET ? WHERE MaHang = ?", 
        [data, MaHang]
      );
      return { message: "Updated" };
    } catch (err) {
      logger.error(`Repository Error: update failed (${MaHang})`, err);
      throw err;
    }
  },

  // ==========================================
  // 9. Xóa hàng hóa
  // ==========================================
  delete: async (MaHang) => {
    logger.info(`Repository: Deleting HangHoa ${MaHang}`);
    try {
      const db = await pool;
      await db.query(
        "DELETE FROM HangHoa WHERE MaHang = ?", 
        [MaHang]
      );
      return { message: "Deleted" };
    } catch (err) {
      logger.error(`Repository Error: delete failed (${MaHang})`, err);
      throw err;
    }
  }
};
