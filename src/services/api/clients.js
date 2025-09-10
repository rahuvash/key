// src/services/api/clients.js (updated)
import axiosInstance from './axios-instance';

export const clientsAPI = {
  // Get all clients with optional pagination and filters
  getClients: (params = {}) => axiosInstance.get('/clients', { params }),
  
  // Get single client
  getClient: (id) => axiosInstance.get(`/clients/${id}`),
  
  // Create client
  createClient: (clientData) => axiosInstance.post('/clients', clientData),
  
  // Update client
  updateClient: (id, clientData) => axiosInstance.put(`/clients/${id}`, clientData),
  
  // Delete client
  deleteClient: (id) => axiosInstance.delete(`/clients/${id}`),
  
  // Toggle client status
  toggleClientStatus: (id) => axiosInstance.patch(`/clients/${id}/toggle-status`)
};