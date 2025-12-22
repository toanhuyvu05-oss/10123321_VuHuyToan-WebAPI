import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
  registerSchema,
  loginSchema,
} from "../validators/authens/auth.validator.js";

import { registerUser, loginUser } from "../controllers/auth.controller.js";
import { POLICIES } from "../utils/constants/policies.js";
import { authorizePolicy } from "../middlewares/policy.middleware.js";
//library
import { booksController } from "../controllers/books.controller.js";
import { loansController } from "../controllers/loans.controller.js";
const router = Router();

// ----------------------- AUTHENTICATION & AUTHORIZATION -------------------------------------
router.post("/register", validate(registerSchema), registerUser);
router.post("/login", validate(loginSchema), loginUser);

// ----------------------- USERS -------------------------------------
// Admin: xem tất cả users
router.get(
  "/users",
  authenticate,
  authorizePolicy(POLICIES.USER_VIEW_ALL),
  userController.getAll
);

// User hoặc Admin: xem chính mình
router.get(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_VIEW_SELF),
  userController.getById
);

// Tạo user mới (chỉ Admin)
router.post(
  "/users",
  authenticate,
  authorizePolicy(POLICIES.USER_CREATE),
  userController.create
);

// Cập nhật user (Admin hoặc chính mình)
router.put(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_UPDATE),
  userController.update
);

// Xóa user (chỉ Admin)
router.delete(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_DELETE),
  userController.delete
);

//------------------------Library----------------------------
 router.post("/books", booksController.create);
 router.get("/books", booksController.getAll);
 router.get("/books/:id", booksController.getById);
 router.put("/books/:id",booksController.update);
router.delete("/books/:id", booksController.delete);

// GET all books - Public hoặc có thể yêu cầu authenticate
router.get("/books", booksController.getAll);

// GET book by ID - Public hoặc có thể yêu cầu authenticate
router.get("/books/:id", booksController.getById);

// POST create book - Chỉ Admin
router.post(
  "/books",
  authenticate,
  authorizePolicy(POLICIES.BOOK_CREATE),
  booksController.create
);

// PUT update book - Chỉ Admin
router.put(
  "/books/:id",
  authenticate,
  authorizePolicy(POLICIES.BOOK_UPDATE),
  booksController.update
);

// DELETE book - Chỉ Admin
router.delete(
  "/books/:id",
  authenticate,
  authorizePolicy(POLICIES.BOOK_DELETE),
  booksController.delete
);
// GET /api/loans - Xem danh sách
router.get("/", loansController.getAll);
// POST /api/loans - Tạo phiếu mượn
// Policy: member
router.post("/", authenticate, authorizePolicy("member"), loansController.create);
// POST /api/loans/:id/return - Trả sách
router.post("/:id/return", authenticate, authorizePolicy("member"), loansController.return);
// GET /api/loans/:id - Xem chi tiết
router.get("/:id", loansController.getById);
// DELETE /api/loans/:id - Xóa
router.delete("/:id", loansController.delete);

// GET all loans - Admin xem tất cả, Member xem của mình
router.get(
  "/loans",
  authenticate,
  authorizePolicy(POLICIES.LOAN_VIEW_ALL),
  loansController.getAll
);

// GET loan by ID - Admin hoặc Member (loan của mình)
router.get(
  "/loans/:id",
  authenticate,
  authorizePolicy(POLICIES.LOAN_VIEW_SELF),
  loansController.getById
);

// POST create loan - Member mượn sách
router.post(
  "/loans",
  authenticate,
  authorizePolicy(POLICIES.LOAN_CREATE),
  loansController.create
);

// POST return loan - Member trả sách
router.post(
  "/loans/:id/return",
  authenticate,
  authorizePolicy(POLICIES.LOAN_RETURN),
  loansController.return
);

// DELETE loan - Chỉ Admin
router.delete(
  "/loans/:id",
  authenticate,
  authorizePolicy(POLICIES.LOAN_DELETE),
  loansController.delete
);
export default router;
