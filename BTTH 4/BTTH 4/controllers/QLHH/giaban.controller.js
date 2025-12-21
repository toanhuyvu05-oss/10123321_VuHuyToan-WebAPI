import { giabanService } from "../services/giaban.service.js";
import { logger } from "../../config/logger.js";

export const giabanController = {
  
  // ============================
  // 1. GET /giaban  (lấy tất cả)
  // ============================
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /giaban");
      const giaban = await giabanService.getAllGiaBan();
      res.json(giaban);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  // ============================
  // 2. GET /giaban/magb/:MaGB
  // ============================
  getByMaGB: async (req, res) => {
    const MaGB = req.params.MaGB;
    logger.info(`Controller: GET /giaban/magb/${MaGB}`);

    try {
      const giaban = await giabanService.getByMaGB(MaGB);
      res.json(giaban);
    } catch (err) {
      logger.error(`Controller Error: getByMaGB failed (${MaGB})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  // ============================
  // 3. GET /giaban/mahang/:MaHang
  // ============================
  getByMaHang: async (req, res) => {
    const MaHang = req.params.MaHang;
    logger.info(`Controller: GET /giaban/mahang/${MaHang}`);

    try {
      const giaban = await giabanService.getByMaHang(MaHang);
      res.json(giaban);
    } catch (err) {
      logger.error(`Controller Error: getByMaHang failed (${MaHang})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  // ============================
  // 4. GET /giaban/current/:MaHang
  // ============================
  getCurrentPrice: async (req, res) => {
    const MaHang = req.params.MaHang;
    logger.info(`Controller: GET /giaban/current/${MaHang}`);

    try {
      const giaban = await giabanService.getCurrentPriceByMaHang(MaHang);
      res.json(giaban);
    } catch (err) {
      logger.error(`Controller Error: getCurrentPrice failed (${MaHang})`, err);
      res.status(404).json({ message: err.message });
    }
  }
};
