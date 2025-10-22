import axios from 'axios';

const API_BASE_URL = 'https://cipherbackend-8fej.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cipherstudio_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

export const projectsAPI = {
  getAll: () => api.get('/projects'),
  getById: (id) => api.get(`/projects/${id}`),
  create: (projectData) => api.post('/projects', projectData),
  update: (id, projectData) => api.put(`/projects/${id}`, projectData),
  delete: (id) => api.delete(`/projects/${id}`),
};

export const filesAPI = {
  create: (fileData) => api.post('/files', fileData),
  update: (id, fileData) => api.put(`/files/${id}`, fileData),
  delete: (id) => api.delete(`/files/${id}`),
};

export default api;
