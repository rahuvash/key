// src/services/api/forms.js
import axiosInstance from './axios-instance';

export const formsAPI = {
  // Get all forms with optional pagination and filters
  getForms: (params = {}) => axiosInstance.get('/forms', { params }),
  
  // Get single form
  getForm: (id) => axiosInstance.get(`/forms/${id}`),
  
  // Create form
  createForm: (formData) => axiosInstance.post('/forms', formData),
  
  // Update form
  updateForm: (id, formData) => axiosInstance.put(`/forms/${id}`, formData),
  
  // Delete form
  deleteForm: (id) => axiosInstance.delete(`/forms/${id}`),
  
  // Toggle form status
  toggleFormStatus: (id) => axiosInstance.patch(`/forms/${id}/toggle-status`)
};