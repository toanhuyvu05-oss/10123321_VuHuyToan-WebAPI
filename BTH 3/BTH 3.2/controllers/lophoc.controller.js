import { LopHocService } from "../services/QLSV/lophoc.service.js";
import { logger } from "../config/logger.js";

export const LopHocController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /lophoc");
      const LopHoc = await LopHocService.getAll();
      res.json(LopHoc);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByKYHIEU: async (req, res) => {
    const KYHIEU = req.params.KYHIEU;
    logger.info(`Controller: GET /lophoc/${KYHIEU}`);

    try {
      const LopHoc = await LopHocService.getByKYHIEU(KYHIEU);
      res.json(LopHoc);
    } catch (err) {
      logger.error(`Controller Error: getByKYHIEU failed (${KYHIEU})`, err);
      res.status(404).json({ message: err.message });
    }
  },
  getByTENMONHOC: async (req, res) => {
    const TENMONHOC = req.params.TENMONHOC;
    logger.info(`Controller: GET /tenmonhoc/${TENMONHOC}`);

    try {
      const LopHoc = await LopHocService.getByTENMONHOC(TENMONHOC);
      res.json(LopHoc);
    } catch (err) {
      logger.error(`Controller Error: getByTENMONHOC failed (${TENMONHOC})`, err);
      res.status(404).json({ message: err.message });
    }
  },
  getByTHOIGIAN: async (req, res) => {
  const THOIGIAN = req.params.THOIGIAN;
  logger.info(`Controller: GET /thoigian/${THOIGIAN}`);

  try {
    const LopHoc = await lophocService.getByTHOIGIAN(THOIGIAN);
    res.json(LopHoc);
  } catch (err) {
    logger.error(`Controller Error: getByTHOIGIAN failed (${THOIGIAN})`, err);
    res.status(404).json({ message: err.message });
  }
},

};
