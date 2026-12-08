
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://flipmart-ecommerce-pljc.onrender.com/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('flipmart_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;