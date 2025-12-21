// File: hanghoa.service.js (Đã sửa)
import { hanghoaRepository } from "../../repositories/QLHH/hanghoa.repository.js";
import { HangHoaDTO } from "../../dtos/hanghoas/hanghoa.dto.js";
import { logger } from "../../config/logger.js";

export const hanghoaService = {
    getAllhanghoas: async () => {
        logger.info("Service: Getting all hanghoas");
        const hanghoas = await hanghoaRepository.getAll();
        // Repository trả về mảng, nên mapping tất cả
        return hanghoas.map((u) => new HangHoaDTO(u));
    },

    // Hàm được sửa để lấy hàng hóa theo Tên Loại (Sửa tên hàm cho đúng)
    getByTenLoai: async (TenLoai) => {
        logger.info(`Service: Getting hanghoas by TenLoai ${TenLoai}`);
        
        // 1. Gọi đúng repository và lưu kết quả vào biến có tên khác (ví dụ: hanghoas)
        const hanghoas = await hanghoaRepository.getByTenLoai(TenLoai);

        if (!hanghoas || hanghoas.length === 0) {
            logger.warn(`Service Warning: hanghoa by TenLoai ${TenLoai} not found`);
            // Ném lỗi với thông báo rõ ràng hơn
            throw new Error(`Không tìm thấy hàng hóa thuộc loại: ${TenLoai}`); 
        }

        // 2. Trả về mảng DTO (vì getByTenLoai trả về nhiều hàng hóa)
        return hanghoas.map((u) => new HangHoaDTO(u));
    }
};