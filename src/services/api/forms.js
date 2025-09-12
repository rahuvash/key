// src/services/api/forms.js (ensure all methods are correct)
import axiosInstance from "./axios-instance";
export const formsAPI = {
  // Get all forms with optional pagination and filters
  getForms: (params = {}) => axiosInstance.get("/forms", { params }),

  // Get single form
  getForm: (id) => axiosInstance.get(`/forms/${id}`),

  // Get public form
  getPublicForm: (id) => axiosInstance.get(`/forms/public/${id}`),

  // Create form
  createForm: (formData) => axiosInstance.post("/forms", formData),

  // Update form
  updateForm: (id, formData) => axiosInstance.put(`/forms/${id}`, formData),

  // Delete form
  deleteForm: (id) => axiosInstance.delete(`/forms/${id}`),

  // Toggle form status
  toggleFormStatus: (id) => axiosInstance.patch(`/forms/${id}/toggle-status`),

  // Submit form response
  submitFormResponse: (id, responseData) =>
    axiosInstance.post(`/forms/${id}/submit`, responseData),

  // Get form responses
  getFormResponses: (id) => axiosInstance.get(`/forms/${id}/responses`),

  // Generate shareable link
  generateShareLink: (id) => axiosInstance.get(`/forms/${id}/share-link`),

  deleteFormResponse: (id) => axiosInstance.delete(`/forms/responses/${id}`),
  getResponseStats: (id) => axiosInstance.get(`/forms/${id}/responses/stats`),
};
