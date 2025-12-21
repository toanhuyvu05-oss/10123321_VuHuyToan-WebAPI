export const updateSanPhamSchema = z.object({
  Ten: z.string().max(100).optional(),
  DonGia: z.number().positive().optional(),
  GiaBan: z.number().optional(),
  SoLuongCon: z.number().int().min(0).optional(),
  MaDanhMuc: z.number().int().optional()
});

export function validateUpdateSanPham(data) {
  return updateSanPhamSchema.parse(data);
}
