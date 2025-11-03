import axios from 'axios';

// Use /api as baseURL - Vite proxy will forward to backend
// In production with .env, use full URL
const baseURL = import.meta.env.VITE_API_URL || '/api';

const axiosInstance = axios.create({ 
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// attach token if exists
axiosInstance.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default axiosInstance;
