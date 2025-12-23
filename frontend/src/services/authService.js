/**
 * API Service
 * Handles all API calls to the backend
 */

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Add authorization token to request headers
 */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Register a new user
 * @param {string} name
 * @param {string} email
 * @param {string} password
 * @param {string} aadhaarNumber
 * @returns {Promise} Response with token and user data
 */
export const registerUser = async (name, email, password, aadhaarNumber) => {
  try {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
      aadhaarNumber,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      success: false,
      message: 'Registration failed. Please try again.',
    };
  }
};

/**
 * Login user
 * @param {string} email
 * @param {string} password
 * @returns {Promise} Response with token and user data
 */
export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      success: false,
      message: 'Login failed. Please try again.',
    };
  }
};

/**
 * Get user profile (protected route)
 * @returns {Promise} User profile data with decrypted Aadhaar
 */
export const getUserProfile = async () => {
  try {
    const response = await api.get('/profile');
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      success: false,
      message: 'Failed to fetch profile. Please try again.',
    };
  }
};

/**
 * Clear authentication token from localStorage
 */
export const logout = () => {
  localStorage.removeItem('authToken');
};

export default api;
