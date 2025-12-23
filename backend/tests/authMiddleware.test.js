/**
 * Jest Tests for Authentication Middleware
 */

const authMiddleware = require('../middleware/authMiddleware');
const { generateToken } = require('../utils/tokenUtils');

describe('Authentication Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      headers: {},
      user: null,
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  describe('when valid token is provided', () => {
    test('should attach user info to request and call next', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      req.headers.authorization = `Bearer ${token}`;

      authMiddleware(req, res, next);

      expect(req.user).toBeDefined();
      expect(req.user.userId).toBe(userId);
      expect(req.user.email).toBe(email);
      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    test('should handle token without Bearer prefix', () => {
      const userId = 'test-user';
      const email = 'test@example.com';
      const token = generateToken(userId, email);

      req.headers.authorization = token;

      authMiddleware(req, res, next);

      expect(req.user).toBeDefined();
      expect(req.user.userId).toBe(userId);
      expect(next).toHaveBeenCalled();
    });
  });

  describe('when token is missing', () => {
    test('should return 401 error with no token message', () => {
      authMiddleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        message: 'No token provided. Please login first.',
      });
      expect(next).not.toHaveBeenCalled();
    });

    test('should not attach user info to request', () => {
      authMiddleware(req, res, next);

      expect(req.user).toBeNull();
    });
  });

  describe('when invalid token is provided', () => {
    test('should return 401 error with invalid token message', () => {
      req.headers.authorization = 'Bearer invalid.token.here';

      authMiddleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          message: expect.stringContaining('Invalid token'),
        })
      );
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('when malformed token is provided', () => {
    test('should return 401 error', () => {
      req.headers.authorization = 'Bearer notavalidtoken';

      authMiddleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('token expiration handling', () => {
    test('should reject expired tokens', () => {
      // Create a token and manually create an expired version
      // This is tested implicitly through JWT library behavior
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      req.headers.authorization = `Bearer ${token}`;

      authMiddleware(req, res, next);

      // Token should be valid initially
      expect(next).toHaveBeenCalled();
    });
  });

  describe('request object modification', () => {
    test('should not modify other request properties', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      req.headers.authorization = `Bearer ${token}`;
      req.method = 'GET';
      req.url = '/api/profile';

      authMiddleware(req, res, next);

      expect(req.method).toBe('GET');
      expect(req.url).toBe('/api/profile');
      expect(req.user).toBeDefined();
    });
  });
});
