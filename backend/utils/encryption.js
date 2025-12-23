/**
 * AES-256 Encryption and Decryption Utility
 * Used for encrypting sensitive data like Aadhaar numbers
 */

const crypto = require('crypto');

// Get encryption key from environment
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default-secret-key-32-characters-long1';

/**
 * Encrypts a string using AES-256-CBC
 * @param {string} plaintext - The data to encrypt
 * @returns {string} Encrypted data in format: iv:encryptedData (base64 encoded)
 */
function encrypt(plaintext) {
  try {
    if (!plaintext) {
      throw new Error('Plaintext cannot be empty');
    }

    // Ensure key is exactly 32 bytes for AES-256
    const key = crypto
      .createHash('sha256')
      .update(ENCRYPTION_KEY)
      .digest();

    // Generate random 16-byte initialization vector
    const iv = crypto.randomBytes(16);

    // Create cipher using AES-256-CBC
    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

    // Encrypt the plaintext
    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    // Combine IV and encrypted data, then encode to base64 for safe storage
    const result = iv.toString('hex') + ':' + encrypted;
    return Buffer.from(result).toString('base64');
  } catch (error) {
    throw new Error(`Encryption failed: ${error.message}`);
  }
}

/**
 * Decrypts a string encrypted with the encrypt function
 * @param {string} encryptedData - The encrypted data (base64 encoded iv:encryptedData)
 * @returns {string} Decrypted plaintext
 */
function decrypt(encryptedData) {
  try {
    if (!encryptedData) {
      throw new Error('Encrypted data cannot be empty');
    }

    // Ensure key is exactly 32 bytes for AES-256
    const key = crypto
      .createHash('sha256')
      .update(ENCRYPTION_KEY)
      .digest();

    // Decode from base64 to get iv:encrypted format
    const decodedData = Buffer.from(encryptedData, 'base64').toString('utf8');
    const parts = decodedData.split(':');

    if (parts.length !== 2) {
      throw new Error('Invalid encrypted data format');
    }

    const iv = Buffer.from(parts[0], 'hex');
    const encrypted = parts[1];

    // Create decipher using same algorithm and key
    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);

    // Decrypt the data
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
  } catch (error) {
    throw new Error(`Decryption failed: ${error.message}`);
  }
}

module.exports = {
  encrypt,
  decrypt,
};
