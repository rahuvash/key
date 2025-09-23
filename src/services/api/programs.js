// src/services/api/programs.js
import axiosInstance from './axios-instance';

export const programsAPI = {
  getPrograms: (params = {}) => axiosInstance.get('/programs', { params }),
  getProgram: (id) => axiosInstance.get(`/programs/${id}`),
  createProgram: (programData) => axiosInstance.post('/programs', programData),
  updateProgram: (id, programData) => axiosInstance.put(`/programs/${id}`, programData),
  deleteProgram: (id) => axiosInstance.delete(`/programs/${id}`),
  toggleProgramStatus: (id) => axiosInstance.patch(`/programs/${id}/toggle-status`)
};