import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import { hanghoaController } from "../controllers/QLHH/hanghoa.controller.js";
import { giabanController } from "../controllers/QLHH/giaban.controller.js";
import { DanhMucController } from "../controllers/danhmuc.controller.js";
import { SanPhamController } from "../controllers/QLSP/sanpham.controller.js";
const router = Router();

// ----------------------- USERS -------------------------------------
router.get("/users", userController.getAll);
router.get("/users/:id", userController.getById);
router.post("/users", userController.create);
router.put("/users/:id", userController.update);
router.delete("/users/:id", userController.delete);

// ----------------------- HANGHOAS -------------------------------------
router.get("/hanghoas", hanghoaController.getAll);
router.get("/hanghoas/:MaLoai", hanghoaController.getByMaLoai);
router.get("/hanghoa:Tenloai", hanghoaController.getByTenLoai);
//------------------------GiaBan-----------------------------------------
// router.get("/",giabanController.getAll);
// router.get("/magb/:MaGB",giabanController.getByMaGB);
// router.get("/mahang/:MaHang", giabanController.getByMaHang);
// router.get("/current/:MaHang", giabanController.getCurrentPrice);
//------------------------DanhMuc---------------------------------------
router.get("/", DanhMucController.getAll);
router.get("/:MaDanhMuc", DanhMucController.getByMaDanhMuc);
router.get("/ten/:TenDanhMuc", DanhMucController.getByTenDanhMuc);
router.post("/MaDanhMuc", DanhMucController.create);
router.put("/:MaDanhMuc", DanhMucController.update);
router.delete("/:MaDanhMuc", DanhMucController.delete);
//------------------------SanPham--------------------------------------
router.get("/sanpham/:ma",SanPhamController.getByMa);
router.get("/sanphamDM/:ma",SanPhamController.getByMaDMtheoSP);
router.post("/sanpham",SanPhamController.create);
router.put("/sanpham/:ma ",SanPhamController.update);
router.delete("/sanpham/:ma",SanPhamController.delete);
router.get("/timkiem", SanPhamController.searchByTen);
router.get("/", SanPhamController.getPaginatedSorted); // GET /api/sanpham?page=&size=&sort=
router.get("/thongke/sanpham-danhmuc", SanPhamController.getCountByDanhMuc);

export default router;
