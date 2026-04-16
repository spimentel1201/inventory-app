const bcrypt    = require('bcryptjs');
const jwt       = require('jsonwebtoken');
const userModel = require('../models/userModel');

const attachAuthCookie = (res, payload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
  });
  res.cookie('token', token, {
    httpOnly: true,
    secure:   process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge:   8 * 60 * 60 * 1000,
  });
};

const getRegister = (_req, res) => res.render('register', { error: null });

const postRegister = async (req, res) => {
  const { username, password, confirmPassword } = req.body;

  if (!username || !password || !confirmPassword) {
    return res.render('register', { error: 'Todos los campos son obligatorios.' });
  }
  if (password.length < 6) {
    return res.render('register', { error: 'La contraseña debe tener al menos 6 caracteres.' });
  }
  if (password !== confirmPassword) {
    return res.render('register', { error: 'Las contraseñas no coinciden.' });
  }

  try {
    const existing = await userModel.findByUsername(username);
    if (existing) {
      return res.render('register', { error: 'El nombre de usuario ya está en uso.' });
    }
    const salt         = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    await userModel.createUser(username, passwordHash);
    res.redirect('/login?registered=1');
  } catch (err) {
    console.error('[authController] postRegister:', err);
    res.render('register', { error: 'Error interno. Inténtalo de nuevo.' });
  }
};

const getLogin = (req, res) => {
  const success = req.query.registered ? 'Cuenta creada correctamente. Inicia sesión.' : null;
  res.render('login', { error: null, success });
};

const postLogin = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.render('login', { error: 'Ingresa usuario y contraseña.', success: null });
  }

  try {
    const user = await userModel.findByUsername(username);
    if (!user) {
      return res.render('login', { error: 'Credenciales inválidas.', success: null });
    }
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.render('login', { error: 'Credenciales inválidas.', success: null });
    }
    attachAuthCookie(res, { id: user.id, username: user.username });
    res.redirect('/');
  } catch (err) {
    console.error('[authController] postLogin:', err);
    res.render('login', { error: 'Error interno. Inténtalo de nuevo.', success: null });
  }
};

const logout = (_req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
};

module.exports = { getRegister, postRegister, getLogin, postLogin, logout };
