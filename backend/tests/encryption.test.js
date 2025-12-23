/**
 * Jest Tests for Encryption and Decryption Utilities
 */

const { encrypt, decrypt } = require('../utils/encryption');

describe('Encryption and Decryption Utilities', () => {
  describe('encrypt() function', () => {
    test('should encrypt a string successfully', () => {
      const plaintext = '123456789012';
      const encrypted = encrypt(plaintext);

      expect(encrypted).toBeDefined();
      expect(typeof encrypted).toBe('string');
      expect(encrypted).not.toBe(plaintext);
      expect(encrypted.length).toBeGreaterThan(0);
    });

    test('should throw error for empty plaintext', () => {
      expect(() => {
        encrypt('');
      }).toThrow('Plaintext cannot be empty');
    });

    test('should throw error for null plaintext', () => {
      expect(() => {
        encrypt(null);
      }).toThrow('Plaintext cannot be empty');
    });

    test('should encrypt special characters', () => {
      const plaintext = 'aadhaar@#$123';
      const encrypted = encrypt(plaintext);

      expect(encrypted).toBeDefined();
      expect(encrypted).not.toBe(plaintext);
    });

    test('should generate different encrypted output for same input (different IV)', () => {
      const plaintext = '123456789012';
      const encrypted1 = encrypt(plaintext);
      const encrypted2 = encrypt(plaintext);

      // Both should be valid but different (due to random IV)
      expect(encrypted1).toBeDefined();
      expect(encrypted2).toBeDefined();
      expect(encrypted1).not.toBe(encrypted2);
    });
  });

  describe('decrypt() function', () => {
    test('should decrypt encrypted string successfully', () => {
      const plaintext = '123456789012';
      const encrypted = encrypt(plaintext);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plaintext);
    });

    test('should decrypt and recover original Aadhaar number', () => {
      const aadhaar = '999999999999';
      const encrypted = encrypt(aadhaar);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(aadhaar);
    });

    test('should throw error for empty encrypted data', () => {
      expect(() => {
        decrypt('');
      }).toThrow('Encrypted data cannot be empty');
    });

    test('should throw error for null encrypted data', () => {
      expect(() => {
        decrypt(null);
      }).toThrow('Encrypted data cannot be empty');
    });

    test('should throw error for invalid base64 data', () => {
      expect(() => {
        decrypt('invalid-base64-data!!!');
      }).toThrow();
    });

    test('should throw error for invalid encrypted data format', () => {
      const invalidData = Buffer.from('invalid:data').toString('base64');
      expect(() => {
        decrypt(invalidData);
      }).toThrow();
    });

    test('should decrypt multiple different values correctly', () => {
      const values = ['111111111111', '222222222222', '333333333333'];

      values.forEach((value) => {
        const encrypted = encrypt(value);
        const decrypted = decrypt(encrypted);
        expect(decrypted).toBe(value);
      });
    });

    test('should handle special characters in decryption', () => {
      const plaintext = 'test@#$%^&*()';
      const encrypted = encrypt(plaintext);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(plaintext);
    });
  });

  describe('encrypt/decrypt round trip', () => {
    test('should maintain data integrity through encryption and decryption', () => {
      const testData = [
        '123456789012',
        'user@email.com',
        'Complex!@#$%^&*()String',
        '999999999999',
      ];

      testData.forEach((data) => {
        const encrypted = encrypt(data);
        const decrypted = decrypt(encrypted);
        expect(decrypted).toBe(data);
      });
    });
  });
});
