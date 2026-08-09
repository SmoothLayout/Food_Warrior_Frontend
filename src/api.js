import axios from 'axios';

const API = axios.create({
  // Point this to your local server port for development
  baseURL: 'http://localhost:5000/api',
});

// Automatically inject JWT token into the headers of all secure requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;
