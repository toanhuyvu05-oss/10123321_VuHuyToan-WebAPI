import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import { hanghoaController } from "../controllers/hanghoa.controller.js";
import { sinhVienController } from "../controllers/sinhvien.controller.js";
import { LopHocController } from "../controllers/lophoc.controller.js";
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
//-------------------------Sinhvien--------------------------------------
router.get("/", sinhVienController.getAll);
router.get("/:MASV", sinhVienController.getByMASV);
//-------------------------lophoc-------------------------------------
router.get("/", LopHocController.getAll);
router.get("/kyhieu/:KYHIEU", LopHocController.getByKYHIEU);
router.get("/tenmonhoc/:TENMONHOC", LopHocController.getByTENMONHOC);
router.get("/thoigian/:THOIGIAN", LopHocController.getByTHOIGIAN);
export default router;
