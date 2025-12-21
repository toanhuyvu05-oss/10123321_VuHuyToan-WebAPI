import { sinhvienRepository } from "../../repositories/QLSV/sinhvien.repository.js";
import { SinhVienDTO } from "../../dtos/sinhvien/sinhvien.dtos.js";
import { logger } from "../../config/logger.js";

export const SinhVienService = {
  getAllMASV: async (MASV) => {
    logger.info(`Service: Getting sinhvien by MASV ${MASV}`);
    const sinhvien = await sinhvienRepository.getAll(MASV);
    return sinhvien.map((u) => new SinhVienDTO(u));
  },

  getByHOTEN: async (HOTEN) => {
    logger.info(`Service: Getting sinhvien by HOTEN ${HOTEN}`);
    const HoTen = await sinhvienRepository.getByMaLoai(HOTEN);

    if (!HoTen) {
      logger.warn(`Service Warning: hanghoa ${HOTEN} not found`);
      throw new Error("hanghoa not found");
    }

    return new HangHoaDTO(HoTen);
  }
};
