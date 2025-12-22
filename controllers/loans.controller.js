import { loansService } from "../services/loans.service.js";
import { logger } from "../config/logger.js";
export const loansController = {

  // GET /api/loans?page=...&limit=...
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /api/loans with pagination");
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await loansService.getAllLoans(page, limit);
      res.json(result);
    } catch (err) {
      logger.error("Controller Error: getAll loans failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  // POST /api/loans (Tạo phiếu mượn - Member mượn)
  create: async (req, res) => {
    try {
      logger.info("Controller: POST /api/loans");

      // Khởi tạo phiếu mượn qua service (Service sẽ xử lý Transaction giảm available_copies)
      const result = await loansService.createLoan(req.body);
      
      res.status(201).json(result);
    } catch (err) {
      logger.error("Controller Error: create loan failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  // POST /api/loans/:id/return (Trả sách - Cập nhật status & Tăng available_copies)
  return: async (req, res) => {
    const id = +req.params.id;
    logger.info(`Controller: POST /api/loans/${id}/return`);

    try {
      const result = await loansService.returnLoan(id);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: return loan failed (${id})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  // GET /api/loans/:id
  getById: async (req, res) => {
    const id = +req.params.id;
    logger.info(`Controller: GET /api/loans/${id}`);

    try {
      const loan = await loansService.getLoanById(id);
      res.json(loan);
    } catch (err) {
      logger.error(`Controller Error: get loan failed (${id})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  // DELETE /api/loans/:id
    delete: async (req, res) => {
    const id = parseInt(req.params.id); 
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid loan ID" });
    }
    logger.info(`Controller: DELETE /api/loans/${id}`);

    try {
      const result = await loansService.deleteLoan(id);
      res.json(result);
    } catch (err) {
      logger.error(`Controller Error: delete loan failed (${id})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};