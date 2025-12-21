
import { PhongBanService } from "../../services/QLNV/phongban.service.js";
import { UpdatePhongBanDTO } from "../dtos/phongban/updatephongban.dto.js";
import { logger } from "../../config/logger.js";
import {validateCreatePhongBan} from "../validators/phongban.validator.js";
export const SanPhamController = {

  // GET /api/phongban
  getAll: async (req, res) => {
    try {
      const data = await PhongBanService.getAll();
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Lỗi lấy danh sách phòng ban" });
    }
  },

  // GET /api/phongban/:mapb
  getByMa: async (req, res) => {
    try {
      const { mapb } = req.params;
      const data = await PhongBanService.getByMa(mapb);

      if (!data) {
        return res.status(404).json({ message: "Không tìm thấy phòng ban" });
      }

      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Lỗi lấy phòng ban" });
    }
  },

  create: async (req, res) => {
    try {
      logger.info("Controller: POST /api/phongban");

      const validData = validateCreatePhongBan(req.body);

      const result = await PhongBanService.create(validData);

      res.status(201).json({
        message: "Thêm phòng ban thành công",
        data: result
      });

    } catch (err) {
      logger.error("Controller Error: create failed", err);
      res.status(400).json({ message: err.message });
    }
  },

  // PUT /api/sanpham/:ma  (Bước 6)
  update: async (req, res) => {
    try {
      const { mapb } = req.params;
      logger.info(`Controller: PUT /api/phongban/${mapb}`);

      const dto = new UpdatePhongBanDTO(req.body);

      const result = await PhongBanService.update(mapb, dto);

      res.json({
        message: "Cập nhật thành công",
        data: result
      });

    } catch (err) {
      logger.error(`Controller Error: update failed (${mapb})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  // DELETE /api/sanpham/:ma  (Bước 7)
  delete: async (req, res) => {
    try {
      const { mapb } = req.params;
      logger.info(`Controller: DELETE /api/phongban/${mapb}`);

      const result = await SanPhamService.delete(mapb);

      res.json({
        message: "Xóa phong ban thành công",
        data: result
      });

    } catch (err) {
      logger.error(`Controller Error: delete failed (${mapb})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};
