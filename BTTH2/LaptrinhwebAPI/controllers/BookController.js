import { searchBookRepo } from "../repositories/searchBookRepo.js";

// Lấy tất cả sách
export const getAllSach = async (req, res) => {
  try {
    const data = await searchBookRepo.getAll();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Lấy sách theo MASH
export const getSachById = async (req, res) => {
  const { MASH } = req.params;
  try {
    const sach = await searchBookRepo.getById(MASH);
    if (!sach) return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json(sach);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Tạo sách mới
export const createSach = async (req, res) => {
  try {
    const id = await searchBookRepo.create(req.body);
    res.status(201).json({ message: "Tạo sách thành công", MASH: id });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Cập nhật sách
export const updateSach = async (req, res) => {
  const { MASH } = req.params;
  try {
    const affected = await searchBookRepo.update(MASH, req.body);
    if (affected === 0) return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json({ message: "Cập nhật thành công" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Xóa sách
export const deleteSach = async (req, res) => {
  const { MASH } = req.params;
  try {
    const affected = await searchBookRepo.delete(MASH);
    if (affected === 0) return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json({ message: "Xóa thành công" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Search theo TENSACH
export const searchByTenSach = async (req, res) => {
  const { tensach } = req.params;
  try {
    const rows = await searchBookRepo.getByTenSach(tensach);
    if (rows.length === 0) return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Search theo TACGIA
export const searchByTacGia = async (req, res) => {
  const { tacgia } = req.params;
  try {
    const rows = await searchBookRepo.getByTacGia(tacgia);
    if (rows.length === 0) return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Search theo NHAXB
export const searchByNXB = async (req, res) => {
  const { nhaxb } = req.params;
  try {
    const rows = await searchBookRepo.getByNXB(nhaxb);
    if (rows.length === 0) return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Lấy sách mới 5 năm gần nhất
export const getNewBooks = async (req, res) => {
  try {
    const rows = await searchBookRepo.getNewBooks();
    if (rows.length === 0) return res.status(404).json({ message: "Không có sách mới" });
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
