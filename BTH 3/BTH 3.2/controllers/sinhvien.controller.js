import { sinhvienService } from "../services/QLSV/sinhvien.service.js";
import { logger } from "../config/logger.js";

export const sinhVienController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /sinhvien");
      const sinhvien = await sinhvienService.getAllSinhVien();
      res.json(sinhvien);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMASV: async (req, res) => {
    const MASV = +req.params.MASV;
    logger.info(`Controller: GET /sinhvien/${MASV}`);

    try {
      const sinhvien = await sinhvienService.getByMASV(MASV);
      res.json(sinhvien);
    } catch (err) {
      logger.error(`Controller Error: getByMASV failed (${MASV})`, err);
      res.status(404).json({ message: err.message });
    }
  },
  getByHOTEN: async (req, res) => {
    const HoTen = +req.params.HoTen;
    logger.info(`Controller: GET /hoten/${HoTen}`);

    try {
      const sinhvien = await sinhvienService.getByHOTEN(HoTen);
      res.json(sinhvien);
    } catch (err) {
      logger.error(`Controller Error: getByHOTEN failed (${HoTen})`, err);
      res.status(404).json({ message: err.message });
    }
  }
};
