/**
 * User Schema and Model
 * Defines the user data structure stored in MongoDB
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { encrypt } = require('../utils/encryption');

// Create user schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [100, 'Name cannot be more than 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Don't return password by default in queries
    },
    aadhaarNumber: {
      type: String,
      required: [true, 'Please provide an Aadhaar number'],
      // Store encrypted version
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // Adds updatedAt automatically
  }
);

// Hash password before saving (middleware hook)
userSchema.pre('save', async function (next) {
  // Only hash if password has been modified
  if (!this.isModified('password')) {
    return next();
  }

  try {
    // Generate salt and hash password
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Encrypt Aadhaar number before saving (middleware hook)
userSchema.pre('save', function (next) {
  if (!this.isModified('aadhaarNumber')) {
    return next();
  }

  try {
    // Encrypt the Aadhaar number
    this.aadhaarNumber = encrypt(this.aadhaarNumber);
    next();
  } catch (error) {
    next(error);
  }
});

/**
 * Compare password method
 * @param {string} enteredPassword - The password to compare
 * @returns {boolean} True if password matches, false otherwise
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create and export the User model
const User = mongoose.model('User', userSchema);

module.exports = User;
