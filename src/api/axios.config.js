import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
  withCredentials: true,
});

const axiosMultipart = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'multipart/form-data' },
  timeout: 60000,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log('axios.request ->', config.method, config.url, 'tokenExists=', !!token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      // also set lowercase header for safety
      config.headers['authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosMultipart.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log('axios.multipart.request ->', config.method, config.url, 'tokenExists=', !!token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      config.headers['authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
export { axiosInstance, axiosMultipart };