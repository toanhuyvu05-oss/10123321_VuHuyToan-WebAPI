import { z } from "zod";

export const updatePhongBanSchema = z.object({
  TENPB: z.string({required_error: "TenDanhMuc is required" }).max(100),
});

export function updateCreatePhongBan(data) {
  return updatePhongBanSchema.parse(data);
}
