import { booksRepository } from "../repositories/books.repository.js";
import { BooksDTO } from '../dtos/users/books.dto.js';  
import { logger } from "../config/logger.js";
import { pool } from "../config/database.js";  // ✅ THÊM import pool

export const booksService = {
  getAllBooks: async (search = "", page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    const sql = `
      SELECT * FROM books 
      WHERE title LIKE ? OR author LIKE ? 
      LIMIT ? OFFSET ?
    `;
    
    const searchTerm = `%${search}%`;

    try {
      const [rows] = await pool.query(sql, [searchTerm, searchTerm, parseInt(limit), offset]); 
      const [totalRows] = await pool.query(  
        "SELECT COUNT(*) as total FROM books WHERE title LIKE ? OR author LIKE ?",
        [searchTerm, searchTerm]
      );

      const totalItems = totalRows[0].total;

      return {
        data: rows.map(row => new BooksDTO(row)),  
        pagination: {
          totalItems,
          totalPages: Math.ceil(totalItems / limit),
          currentPage: parseInt(page),
          limit: parseInt(limit)
        }
      };
    } catch (err) {
      throw new Error("Database Error: " + err.message);
    }
  },

  getBookById: async (id) => {
    logger.info(`Service: Getting book by ID ${id}`);
    const book = await booksRepository.getById(id);

    if (!book) {
      logger.warn(`Service Warning: Book ${id} not found`);
      throw new Error("Book not found");
    }

    return new BooksDTO(book);  
  },

  createBook: async (dto) => {
    logger.info(`Service: Creating new book ${dto.title}`);
    const insertId = await booksRepository.create(dto);  
    
  
    const newBook = await booksRepository.getById(insertId);
    return new BooksDTO(newBook);
  },

  updateBook: async (id, dto) => {
    logger.info(`Service: Updating book ${id}`);

    const existing = await booksRepository.getById(id);
    if (!existing) {
      logger.warn(`Service Warning: Cannot update. Book ${id} not found`);
      throw new Error("Book not found");
    }

    await booksRepository.updateById(id, dto);  
    
    
    const updatedBook = await booksRepository.getById(id);
    return new BooksDTO(updatedBook);
  },

  deleteBook: async (id) => {
    logger.info(`Service: Deleting book ${id}`);

    const existing = await booksRepository.getById(id);
    if (!existing) {
      logger.warn(`Service Warning: Cannot delete. Book ${id} not found`);
      throw new Error("Book not found");
    }

    await booksRepository.deleteById(id);  
    return { message: "Book deleted successfully" };
  },
};