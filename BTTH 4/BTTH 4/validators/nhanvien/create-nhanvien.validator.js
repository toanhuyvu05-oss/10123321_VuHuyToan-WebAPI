import { z } from "zod";

export const createNhanVienSchema = z.object({
  MANV: z.string({ required_error: "MANV is required" })
    .max(20, "MANV không được vượt quá 20 ký tự"),
  HOTEN: z.string({ required_error: "HOTEN is required" })
    .max(100, "HOTEN không được vượt quá 100 ký tự"),
  NGAYSINH: z.string().optional(),
  PHAI: z.enum(["Nam", "Nu"]).optional(),
  DIACHI: z.string()
    .max(255, "DIACHI không được vượt quá 255 ký tự")
    .optional(),
  MAPB: z.string()
    .max(20, "MAPB không được vượt quá 20 ký tự")
    .optional()
});

export function validateCreateNhanVien(data) {
  return createNhanVienSchema.parse(data);
}