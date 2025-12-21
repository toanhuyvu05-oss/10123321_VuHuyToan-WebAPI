import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import { hanghoaController } from "../controllers/hanghoa.controller.js";
import { giabanController } from "../controllers/giaban.controller.js";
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
router.get("/",giabanController.getAll);
router.get("/magb/:MaGB",giabanController.getByMaGB);
router.get("/mahang/:MaHang", giabanController.getByMaHang);
router.get("/current/:MaHang", giabanController.getCurrentPrice);
export default router;
