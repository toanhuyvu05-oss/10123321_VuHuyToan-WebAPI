import { booksService } from "../services/books.service.js";
import { CreateBooksDTO } from '../dtos/users/create-books.dto.js';
import { UpdateBooksDTO } from '../dtos/users/update-books.dto.js';
import { validateCreateBooks } from "../validators/Library/create-books.validator.js";
import { validateUpdateBooks } from "../validators/Library/update-books.validator.js";
import { logger } from "../config/logger.js";
export const booksController = {

  // GET /books
  // GET /api/books?search=...&page=...&limit=...
getAll: async (req, res) => {
  try {
    logger.info("Controller: GET /api/books with query params");
    const search = req.query.search || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await booksService.getAllBooks(search, page, limit);
    res.json(result);
  } catch (err) {
    logger.error("Controller Error: getAll books failed", err);
    res.status(500).json({ message: err.message });
  }
},

  // GET /books/:id
  getById: async (req, res) => {
    const id = +req.params.id;
    logger.info(`Controller: GET /books/${id}`);

    try {
      const book = await booksService.getBookById(id);
      res.json(book);
    } catch (err) {
      logger.error(`Controller Error: get book failed (${id})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  // POST /books
  create: async (req, res) => {
    try {
      logger.info("Controller: POST /books");

      // VALIDATE INPUT
      const validData = validateCreateBooks(req.body);

      // CREATE DTO
      const dto = new CreateBooksDTO(validData);

      const book = await booksService.createBook(dto);
      res.status(201).json(book);
    } catch (err) {
      logger.error("Controller Error: create book failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  // PUT /books/:id
  update: async (req, res) => {
    const id = +req.params.id;
    logger.info(`Controller: PUT /books/${id}`);

    try {
      // VALIDATE INPUT
      const validData = validateUpdateBooks(req.body);

      // CREATE DTO
      const dto = new UpdateBooksDTO(validData);

      const book = await booksService.updateBook(id, dto);
      res.json(book);
    } catch (err) {
      logger.error(`Controller Error: update book failed (${id})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  // DELETE /books/:id
  delete: async (req, res) => {
    const id = +req.params.id;
    logger.info(`Controller: DELETE /books/${id}`);

    try {
      const result = await booksService.deleteBook(id);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete book failed (${id})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};
