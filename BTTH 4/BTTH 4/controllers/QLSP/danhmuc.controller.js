import { DanhMucService } from "../services/danhmuc.service.js";
import { logger } from "../config/logger.js";

export const DanhMucController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /danhmuc");
      const danhmuc = await DanhMucService.getAllDanhMuc();
      res.json(danhmuc);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMaDanhMuc: async (req, res) => {
  const MaDanhMuc = Number(req.params.MaDanhMuc);
  try {
    const danhmuc = await DanhMucService.getByMaDanhMuc(MaDanhMuc);
    res.json(danhmuc);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
},

  getByTenDanhMuc: async (req, res) => {
    const tenDanhMuc = req.params.TenDanhMuc;
    logger.info(`Controller: GET /danhmuc/ten/${tenDanhMuc}`);
    try {
      const data = await DanhMucService.getByTenDanhMuc(tenDanhMuc);
      res.json(data);
    } catch (err) {
      logger.error(`Controller Error: getByTenDanhMuc failed (${tenDanhMuc})`, err);
      res.status(404).json({ message: err.message });
    }
  },
  create: async (req, res) => {
    logger.info("Controller: POST /danhmuc");
    try {
      const result = await DanhMucService.create(req.body);
      res.status(201).json(result);
    } catch (err) {
      logger.error("Controller Error: create failed", err);
      res.status(400).json({ message: err.message });
    }
  },
  update: async (req, res) => {
    const MaDanhMuc = req.params.id;
    logger.info(`Controller: PUT /danhmuc/${MaDanhMuc}`);
    try {
      const result = await DanhMucService.update(MaDanhMuc, req.body);
      res.json(result);
    } catch (err) {
      logger.error("Controller Error: update failed", err);
      res.status(400).json({ message: err.message });
    }
  },


   delete: async (req, res) => {
    const MaDanhMuc = req.params.id;
    logger.info(`Controller: DELETE /danhmuc/${MaDanhMuc}`);
    try {
      const result = await DanhMucService.delete(MaDanhMuc);
      res.json(result);
    } catch (err) {
      logger.error("Controller Error: delete failed", err);
      res.status(400).json({ message: err.message });
    }
  }
};
