import axios from 'axios';

const API_BASE_URL = '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`🔄 ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor with better error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'Unknown error occurred';

    console.error(`❌ API Error:`, {
      status: error.response?.status,
      message: errorMessage,
      url: error.config?.url,
    });

    // Show user-friendly error messages
    if (error.response?.status >= 500) {
      alert('Server error. Please try again later.');
    } else if (error.response?.status === 400) {
      alert(`Validation error: ${errorMessage}`);
    } else if (error.response?.status === 404) {
      alert('Resource not found.');
    } else if (error.response?.status === 401) {
      alert('Please log in again.');
    } else {
      alert(`Error: ${errorMessage}`);
    }

    return Promise.reject(error);
  },
);

// Employees API
export const employeesAPI = {
  getAll: () => api.get('/employees'),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.patch(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
};

// Qualifications API
export const qualificationsAPI = {
  getAll: () => api.get('/qualifications'),
  getById: (id) => api.get(`/qualifications/${id}`),
  create: (data) => api.post('/qualifications', data),
  update: (id, data) => api.patch(`/qualifications/${id}`, data),
  delete: (id) => api.delete(`/qualifications/${id}`),
  getEmployeeSummary: (id) => api.get(`/qualifications/employee/${id}/summary`),
};

// Roles API
export const rolesAPI = {
  getAll: () => api.get('/roles'),
  getById: (id) => api.get(`/roles/${id}`),
  create: (data) => api.post('/roles', data),
  update: (id, data) => api.patch(`/roles/${id}`, data),
  delete: (id) => api.delete(`/roles/${id}`),
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.patch(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

export default api;
