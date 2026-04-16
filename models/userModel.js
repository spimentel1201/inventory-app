const pool = require('../config/db');

const findByUsername = async (username) => {
  const [rows] = await pool.query(
    'SELECT * FROM usuarios WHERE username = ?',
    [username]
  );
  return rows[0] || null;
};

const createUser = async (username, passwordHash) => {
  const [result] = await pool.query(
    'INSERT INTO usuarios (username, password_hash) VALUES (?, ?)',
    [username, passwordHash]
  );
  return result.insertId;
};

module.exports = { findByUsername, createUser };
