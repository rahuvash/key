// src/services/api/onlineTests.js
import axiosInstance from './axios-instance';

export const onlineTestsAPI = {
  getTests: (params = {}) => {
    // Handle questionType parameter
    const queryParams = { ...params };
    if (queryParams.questionType) {
      if (queryParams.questionType === 'mixed') {
        // For mixed types, we'll handle it on the frontend
        delete queryParams.questionType;
      }
    }
    
    return axiosInstance.get('/online-tests', { params: queryParams });
  },
  
  getTest: (id) => axiosInstance.get(`/online-tests/${id}`),
  
  createTest: (testData) => axiosInstance.post('/online-tests', testData),
  
  updateTest: (id, testData) => axiosInstance.put(`/online-tests/${id}`, testData),
  
  deleteTest: (id) => axiosInstance.delete(`/online-tests/${id}`),
  
  getTestForClient: (id) => axiosInstance.get(`/online-tests/${id}/client`),
  
  submitTest: (id, answers) => axiosInstance.post(`/online-tests/${id}/submit`, answers),
  
  getTestResults: (id) => axiosInstance.get(`/online-tests/${id}/results`),
  
  sendTestReminder: (id) => axiosInstance.post(`/online-tests/${id}/send-reminder`),
};