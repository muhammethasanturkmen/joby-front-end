import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// INTERCEPTOR: Her isteğe token'ı otomatik yapıştırır
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
  }
  return config;
});

export default api;