const jwt = require('jsonwebtoken');

/**
 * Verifies the Bearer JWT from the Authorization header
 * and attaches { id, role } to req.user.
 */
function authGuard(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required: missing or invalid Bearer token',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    const message =
      err.name === 'TokenExpiredError'
        ? 'Token has expired, please log in again'
        : 'Invalid authentication token';
    return res.status(401).json({ success: false, message });
  }
}

module.exports = authGuard;
