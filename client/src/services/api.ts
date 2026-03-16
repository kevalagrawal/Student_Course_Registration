import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import type { ApiResponse } from '../types';
import { ROUTES } from '../constants/routes';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    // eslint-disable-next-line no-param-reassign
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    return response.data as ApiResponse<unknown>;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        const { logout } = useAuthStore.getState();
        logout();
        toast.error('Session expired. Please sign in again.');
        window.location.href = ROUTES.login;
      }
      return Promise.reject(error.response.data);
    }

    toast.error('Connection failed. Please check your network.');
    return Promise.reject(error);
  }
);

export default api;

