import { z } from "zod";

export const createSanPhamSchema = z.object({
  Ten: z
    .string({ required_error: "Ten is required" })
    .max(100),
  DonGia: z
    .number({ required_error: "DonGia is required" })
    .positive(),
  GiaBan: z .number().optional(),
  SoLuongCon: z.number().int() .min(0),
  MaDanhMuc: z .number().int().optional()
});

export function validateCreateSanPham(data) {
  return createSanPhamSchema.parse(data);
}

