import { LopHocRepository } from "../repositories/lophoc.repository.js";
import { LOPHOCDTO } from "../../dtos/lophoc/lophoc.dto.js";
import { logger } from "../../config/logger.js";

export const LopHocService = {
  getAllLopHoc: async () => {
    logger.info("Service: Getting all LopHoc");
    const LopHoc = await LopHocRepository.getAll();
    return LopHoc.map((u) => new LOPHOCDTODTO(u));
  },

  getByKIHIEU: async (KYHIEU) => {
    logger.info(`Service: Getting LopHoc by KYHIEU ${KYHIEU}`);
    const LopHoc = await LopHocRepository.getByKIHIEU(KYHIEU);

    if (!LopHoc) {
      logger.warn(`Service Warning: LopHoc ${KYHIEU} not found`);
      throw new Error("LopHoc not found");
    }

    return new LOPHOCDTO(LopHoc);
  }
};
