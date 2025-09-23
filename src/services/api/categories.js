// src/services/api/categories.js
import axiosInstance from './axios-instance';

export const categoriesAPI = {
  // Get all categories
  getCategories: () => axiosInstance.get('/categories'),
  
  // Get single category
  getCategory: (id) => axiosInstance.get(`/categories/${id}`),
  
  // Create category
  createCategory: (categoryData) => axiosInstance.post('/categories', categoryData),
  
  // Update category
  updateCategory: (id, categoryData) => axiosInstance.put(`/categories/${id}`, categoryData),
  
  // Delete category
  deleteCategory: (id) => axiosInstance.delete(`/categories/${id}`)
};