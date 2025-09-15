// src/services/api/settings.js
import axiosInstance from './axios-instance';

export const settingsAPI = {
  // Get user settings
  getUserSettings: () => axiosInstance.get('/settings'),
  
  // Update profile
  updateProfile: (profileData) => axiosInstance.put('/settings/profile', profileData),
  
  // Change password
  changePassword: (passwordData) => axiosInstance.put('/settings/password', passwordData)
};