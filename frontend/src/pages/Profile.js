/**
 * Profile Dashboard
 * Displays authenticated user's profile information
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserProfile, logout } from '../services/authService';
import '../styles/Profile.css';

function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError('');

      // Check if token exists
      const token = localStorage.getItem('authToken');
      if (!token) {
        navigate('/login');
        return;
      }

      // Fetch profile
      const response = await getUserProfile();

      if (response.success) {
        setProfile(response.data);
      } else {
        setError(response.message || 'Failed to fetch profile');
      }
    } catch (err) {
      // Check if error is due to expired token
      if (err.message && err.message.includes('Token')) {
        setError('Your session has expired. Please login again.');
        localStorage.removeItem('authToken');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(err.message || 'Failed to fetch profile. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading-message">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-box">
        <h1>My Profile</h1>

        {error && <div className="error-message">{error}</div>}

        {profile && (
          <div className="profile-content">
            <div className="profile-item">
              <label>Name:</label>
              <p>{profile.name}</p>
            </div>

            <div className="profile-item">
              <label>Email:</label>
              <p>{profile.email}</p>
            </div>

            <div className="profile-item">
              <label>Aadhaar Number (Encrypted):</label>
              <p className="aadhaar-number">{profile.aadhaarNumber}</p>
              <small>This information is stored encrypted in the database</small>
            </div>

            <div className="profile-item">
              <label>Account Created:</label>
              <p>{new Date(profile.createdAt).toLocaleDateString()}</p>
            </div>

            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}

        {!profile && !error && (
          <div className="error-message">No profile data available</div>
        )}
      </div>
    </div>
  );
}

export default Profile;
