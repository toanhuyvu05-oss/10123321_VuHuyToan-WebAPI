import express from "express";
import { getUsers } from "../controllers/userController.js";
import { getAllNhanVien,getNhanVienById,searchNhanVien,searchGT,searchEmail,searchByNgaySinh } from "../controllers/nhanvienController.js";
import {
  getAllSach,getSachById, createSach,updateSach,  deleteSach, searchByTenSach,searchByTacGia,searchByNXB,getNewBooks
} from "../controllers/BookController.js";
import { getsinhvien, getsinhvientheotensinhvien, getsinhvientheodiachi, getsinhvientren20} from "../controllers/sinhvienController.js";
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Welcome to API route" });
});

// -----------------------users---------------------------
// Route: GET /api/users
router.get("/users/", getUsers);
// Route: GET /api/users/:id
//------------------------NhanVien------------------------
router.get("/nhanvien", getAllNhanVien);
router.get("/nhanvien/search/:keyword", searchNhanVien);
router.get("/nhanvien/searchGT/:keyword", searchGT);
router.get("/nhanvien/:maNV", getNhanVienById);
router.get("/nhanvien/searchNgay/:ngay", searchByNgaySinh);
router.get("/nhanvien/searchEmail/:email", searchEmail);
//---------------------Sach------------------------
//CRUD
router.get("/sach", getAllSach);
router.get("/sach/:MASH", getSachById);
router.post("/sach", createSach);
router.put("/sach/:MASH", updateSach);
router.delete("/sach/:MASH", deleteSach);

// Search
router.get("/sach/searchTen/:tensach", searchByTenSach);
router.get("/sach/searchTacGia/:tacgia", searchByTacGia);
router.get("/sach/searchNXB/:nhaxb", searchByNXB);
router.get("/sach/newbooks", getNewBooks);
//---------------------SV-----------------------------
router.get("/sinhvien/", getsinhvien);
router.get("/sinhvien/theotensv", getsinhvientheotensinhvien);
router.get("/sinhvien/theodiachisv", getsinhvientheodiachi);
router.get("/sinhvien/thongkesv", getsinhvientren20);

export default router;
