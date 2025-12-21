import { hanghoaRepository } from "../../repositories/QLHH/hanghoa.repository.js";
import { HangHoaDTO } from "../../dtos/hanghoas/hanghoa.dto.js";
import { logger } from "../../config/logger.js";

export const hanghoaService = {
  getAllhanghoas: async () => {
    logger.info("Service: Getting all hanghoas");
    const hanghoas = await hanghoaRepository.getAll();
    return hanghoas.map((u) => new HangHoaDTO(u));
  },

  gethanghoaByTenLoai: async (TenLoai) => {
    logger.info(`Service: Getting hanghoa by MaLoai ${TenLoai}`);
    const TenLoai = await hanghoaRepository.getByMaLoai(TenLoai);

    if (!TenLoai) {
      logger.warn(`Service Warning: hanghoa ${TenLoai} not found`);
      throw new Error("hanghoa not found");
    }

    return new HangHoaDTO(hanghoa);
  }
};
