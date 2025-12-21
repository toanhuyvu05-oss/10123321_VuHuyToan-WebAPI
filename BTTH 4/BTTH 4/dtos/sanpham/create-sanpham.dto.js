export class CreateSanPhamDTO {
  constructor({ Ma, Ten,DonGia,GiaBan,SoLuongCon,MaDanhMuc }) {
    this.Ma=Ma;
    this.Ten=Ten;
    this.DonGia=DonGia;
    this.GiaBan=GiaBan;
    this.SoLuongCon=SoLuongCon;
    this.MaDanhMuc = MaDanhMuc;
    
  }
}
