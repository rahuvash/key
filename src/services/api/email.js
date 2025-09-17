// src/services/api/email.js
import axiosInstance from './axios-instance';

export const emailAPI = {
  testConnection: () => axiosInstance.get('/email/test-connection')
};