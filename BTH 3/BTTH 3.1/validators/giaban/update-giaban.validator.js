import { z } from "zod";

export const updateGiaBanSchema = z.object({
  Gia: z.number({ required_error: "Gia is required" }).int().gt(0),
  DVTinh: z.string().max(30).optional()
});

export function validateUpdateGiaBan(data) {
  return updateGiaBanSchema.parse(data);
}
