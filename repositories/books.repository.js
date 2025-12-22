import { pool } from "../config/database.js";

export const booksRepository = {
  create: async (data) => {
    const { title, author, total_copies, available_copies } = data;
    const [result] = await pool.query(
      `
      INSERT INTO books (title, author, total_copies, available_copies)
      VALUES (?, ?, ?, ?)
      `,
      [title, author, total_copies, available_copies]
    );
    return result.insertId;
  },

  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM books");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query(
      "SELECT * FROM books WHERE id = ?",
      [id]
    );
    return rows[0];
  },

  updateById: async (id, data) => {
    const fields = [];
    const values = [];

    for (const key in data) {
      fields.push(`${key} = ?`);
      values.push(data[key]);
    }

    values.push(id);

    const [result] = await pool.query(
      `
      UPDATE books
      SET ${fields.join(", ")}
      WHERE id = ?
      `,
      values
    );

    return result.affectedRows;
  },

  deleteById: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM books WHERE id = ?",
      [id]
    );
    return result.affectedRows;
  },
};
