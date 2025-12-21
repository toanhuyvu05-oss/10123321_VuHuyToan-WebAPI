import { z } from "zod";

export const createGiaBanSchema = z.object({
  MaGB: z.string({ required_error: "MaGB is required" }).max(30),
  MaHang: z.string({ required_error: "MaHang is required" }).max(30),
  Gia: z.number({ required_error: "Gia is required" }).int().positive(),
  DVTinh: z.string({ required_error: "DVTinh is required" }).max(30)
});

export function validateCreateGiaBan(data) {
  return createGiaBanSchema.parse(data);
}
