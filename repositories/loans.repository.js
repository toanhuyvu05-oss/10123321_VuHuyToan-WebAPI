// ...existing code...
import { pool } from "../config/database.js";

export const loansRepository = {
  // Tạo loan và trả về insertId
  createLoan: async ({ user_id, due_date, status = "BORROWED" }) => {
    const [result] = await pool.query(
      `INSERT INTO loans (user_id, loan_date, due_date, status)
       VALUES (?, CURDATE(), ?, ?)`,
      [user_id, due_date, status]
    );
    return result.insertId;
  },

  // Thêm nhiều loan_items (items = [{book_id, qty}, ...])
  addLoanItems: async (loanId, items) => {
    if (!items || items.length === 0) return 0;
    const values = items.map(i => [loanId, i.book_id, i.qty]);
    const [result] = await pool.query(
      `INSERT INTO loan_items (loan_id, book_id, qty) VALUES ?`,
      [values]
    );
    return result.affectedRows;
  },

  // Lấy danh sách loans với join user, phân trang
  getAllLoans: async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    const [rows] = await pool.query(
      `SELECT l.*, u.full_name AS user_name
       FROM loans l
       JOIN users u ON l.user_id = u.id
       ORDER BY l.loan_date DESC
       LIMIT ? OFFSET ?`,
      [parseInt(limit), offset]
    );
    const [countRows] = await pool.query(`SELECT COUNT(*) as total FROM loans`);
    return {
      data: rows,
      pagination: {
        totalItems: countRows[0].total,
        totalPages: Math.ceil(countRows[0].total / limit),
        currentPage: parseInt(page),
        limit: parseInt(limit),
      },
    };
  },

  // Lấy loan theo id (kèm items và thông tin sách)
  getLoanById: async (loanId) => {
    const [[loanRows]] = await pool.query(
      `SELECT l.*, u.full_name AS user_name, u.email AS user_email
       FROM loans l
       JOIN users u ON l.user_id = u.id
       WHERE l.id = ?`,
      [loanId]
    );

    if (!loanRows) return null;

    const [items] = await pool.query(
      `SELECT li.book_id, li.qty, b.title, b.author
       FROM loan_items li
       LEFT JOIN books b ON li.book_id = b.id
       WHERE li.loan_id = ?`,
      [loanId]
    );

    return {
      ...loanRows,
      items,
    };
  },

  // Lấy items của một loan (raw)
  getLoanItems: async (loanId) => {
    const [items] = await pool.query(
      `SELECT book_id, qty FROM loan_items WHERE loan_id = ?`,
      [loanId]
    );
    return items;
  },

  // Cập nhật status (và optional return_date)
  updateStatus: async (loanId, status, return_date = null) => {
    if (return_date) {
      const [result] = await pool.query(
        `UPDATE loans SET status = ?, return_date = ? WHERE id = ?`,
        [status, return_date, loanId]
      );
      return result.affectedRows;
    } else {
      const [result] = await pool.query(
        `UPDATE loans SET status = ? WHERE id = ?`,
        [status, loanId]
      );
      return result.affectedRows;
    }
  },

  // Xóa loan và các loan_items liên quan
  deleteLoan: async (loanId) => {
    await pool.query(`DELETE FROM loan_items WHERE loan_id = ?`, [loanId]);
    const [result] = await pool.query(`DELETE FROM loans WHERE id = ?`, [loanId]);
    return result.affectedRows;
  },
};
