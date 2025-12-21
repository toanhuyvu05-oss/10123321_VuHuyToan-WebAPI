// File: giaban.service.js
import { giabanRepository } from "../repositories/giaban.repository.js";
import { GiaBanDTO } from "../dtos/giaban/giaban.dto.js";
import { logger } from "../config/logger.js";

export const giabanService = {
    // ============================================
    // 1. Lấy tất cả giá bán
    // ============================================
    getAllGiaBan: async () => {
        logger.info("Service: Getting all giaban records");
        const giabans = await giabanRepository.getAll();

        // map từng record sang DTO
        return giabans.map((g) => new GiaBanDTO(g));
    },

    // ============================================
    // 2. Lấy theo MaGB
    // ============================================
    getByMaGB: async (MaGB) => {
        logger.info(`Service: Getting GiaBan by MaGB = ${MaGB}`);

        const giaban = await giabanRepository.getByMaGB(MaGB);

        if (!giaban) {
            logger.warn(`Service Warning: GiaBan with MaGB ${MaGB} not found`);
            throw new Error(`Không tìm thấy giá bán với MaGB = ${MaGB}`);
        }

        return new GiaBanDTO(giaban);
    },

    // ============================================
    // 3. Lấy danh sách giá theo MaHang
    // ============================================
    getByMaHang: async (MaHang) => {
        logger.info(`Service: Getting GiaBan list for MaHang = ${MaHang}`);

        const giabans = await giabanRepository.getByMaHang(MaHang);

        if (!giabans || giabans.length === 0) {
            logger.warn(`Service Warning: GiaBan for MaHang ${MaHang} not found`);
            throw new Error(`Không tìm thấy giá bán của sản phẩm MaHang = ${MaHang}`);
        }

        return giabans.map((g) => new GiaBanDTO(g));
    },

    // ============================================
    // 4. Lấy giá hiện tại của mặt hàng (giá mới nhất)
    // ============================================
    getCurrentPriceByMaHang: async (MaHang) => {
        logger.info(`Service: Getting current price for MaHang = ${MaHang}`);

        const giaban = await giabanRepository.getCurrentPriceByMaHang(MaHang);

        if (!giaban) {
            logger.warn(`Service Warning: No current price found for MaHang ${MaHang}`);
            throw new Error(`Không có giá hiện tại cho sản phẩm MaHang = ${MaHang}`);
        }

        return new GiaBanDTO(giaban);
    }
};
