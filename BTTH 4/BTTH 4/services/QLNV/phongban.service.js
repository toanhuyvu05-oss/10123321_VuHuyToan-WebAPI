// File: hanghoa.service.js (Đã sửa)
import { PhongBanRepository } from "../../repositories/QLNV/phongban.repository.js";
import { PhongBanDTO } from "../../dtos/phongban/phongban.dto.js";
import { logger } from "../../config/logger.js";

export const PhongBanService = {
    getAllPhongBan : async () => {
        logger.info("Service: Getting all PhongBan");
        const phongban = await PhongBanRepository.getAll();
        return phongban.map((u) => new PhongBanDTO(u));
    },

    // Hàm được sửa để lấy hàng hóa theo Tên Loại (Sửa tên hàm cho đúng)
    getByTenPB: async (TENPB) => {
        logger.info(`Service: Getting PhongBan by TENPB ${TENPB}`);
        
        // 1. Gọi đúng repository và lưu kết quả vào biến có tên khác (ví dụ: hanghoas)
        const phongban = await PhongBanRepository.getByTenPB(TENPB);
        if (!phongban || phongban.length === 0) {
            logger.warn(`Service Warning: Phongban by TENPB ${TENPB} not found`);
            // Ném lỗi với thông báo rõ ràng hơn
            throw new Error(`Không tìm thấy phòng ban : ${TENPB}`); 
        }
        // 2. Trả về mảng DTO (vì getByTenLoai trả về nhiều hàng hóa)
        return phongban.map((u) => new PhongBanDTO(u));
    }
};