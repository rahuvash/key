// src/services/api/questions.js
import axiosInstance from './axios-instance';

export const questionsAPI = {
  getQuestions: (params = {}) => {
    // Increase default limit for test form
    const defaultParams = { limit: 1000, ...params };
    return axiosInstance.get('/questions', { params: defaultParams });
  },
  
  getQuestion: (id) => axiosInstance.get(`/questions/${id}`),
  
  createQuestion: (questionData) => {
    const config = questionData instanceof FormData ? {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    } : {};
    
    return axiosInstance.post('/questions', questionData, config);
  },
  
  updateQuestion: (id, questionData) => {
    const config = questionData instanceof FormData ? {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    } : {};
    
    return axiosInstance.put(`/questions/${id}`, questionData, config);
  },
  
  deleteQuestion: (id) => axiosInstance.delete(`/questions/${id}`),
  
  generateLink: (id) => axiosInstance.get(`/questions/${id}/generate-link`),
  
  getPublicQuestion: (id) => axiosInstance.get(`/questions/public/${id}`),
  
  toggleQuestionStatus: (id) => axiosInstance.patch(`/questions/${id}/toggle-status`)
};