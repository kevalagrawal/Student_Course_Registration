import api from './api';
import type { ApiResponse, Student } from '../types';

interface AuthPayload {
  token: string;
  user: Student;
}

export const authService = {
  async login(email: string, password: string) {
    const res = (await api.post('/auth/login', { email, password })) as ApiResponse<AuthPayload>;
    return res.data;
  },

  async register(payload: Record<string, unknown>) {
    const res = (await api.post('/auth/register', payload)) as ApiResponse<AuthPayload>;
    return res.data;
  },
};

