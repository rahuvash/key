// src/services/api/questions.js
import axiosInstance from './axios-instance';

export const questionsAPI = {
  // Get all MCQ questions
  getQuestions: (params = {}) => axiosInstance.get('/questions', { params }),
  
  // Get single MCQ question
  getQuestion: (id) => axiosInstance.get(`/questions/${id}`),
  
  // Create MCQ question
  createQuestion: (questionData) => axiosInstance.post('/questions', questionData),
  
  // Update MCQ question
  updateQuestion: (id, questionData) => axiosInstance.put(`/questions/${id}`, questionData),
  
  // Delete MCQ question
  deleteQuestion: (id) => axiosInstance.delete(`/questions/${id}`),
  
  // Generate shareable link
  generateLink: (id) => axiosInstance.get(`/questions/${id}/generate-link`),
  
  // Get public question details
  getPublicQuestion: (id) => axiosInstance.get(`/questions/public/${id}`),
  
  // Toggle question status
  toggleQuestionStatus: (id) => axiosInstance.patch(`/questions/${id}/toggle-status`)
};