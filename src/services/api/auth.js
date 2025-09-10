// src/services/api/auth.js
import axiosInstance from './axios-instance';

export const authAPI = {
  // Register user
  register: (userData) => axiosInstance.post('/auth/register', userData),
  
  // Login user
  login: (credentials) => axiosInstance.post('/auth/login', credentials),
  
  // Get current user
  getMe: () => axiosInstance.get('/auth/me'),
  
  // Logout (client-side)
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  
  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return !!token;
  },
  
  // Get stored user data
  getStoredUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  
  // Store user data
  storeUser: (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
  },
  
  // Store token
  storeToken: (token) => {
    localStorage.setItem('token', token);
  }
};