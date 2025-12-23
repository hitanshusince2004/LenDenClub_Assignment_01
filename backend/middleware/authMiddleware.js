/**
 * Authentication Middleware
 * Protects routes by validating JWT tokens
 */

const { validateToken } = require('../utils/tokenUtils');

/**
 * Middleware to verify JWT token
 * Extracts user information from token and attaches to request
 */
function authMiddleware(req, res, next) {
  try {
    // Get token from Authorization header
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided. Please login first.',
      });
    }

    // Validate the token
    const decoded = validateToken(token);

    // Attach user info to request object
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message || 'Token validation failed',
    });
  }
}

module.exports = authMiddleware;
