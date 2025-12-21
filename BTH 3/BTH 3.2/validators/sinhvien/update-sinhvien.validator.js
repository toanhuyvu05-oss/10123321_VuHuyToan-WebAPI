import { z } from "zod";

export const updateSinhVienSchema = z.object({
  MaSV: z
    .string({ required_error: "MaSV is required" })
    .max(20, "MaSV must be <= 20 characters"),

  HoTen: z
    .string({ required_error: "HoTen is required" })
    .max(100, "HoTen must be <= 100 characters")
});

export function validateUpdateSinhVien(data) {
  return updateSinhVienSchema.parse(data);
}
