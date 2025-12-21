import { z } from "zod";

export const createGiaoVienSchema = z.object({
  MAGV: z
    .string({ required_error: "MAGV is required" })
    .max(20, "MAGV must be <= 20 characters"),

  TENGV: z
    .string({ required_error: "TENGV is required" })
    .max(100, "TENGV must be <= 100 characters"),
});

export function validateCreateGiaoVien(data) {
  return createGiaoVienSchema.parse(data);
}
