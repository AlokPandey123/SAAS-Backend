const jwt = require('jsonwebtoken');

const generateToken = (userId, role = 'user') => {
  const secret = process.env.JWT_SECRET || 'your_jwt_secret_key';
  const expiresIn = process.env.JWT_EXPIRE || '7d';
  return jwt.sign({ userId, role }, secret, { expiresIn });
};

const verifyToken = (token) => {
  try {
    const secret = process.env.JWT_SECRET || 'your_jwt_secret_key';
    return jwt.verify(token, secret);
  } catch (error) {
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken,
};
