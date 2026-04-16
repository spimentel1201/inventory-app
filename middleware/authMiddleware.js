const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return res.redirect('/login');
  }

  try {
    const decoded  = jwt.verify(token, process.env.JWT_SECRET);
    req.user       = decoded;
    res.locals.user = decoded;
    next();
  } catch {
    res.clearCookie('token');
    return res.redirect('/login');
  }
}

module.exports = authMiddleware;
