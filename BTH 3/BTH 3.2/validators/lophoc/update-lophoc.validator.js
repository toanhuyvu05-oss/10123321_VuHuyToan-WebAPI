import { z } from "zod";

export const updateLopHocSchema = z.object({
  KYHIEU: z
    .string({ required_error: "KYHIEU is required" })
    .max(20, "KYHIEU must be <= 20 characters"),

  TENMONHOC: z
    .string({ required_error: "TENMONHOC is required" })
    .max(100, "TENMONHOC must be <= 100 characters"),

  THOIGIAN: z
    .string({ required_error: "THOIGIAN is required" })
    .min(4, "THOIGIAN must be at least 4 characters")
});

export function validateUpdateLopHoc(data) {
  return updateLopHocSchema.parse(data);
}
