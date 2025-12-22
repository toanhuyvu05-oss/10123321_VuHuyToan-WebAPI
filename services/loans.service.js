import { pool } from "../config/database.js";
import { loansRepository } from "../repositories/loans.repository.js";
import { LoansDTO } from "../dtos/users/loans.dto.js";
import { logger } from "../config/logger.js";

export const loansService = {

  // Lấy tất cả loans với phân trang
  getAllLoans: async (page, limit) => {
    const offset = (page - 1) * limit;
    
    try {
      const [rows] = await pool.query(
        "SELECT * FROM loans LIMIT ? OFFSET ?",
        [parseInt(limit), offset]
      );
      
      const [totalRows] = await pool.query("SELECT COUNT(*) as total FROM loans");
      const totalItems = totalRows[0].total;

      return {
        data: rows.map(row => new LoansDTO(row)),
        pagination: {
          totalItems,
          totalPages: Math.ceil(totalItems / limit),
          currentPage: parseInt(page),
          limit: parseInt(limit)
        }
      };
    } catch (err) {
      logger.error("Service Error: getAllLoans failed", err);
      throw new Error("Database Error: " + err.message);
    }
  },

  // Tạo phiếu mượn mới
  createLoan: async (data) => {
    logger.info(`Service: Creating new loan for user ${data.user_id}`);
    
    try {
      const { user_id, loan_date, due_date, status = 'BORROWED' } = data;
      
      const [result] = await pool.query(
        `INSERT INTO loans (user_id, loan_date, due_date, status) 
         VALUES (?, ?, ?, ?)`,
        [user_id, loan_date, due_date, status]
      );

      const newLoan = await pool.query(
        "SELECT * FROM loans WHERE id = ?",
        [result.insertId]
      );

      return new LoansDTO(newLoan[0][0]);
    } catch (err) {
      logger.error("Service Error: createLoan failed", err);
      throw new Error("Database Error: " + err.message);
    }
  },

  // Trả sách (cập nhật status + tăng available_copies)
  returnLoan: async (id) => {
    logger.info(`Service: Returning loan ${id}`);

    try {
      // Kiểm tra loan có tồn tại không
      const [loans] = await pool.query("SELECT * FROM loans WHERE id = ?", [id]);
      
      if (loans.length === 0) {
        throw new Error("Loan not found");
      }

      const loan = loans[0];

      if (loan.status === 'RETURNED') {
        throw new Error("This book has already been returned");
      }

      // Cập nhật status thành RETURNED
      await pool.query(
        "UPDATE loans SET status = 'RETURNED' WHERE id = ?",
        [id]
      );

      // TODO: Tăng available_copies của sách (cần có book_id trong bảng loans)
      // await pool.query(
      //   "UPDATE books SET available_copies = available_copies + 1 WHERE id = ?",
      //   [loan.book_id]
      // );

      return { message: "Book returned successfully" };
    } catch (err) {
      logger.error(`Service Error: returnLoan failed (${id})`, err);
      throw err;
    }
  },

  // Lấy loan theo ID
  getLoanById: async (id) => {
    logger.info(`Service: Getting loan by ID ${id}`);

    try {
      const [rows] = await pool.query("SELECT * FROM loans WHERE id = ?", [id]);

      if (rows.length === 0) {
        throw new Error("Loan not found");
      }

      return new LoansDTO(rows[0]);
    } catch (err) {
      logger.error(`Service Error: getLoanById failed (${id})`, err);
      throw err;
    }
  },

  // Xóa loan
  deleteLoan: async (id) => {
    logger.info(`Service: Deleting loan ${id}`);

    try {
      const [existing] = await pool.query("SELECT * FROM loans WHERE id = ?", [id]);

      if (existing.length === 0) {
        throw new Error("Loan not found");
      }

      await pool.query("DELETE FROM loans WHERE id = ?", [id]);

      return { message: "Loan deleted successfully" };
    } catch (err) {
      logger.error(`Service Error: deleteLoan failed (${id})`, err);
      throw err;
    }
  },

  // Kiểm tra user có sách quá hạn không
  checkUserHasOverdue: async (user_id) => {
    const query = `
      SELECT COUNT(*) as count 
      FROM loans 
      WHERE user_id = ? 
        AND status = 'OVERDUE'
    `;
    
    const [rows] = await pool.query(query, [user_id]);
    return rows[0].count > 0;
  },

  // Đếm số sách đang mượn (status = BORROWED)
  countUserBorrowedBooks: async (user_id) => {
    const query = `
      SELECT COUNT(*) as count 
      FROM loans 
      WHERE user_id = ? 
        AND status = 'BORROWED'
    `;
    
    const [rows] = await pool.query(query, [user_id]);
    return rows[0].count;
  },
};