import { z } from "zod";

export const createPhongBanSchema = z.object({
  MAPB: z.string({ required_error: "MaDanhMuc is required" }),
  TENPB: z.string({required_error: "TenDanhMuc is required" }).max(100),
});

export function validateCreatePhongBan(data) {
  return createPhongBanSchema.parse(data);
}
