/**
 * JWT Token Utility
 * Handles token generation and validation
 */

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-jwt-key-change-in-production';
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '1h';

/**
 * Generates a JWT token for a user
 * @param {string} userId - The user's ID
 * @param {string} email - The user's email
 * @returns {string} JWT token
 */
function generateToken(userId, email) {
  try {
    const token = jwt.sign(
      {
        userId: userId,
        email: email,
      },
      JWT_SECRET,
      {
        expiresIn: JWT_EXPIRATION,
      }
    );
    return token;
  } catch (error) {
    throw new Error(`Token generation failed: ${error.message}`);
  }
}

/**
 * Verifies and validates a JWT token
 * @param {string} token - The JWT token to verify
 * @returns {object} Decoded token payload (userId, email, iat, exp)
 * @throws {Error} If token is invalid or expired
 */
function validateToken(token) {
  try {
    if (!token) {
      throw new Error('Token is required');
    }

    // Remove 'Bearer ' prefix if present
    const cleanToken = token.startsWith('Bearer ') ? token.slice(7) : token;

    const decoded = jwt.verify(cleanToken, JWT_SECRET);
    return decoded;
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token has expired');
    }
    if (error.name === 'JsonWebTokenError') {
      throw new Error('Invalid token');
    }
    throw new Error(`Token validation failed: ${error.message}`);
  }
}

module.exports = {
  generateToken,
  validateToken,
};
