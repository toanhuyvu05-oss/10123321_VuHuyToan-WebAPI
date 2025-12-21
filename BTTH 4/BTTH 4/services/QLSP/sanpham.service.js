// File: danhmuc.service.js
import { SanPhamRepository } from "../../repositories/QLSP/sanpham.repository.js";
import { SanPhamDTO } from "../../dtos/sanpham/sanpham.dto.js";
import { logger } from "../../config/logger.js";

export const SanPhamService = {
  // Lấy tất cả danh mục
  getAll: async () => {
    logger.info("Service: Getting all sanpham");
    const sanpham = await SanPhamRepository.getAll();
    return sanpham.map((u) => new SanPhamDTO(u));
  },
 getByMa: async (Ma) => {
    logger.info(`Service: Getting SanPham by Ma ${Ma}`);
    const sanpham = await SanPhamRepository.getMaSp(Ma);
    if (!sanpham) throw new Error(`Không tìm thấy SanPham với Ma = ${Ma}`);
    return new SanPhamDTO(sanpham);
},
  //lay theo ten gan dung
searchByTen: async (ten) => {
    logger.info(`Service: Searching products by name: ${ten}`);
    const sanpham = await SanPhamRepository.getByTen(ten);
    if (!sanpham || sanpham.length === 0) {
        throw new Error(`Không tìm thấy sản phẩm chứa: ${ten}`);
    }
    return sanpham; // có thể map sang DTO nếu muốn
},
  // Lấy theo tên danh mục
  getByTen: async (Ten) => {
    logger.info(`Service: Getting SanPham by Ten ${Ten}`);
    const sanpham = await SanPhamRepository.getByTen(Ten);
    if (!sanpham || sanpham.length === 0) {
      logger.warn(`Service Warning: SanPham ${Ten} not found`);
      throw new Error(`Không tìm thấy SanPham: ${Ten}`);
    }
    return sanpham.map((u) => new SanPhamDTO(u));
  },
  getByMaDanhMuc:async(MaDanhMuc)=>{
    logger.info(`Service : Getting SanPham by MaDanhMuc ${MaDanhMuc}`);
    const sanpham=await SanPhamRepository.getByMaDanhMuc(MaDanhMuc);
    if(!sanpham || sanpham.length===0)
    {
        logger.warn(`Service Warning : SanPham ${MaDanhMuc} not found`);
        throw new Error(`Khong tim thay san pham theo MaDanhMuc :${MaDanhMuc}`);
    }
    return sanpham
  },
  //phan trang
  getAllPaginatedSorted: async (page, size, sort) => {
    let [field, order] = sort ? sort.split(",") : ["Gia", "ASC"];
    order = order.toUpperCase() === "DESC" ? "DESC" : "ASC";
    return await SanPhamRepository.getAllPaginatedSorted(page, size, field, order);
},
  //10 Lay sp theo danh muc
  getCountByDanhMuc: async () => {
    return await SanPhamRepository.getCountByDanhMuc();
},

    create: async (data) => {
    return await SanPhamRepository.create(data);
  },

  update: async (Ma, data) => {
    const db = await pool;
    const [result] = await db.query("UPDATE SanPham SET ? WHERE Ma = ?", [data, Ma]);
    return result.affectedRows;
},

delete: async (Ma) => {
    const db = await pool;
    const [result] = await db.query("DELETE FROM SanPham WHERE Ma = ?", [Ma]);
    return result.affectedRows;
}


};
