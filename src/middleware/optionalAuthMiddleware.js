const { verifyToken } = require('../utils/jwt');

const optionalAuthMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
      const decoded = verifyToken(token);
      if (decoded) req.user = decoded;
    }
  } catch {
    // no-op — guest proceeds without auth
  }
  next();
};

module.exports = optionalAuthMiddleware;
