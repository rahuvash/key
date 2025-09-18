// src/services/api/onlineTests.js
import axiosInstance from './axios-instance';

export const onlineTestsAPI = {
  getTests: (params = {}) => axiosInstance.get('/online-tests', { params }),
  getTest: (id) => axiosInstance.get(`/online-tests/${id}`),
  createTest: (testData) => axiosInstance.post('/online-tests', testData),
  updateTest: (id, testData) => axiosInstance.put(`/online-tests/${id}`, testData),
  deleteTest: (id) => axiosInstance.delete(`/online-tests/${id}`),
  getTestForClient: (id) => axiosInstance.get(`/online-tests/${id}/client`),
  submitTest: (id, answers) => axiosInstance.post(`/online-tests/${id}/submit`, answers),
  getTestResults: (id) => axiosInstance.get(`/online-tests/${id}/results`),
  sendTestReminder: (id) => axiosInstance.post(`/online-tests/${id}/send-reminder`),

};