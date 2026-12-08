/**
 * Role-based authorization middleware factory.
 * Allows the request only if req.user.role is in the allowed roles list.
 */
function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: you do not have permission to access this resource',
      });
    }
    next();
  };
}

module.exports = authorize;
