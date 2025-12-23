/**
 * Profile Routes
 * Routes for user profile operations (protected)
 */

const express = require('express');
const { getProfile } = require('../controllers/profileController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * GET /api/profile
 * Get authenticated user's profile
 * Protected: Requires valid JWT token in Authorization header
 * Header: Authorization: Bearer <token>
 */
router.get('/', authMiddleware, getProfile);

module.exports = router;
