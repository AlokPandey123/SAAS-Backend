const { verifyToken } = require('../utils/jwt');
const { sendError } = require('../utils/response');

const adminMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return sendError(res, 'Authorization token is required', 401);

    const decoded = verifyToken(token);
    if (!decoded) return sendError(res, 'Invalid or expired token', 401);
    if (decoded.role !== 'admin') return sendError(res, 'Admin access required', 403);

    req.user = decoded;
    next();
  } catch (error) {
    sendError(res, 'Authentication failed', 401);
  }
};

module.exports = adminMiddleware;
