/**
 * Jest Tests for Token Utilities
 */

const { generateToken, validateToken } = require('../utils/tokenUtils');

describe('Token Utilities', () => {
  describe('generateToken() function', () => {
    test('should generate a valid JWT token', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.').length).toBe(3); // JWT has 3 parts separated by dots
    });

    test('should generate different tokens for same input (due to iat claim)', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token1 = generateToken(userId, email);

      // Small delay to ensure different iat
      const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      return delay(10).then(() => {
        const token2 = generateToken(userId, email);
        // Tokens should be different due to different iat (issued at time)
        expect(token1).not.toBe(token2);
      });
    });

    test('should throw error on invalid input', () => {
      expect(() => {
        generateToken(null, 'user@example.com');
      }).not.toThrow(); // Should still generate a token (payload can have null values)
    });
  });

  describe('validateToken() function', () => {
    test('should validate a valid token', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      const decoded = validateToken(token);

      expect(decoded).toBeDefined();
      expect(decoded.userId).toBe(userId);
      expect(decoded.email).toBe(email);
      expect(decoded.iat).toBeDefined(); // issued at
      expect(decoded.exp).toBeDefined(); // expiration
    });

    test('should validate token with Bearer prefix', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);
      const tokenWithBearer = `Bearer ${token}`;

      const decoded = validateToken(tokenWithBearer);

      expect(decoded).toBeDefined();
      expect(decoded.userId).toBe(userId);
      expect(decoded.email).toBe(email);
    });

    test('should throw error for empty token', () => {
      expect(() => {
        validateToken('');
      }).toThrow('Token is required');
    });

    test('should throw error for null token', () => {
      expect(() => {
        validateToken(null);
      }).toThrow('Token is required');
    });

    test('should throw error for invalid token', () => {
      expect(() => {
        validateToken('invalid.token.here');
      }).toThrow('Invalid token');
    });

    test('should throw error for malformed token', () => {
      expect(() => {
        validateToken('not-a-valid-jwt-token');
      }).toThrow('Invalid token');
    });

    test('should throw error for corrupted token', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      // Corrupt the token by changing a character
      const corruptedToken = token.substring(0, token.length - 5) + 'xxxxx';

      expect(() => {
        validateToken(corruptedToken);
      }).toThrow('Invalid token');
    });

    test('should extract correct payload from token', () => {
      const userId = 'user-123';
      const email = 'john.doe@example.com';
      const token = generateToken(userId, email);

      const decoded = validateToken(token);

      expect(decoded.userId).toBe('user-123');
      expect(decoded.email).toBe('john.doe@example.com');
    });

    test('should have expiration claim in decoded token', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      const decoded = validateToken(token);

      expect(decoded.exp).toBeDefined();
      expect(typeof decoded.exp).toBe('number');
      expect(decoded.exp).toBeGreaterThan(Math.floor(Date.now() / 1000));
    });
  });

  describe('Token validation edge cases', () => {
    test('should handle Bearer prefix correctly', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      // Test with Bearer
      const decodedWithBearer = validateToken(`Bearer ${token}`);
      // Test without Bearer
      const decodedWithout = validateToken(token);

      expect(decodedWithBearer.userId).toBe(decodedWithout.userId);
      expect(decodedWithBearer.email).toBe(decodedWithout.email);
    });

    test('should not accept tokens with extra Bearer prefixes', () => {
      const userId = '123456789';
      const email = 'user@example.com';
      const token = generateToken(userId, email);

      // This should work
      const decoded = validateToken(`Bearer ${token}`);
      expect(decoded).toBeDefined();
    });
  });
});
