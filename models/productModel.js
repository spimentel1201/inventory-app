const pool = require('../config/db');

const getAll = async () => {
  const [rows] = await pool.query('SELECT * FROM productos ORDER BY id DESC');
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async ({ nombre, descripcion, precio, stock, imagen }) => {
  const [result] = await pool.query(
    'INSERT INTO productos (nombre, descripcion, precio, stock, imagen) VALUES (?, ?, ?, ?, ?)',
    [nombre, descripcion, precio, stock, imagen]
  );
  return result.insertId;
};

const update = async (id, { nombre, descripcion, precio, stock, imagen }) => {
  await pool.query(
    'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ?, imagen = ? WHERE id = ?',
    [nombre, descripcion, precio, stock, imagen, id]
  );
};

const remove = async (id) => {
  await pool.query('DELETE FROM productos WHERE id = ?', [id]);
};

module.exports = { getAll, findById, create, update, remove };
