// src/services/api/dashboard.js
import axiosInstance from './axios-instance';

export const dashboardAPI = {
  getStats: () => axiosInstance.get('/dashboard/stats')
};