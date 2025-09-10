// src/services/api/answers.js
import axiosInstance from './axios-instance';

export const answersAPI = {
  // Submit answer to a question
  submitAnswer: (questionId, answerData) => 
    axiosInstance.post(`/answers/${questionId}/submit`, answerData),
  
  // Get answers for a specific question
  getQuestionAnswers: (questionId) => 
    axiosInstance.get(`/answers/question/${questionId}`),
  
  // Get all answers for user's questions
  getUserAnswers: (params = {}) => 
    axiosInstance.get('/answers/user', { params }),
  
  // Get answer statistics
  getAnswerStats: () => 
    axiosInstance.get('/answers/stats')
};