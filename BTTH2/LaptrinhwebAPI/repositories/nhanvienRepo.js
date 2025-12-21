import { pool } from "../services/mysql.js";

export const nhanvienRepo = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM NHANVIEN");
    return rows;
  },

  getById: async (maNV) => {
    const [rows] = await pool.query(
      "SELECT * FROM NHANVIEN WHERE maNV = ?",
      [maNV]
    );
    return rows[0];
  },

  // Tìm theo tên hoặc số điện thoại
  getByKeyword: async (keyword) => {
    const [rows] = await pool.query(
      "SELECT * FROM NHANVIEN WHERE TenNV LIKE ? OR SDT LIKE ?",
      [`%${keyword}%`, `%${keyword}%`]
    );
    return rows;
  },

  // Tìm theo tên, sđt hoặc giới tính
  getByGT: async (keyword2) => {
    const [rows] = await pool.query(
      "SELECT * FROM NHANVIEN WHERE TenNV LIKE ? OR SDT LIKE ? OR GioiTinh LIKE ?",
      [`%${keyword2}%`, `%${keyword2}%`, `%${keyword2}%`]
    );
    return rows;
  },
  //Tìm theo emali 
  getByEmail: async (keyword3) => {
    const [rows] = await pool.query(
      "SELECT * FROM NHANVIEN WHERE email LIKE?",
      [`%${keyword3}%`]
    );
    return rows;
  },
  // Tìm nhân viên theo ngày sinh (đúng hoặc chứa phần của ngày)
getByNgaySinh: async (ngay) => {
  const [rows] = await pool.query(
    "SELECT * FROM NHANVIEN WHERE NgaySinh LIKE ?",
    [`%${ngay}%`] // ví dụ '1990-05-10' hoặc '1990-05'
  );
  return rows;
}

};
