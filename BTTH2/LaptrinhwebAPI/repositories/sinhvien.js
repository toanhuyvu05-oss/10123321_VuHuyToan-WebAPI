import { pool } from "../services/mysql.js";

//Lay sinh vien
export const sinhvienRepo = {
    getSinhvien: async () => {
        const db = pool; 
        const ketqua = db.query("SELECT * FROM SINHVIEN"); 
        return ketqua;
    },
    getSinhvientheoten: async (tensv) => {
        const db = pool;
        const query = "SELECT * FROM SINHVIEN WHERE TenSV LIKE ?";
        const [kq] = await db.query(query, [`%${tensv}%`]);
        return kq;
    },
    getSinhvientheodiachi: async (diachi) => {
        const db = pool;
        const query = "SELECT * FROM SINHVIEN WHERE DiaChi LIKE ?";
        const [kq] = await db.query(query, [`%${diachi}%`]);
        return kq;
    },
    getSinhvientren20: async () => {
        const db = pool;
        const query = 'SELECT * FROM SINHVIEN WHERE TIMESTAMPDIFF(YEAR, NgaySinh, CURDATE()) > 20';
        const [kq] = await db.query(query);
        return kq;
    }
};