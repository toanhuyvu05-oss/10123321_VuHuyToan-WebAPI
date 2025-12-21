// File: danhmuc.service.js
import { DanhMucRepository } from "../../repositories/danhmuc.repository.js";
import { DanhMucDTO } from "../../dtos/danhmuc/danhmuc.dto.js";
import { logger } from "../../config/logger.js";

export const DanhMucService = {
  // Lấy tất cả danh mục
  getAllDanhMuc: async () => {
    logger.info("Service: Getting all DanhMuc");
    const danhmuc = await DanhMucRepository.getAll();
    return danhmuc.map((u) => new DanhMucDTO(u));
  },
  getByMaDanhMuc: async (MaDanhMuc) => {
    logger.info(`Service: Getting DanhMuc by MaDanhMuc ${MaDanhMuc}`);
    return await DanhMucRepository.getByMaDanhMuc(MaDanhMuc);
  },
  // Lấy theo tên danh mục
  getByTenDanhMuc: async (TenDanhMuc) => {
    logger.info(`Service: Getting DanhMuc by TenDanhMuc ${TenDanhMuc}`);
    
    const danhmuc = await DanhMucRepository.getByTenDanhMuc(TenDanhMuc);

    if (!danhmuc || danhmuc.length === 0) {
      logger.warn(`Service Warning: DanhMuc ${TenDanhMuc} not found`);
      throw new Error(`Không tìm thấy danh mục: ${TenDanhMuc}`);
    }

    return danhmuc.map((u) => new DanhMucDTO(u));
  },
    create: async (data) => {
    return await DanhMucRepository.create(data);
  },

  update: async (MaDanhMuc, data) => {
    const affected = await DanhMucRepository.update(MaDanhMuc, data);
    if (affected === 0) throw new Error("Không tìm thấy để cập nhật");
    return { message: "Cập nhật thành công" };
  },

  delete: async (MaDanhMuc) => {
    const affected = await DanhMucRepository.delete(MaDanhMuc);
    if (affected === 0) throw new Error("Không tìm thấy để xóa");
    return { message: "Xóa thành công" };
  }

};
