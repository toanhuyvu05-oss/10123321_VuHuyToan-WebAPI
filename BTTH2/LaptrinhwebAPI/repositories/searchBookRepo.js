import { pool } from "../services/mysql.js";

export const searchBookRepo = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM SACH"); 
    return rows;
  },

  getById: async (MASH) => {
    const [rows] = await pool.query("SELECT * FROM SACH WHERE MASH = ?", [MASH]);
    return rows[0];
  },

  create: async ({ TENSACH, TACGIA, NHAXB, NAMXB }) => {
    const [result] = await pool.query(
      "INSERT INTO SACH (TENSACH, TACGIA, NHAXB, NAMXB) VALUES (?, ?, ?, ?)",
      [TENSACH, TACGIA, NHAXB, NAMXB]
    );
    return result.insertId;
  },

  update: async (MASH, { TENSACH, TACGIA, NHAXB, NAMXB }) => {
    const [result] = await pool.query(
      "UPDATE SACH SET TENSACH=?, TACGIA=?, NHAXB=?, NAMXB=? WHERE MASH=?",
      [TENSACH, TACGIA, NHAXB, NAMXB, MASH]
    );
    return result.affectedRows;
  },

  delete: async (MASH) => {
    const [result] = await pool.query("DELETE FROM SACH WHERE MASH=?", [MASH]);
    return result.affectedRows;
  },

  getByTenSach: async (tensach) => {
    const [rows] = await pool.query("SELECT * FROM SACH WHERE TENSACH LIKE ?", [`%${tensach}%`]);
    return rows;
  },

  getByTacGia: async (tacgia) => {
    const [rows] = await pool.query("SELECT * FROM SACH WHERE TACGIA LIKE ?", [`%${tacgia}%`]);
    return rows;
  },

  getByNXB: async (nhaxb) => {
    const [rows] = await pool.query("SELECT * FROM SACH WHERE NHAXB LIKE ?", [`%${nhaxb}%`]);
    return rows;
  },

  getNewBooks: async () => {
    const currentYear = new Date().getFullYear();
    const [rows] = await pool.query("SELECT * FROM SACH WHERE NAMXB >= ?", [currentYear - 5]);
    return rows;
  }
};
