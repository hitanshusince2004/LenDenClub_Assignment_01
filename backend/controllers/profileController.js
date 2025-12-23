/**
 * Profile Controller
 * Handles user profile operations
 */

const User = require('../models/User');
const { decrypt } = require('../utils/encryption');

/**
 * Get user profile (protected route)
 * GET /api/profile
 * Requires: Valid JWT token in Authorization header
 */
async function getProfile(req, res, next) {
  try {
    // req.user is set by authMiddleware
    const userId = req.user.userId;

    // Find user by ID
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Decrypt Aadhaar number before sending response
    let decryptedAadhaar;
    try {
      decryptedAadhaar = decrypt(user.aadhaarNumber);
    } catch (error) {
      console.error('Decryption error:', error);
      decryptedAadhaar = 'Unable to decrypt';
    }

    res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully',
      data: {
        userId: user._id,
        name: user.name,
        email: user.email,
        aadhaarNumber: decryptedAadhaar,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProfile,
};
