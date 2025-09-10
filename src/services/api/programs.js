// src/services/api/programs.js
import axiosInstance from './axios-instance';

export const programsAPI = {
  // Get all programs with optional pagination and filters
  getPrograms: (params = {}) => axiosInstance.get('/programs', { params }),
  
  // Get single program
  getProgram: (id) => axiosInstance.get(`/programs/${id}`),
  
  // Create program
  createProgram: (programData) => axiosInstance.post('/programs', programData),
  
  // Update program
  updateProgram: (id, programData) => axiosInstance.put(`/programs/${id}`, programData),
  
  // Delete program
  deleteProgram: (id) => axiosInstance.delete(`/programs/${id}`),
  
  // Toggle program status
  toggleProgramStatus: (id) => axiosInstance.patch(`/programs/${id}/toggle-status`),
  
  // Add step to program
  addStep: (id, stepData) => axiosInstance.post(`/programs/${id}/steps`, stepData),
  
  // Update step
  updateStep: (id, stepId, stepData) => axiosInstance.put(`/programs/${id}/steps/${stepId}`, stepData),
  
  // Delete step
  deleteStep: (id, stepId) => axiosInstance.delete(`/programs/${id}/steps/${stepId}`),
  
  // Toggle step completion
  toggleStepCompletion: (id, stepId) => axiosInstance.patch(`/programs/${id}/steps/${stepId}/toggle-completion`)
};