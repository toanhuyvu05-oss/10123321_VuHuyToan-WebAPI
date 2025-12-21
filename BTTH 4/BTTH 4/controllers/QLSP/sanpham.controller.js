
import { SanPhamService } from "../../services/QLSP/sanpham.service.js";
import { UpdateSanPhamDTO } from "../dtos/sanpham/updatesanpham.dto.js";
import { logger } from "../../config/logger.js";
import {validateCreateSanPham} from "../validators/sanpham.validator.js";
export const SanPhamController = {

  // GET /api/sanpham
  getAll: async (req, res) => {
    try {
      const data = await SanPhamService.getAll();
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Lỗi lấy danh sách sản phẩm" });
    }
  },

  // GET /api/sanpham/:ma
  getByMa: async (req, res) => {
    try {
      const { ma } = req.params;
      const data = await SanPhamService.getByMa(ma);

      if (!data) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
      }

      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Lỗi lấy chi tiết sản phẩm" });
    }
  },
  getByMaDMtheoSP:async(req,res)=>{
    try{
        const{madanhmuc}=req.params;
        const data=await SanPhamService.getByMaDanhMuc(madanhmuc);
        if(!data || data.lenght===0){
            return res.status(404).json({message:"Khong tim thay san pham theo ma danh muc"});
        }
        res.json(data);

    }catch(err){
        res.status(500).json({message:"Loi lay san pham theo ma danh muc"});
    }
  },
    //Buoc 8 lay theo ten gan dung
  searchByTen: async (req, res) => {
    try {
        const { ten } = req.query; // lấy từ query param
        if (!ten) {
            return res.status(400).json({ message: "Thiếu tham số 'ten'" });
        }

        const data = await SanPhamService.searchByTen(ten);

        res.json(data);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
},
//phan trang
getPaginatedSorted: async (req, res) => {
    try {
        const { page = 1, size = 10, sort = "Gia,ASC" } = req.query;
        const data = await SanPhamService.getAllPaginatedSorted(page, size, sort);
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
},
//10 thong ke sp theo danh muc
getCountByDanhMuc: async (req, res) => {
    try {
        const data = await SanPhamService.getCountByDanhMuc();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
},


    // POST /api/sanpham  (Bước 5)
  create: async (req, res) => {
    try {
      logger.info("Controller: POST /api/sanpham");

      const validData = validateCreateSanPham(req.body);

      const result = await SanPhamService.create(validData);

      res.status(201).json({
        message: "Thêm sản phẩm thành công",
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
      const { ma } = req.params;
      logger.info(`Controller: PUT /api/sanpham/${ma}`);

      const dto = new UpdateSanPhamDTO(req.body);

      const result = await SanPhamService.update(ma, dto);

      res.json({
        message: "Cập nhật thành công",
        data: result
      });

    } catch (err) {
      logger.error(`Controller Error: update failed (${ma})`, err);
      res.status(400).json({ message: err.message });
    }
  },

  // DELETE /api/sanpham/:ma  (Bước 7)
  delete: async (req, res) => {
    try {
      const { ma } = req.params;
      logger.info(`Controller: DELETE /api/sanpham/${ma}`);

      const result = await SanPhamService.delete(ma);

      res.json({
        message: "Xóa sản phẩm thành công",
        data: result
      });

    } catch (err) {
      logger.error(`Controller Error: delete failed (${ma})`, err);
      res.status(404).json({ message: err.message });
    }
  },
};
