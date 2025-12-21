import { pool } from "../../config/database.js";
import { logger } from "../../config/logger.js";

export const SanPhamRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all SanPham");
    try {
      const db = await pool;
      const sql=`Select SP.Ma,SP.Ten,SP.MoTa,SP.HinhAnh,SP.Gia,DM.TenDanhMuc FROM SanPham SP LEFT JOIN DanhMuc DM
      ON SP.MaDanhMuc=DM.MaDanhMuc`;
      const [rows] = await db.query(sql);
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },
    
  getMaSp: async (Ma) => {
    logger.info(`Repository: Fetching Ma SanPham ${Ma}`);
    try {
      const db = await pool;
      const sql=`Select SP.Ma,SP.Ten,SP.MoTa,SP.HinhAnh,SP.Gia,DM.TenDanhMuc FROM SanPham SP LEFT JOIN DanhMuc DM
      ON SP.MaDanhMuc=DM.MaDanhMuc WHERE SP.Ma = ?`;
      const [rows] = await db.query(sql,[Ma]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getMaSp failed for Ma ${Ma}`, err);
      throw err;
    }
  },
    
getByTen: async (Ten) => {
    logger.info(`Repository: Fetching SanPham by Ten: ${Ten}`);
    try {
        const db = await pool;
        const sql = `
            SELECT SP.*, DM.TenDanhMuc FROM SanPham SP
            INNER JOIN DanhMuc DM ON SP.MaDanhMuc = DM.MaDanhMuc
            WHERE SP.Ten LIKE ?;
        `;
        const [rows] = await db.query(sql, [`%${Ten}%`]);
        return rows;
    } catch (err) {
        logger.error(`Repository Error: getByTen failed for Ten ${Ten}`, err);
        throw err;
    }
},
  getByMaDanhMuc: async (MaDanhMuc) => {
    logger.info(`Repository: Fetching SanPham by MaDanhMuc ${MaDanhMuc}`);
    try {
      const db = await pool;
      const sql=`Select SP.Ma,SP.Ten,SP.MoTa,SP.HinhAnh,SP.Gia,DM.TenDanhMuc FROM SanPham SP LEFT JOIN DanhMuc DM
      ON SP.MaDanhMuc=DM.MaDanhMuc WHERE SP.MaDanhMuc = ?`;
      const [rows] = await db.query(sql,[MaDanhMuc]);
      return rows;
    } catch (err) {
      logger.error("Repository Error: getByMaDanhMuc failed", err);
      throw err;
    }
  },
  getAllPaginatedSorted: async (page = 1, size = 10, sortField = "Gia", sortOrder = "ASC") => {
    logger.info(`Repository: Fetching SanPham page ${page}, size ${size}, sort ${sortField} ${sortOrder}`);
    try {
        const db = await pool;
        const offset = (page - 1) * size;
        const sql = `
            SELECT SP.*, DM.TenDanhMuc 
            FROM SanPham SP
            LEFT JOIN DanhMuc DM ON SP.MaDanhMuc = DM.MaDanhMuc
            ORDER BY ${sortField} ${sortOrder}
            LIMIT ? OFFSET ?;
        `;
        const [rows] = await db.query(sql, [Number(size), Number(offset)]);
        return rows;
    } catch (err) {
        logger.error("Repository Error: getAllPaginatedSorted failed", err);
        throw err;
    }
},
//10 Thống kê sản phẩm theo danh mục
getCountByDanhMuc: async () => {
    logger.info("Repository: Counting products by DanhMuc");
    try {
        const db = await pool;
        const sql = `
            SELECT DM.MaDanhMuc, DM.TenDanhMuc, COUNT(SP.MaSanPham) AS SoLuongSanPham
            FROM DanhMuc DM
            LEFT JOIN SanPham SP ON SP.MaDanhMuc = DM.MaDanhMuc
            GROUP BY DM.MaDanhMuc, DM.TenDanhMuc;
        `;
        const [rows] = await db.query(sql);
        return rows;
    } catch (err) {
        logger.error("Repository Error: getCountByDanhMuc failed", err);
        throw err;
    }
},

  create: async (data) => {
    logger.info("Repository: Creating SanPham ");
    try {
      const db = await pool;
      await db.query("INSERT INTO SanPham SET ?", data);
      return { message: "Created" };
    } catch (err) {
      logger.error("Repository Error: create SanPham failed", err);
      throw err;
    }
  },

  update: async (Ma, data) => {
    logger.info(`Repository: Updating SanPham ${Ma}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE SanPham SET  ? WHERE Ma = ?", 
        [data, Ma]
      );
      return { message: "Updated" };
    } catch (err) {
      logger.error(`Repository Error: update failed (${Ma})`, err);
      throw err;
    }
  },

  delete: async (Ma) => {
    logger.info(`Repository: Deleting SanPham ${Ma}`);
    try {
      const db = await pool;
      await db.query(
        "DELETE FROM SanPham WHERE Ma = ?", 
        [MaHang]
      );
      return { message: "Deleted" };
    } catch (err) {
      logger.error(`Repository Error: delete failed (${Ma})`, err);
      throw err;
    }
  }

  
};
