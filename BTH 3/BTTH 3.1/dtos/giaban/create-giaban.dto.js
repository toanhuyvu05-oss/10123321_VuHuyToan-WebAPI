export class CreateGiaBanDTO {
  constructor({ MaGB, MaHang, Gia, DVTinh }) {
    this.MaGB = MaGB;
    this.MaHang = MaHang;
    this.Gia = Gia;
    this.DVTinh = DVTinh;
    this.NgayBD=NgayBD;
    this.NgayKT=NgayKT;
  }
}
