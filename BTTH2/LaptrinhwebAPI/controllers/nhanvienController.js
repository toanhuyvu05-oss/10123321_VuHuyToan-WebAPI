import { nhanvienRepo } from "../repositories/nhanvienRepo.js";

// Lấy toàn bộ nhân viên
export const getAllNhanVien = async (req, res) => {
  try {
    const data = await nhanvienRepo.getAll();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Lấy nhân viên theo maNV
export const getNhanVienById = async (req, res) => {
  const { maNV } = req.params;
  try {
    const nv = await nhanvienRepo.getById(maNV);
    if (!nv) {
      return res.status(404).json({ message: "Không tìm thấy nhân viên" });
    }
    res.status(200).json(nv);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
// lay nhan vien theo ten
// export const getNhanVienByName = async (req, res) => {
//   const { TenNV } = req.params;
//   try {
//     const nv = await nhanvienRepo.getByName(TenNV);
//     if (!nv) {
//       return res.status(404).json({ message: "Không tìm thấy nhân viên" });
//     }
//     res.status(200).json(nv);
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
// lay nv theo Ten va SDT
export const searchNhanVien = async (req, res) => {
  const { keyword } = req.params;

  try {
    const result = await nhanvienRepo.getByKeyword(keyword);

    if (result.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy nhân viên" });
    }

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
// lay nv theo gioi tinh
  export const searchGT = async (req, res) => {
  const { gt } = req.params;

  try {
    const result = await nhanvienRepo.getByGT(gt);

    if (result.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy nhân viên" });
    }

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
//lay nhan vien theo email.
  export const searchEmail = async (req, res) => {
  const { email } = req.params;

  try {
    const result = await nhanvienRepo.getByEmail(email);

    if (result.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy nhân viên" });
    }

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
// Tìm nhân viên theo ngày sinh
export const searchByNgaySinh = async (req, res) => {
  const { ngay } = req.params; // ngày theo định dạng 'YYYY-MM-DD' hoặc 'YYYY-MM'

  try {
    const result = await nhanvienRepo.getByNgaySinh(ngay);

    if (result.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy nhân viên" });
    }

    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

