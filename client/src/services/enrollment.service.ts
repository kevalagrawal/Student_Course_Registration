import api from './api';
import type { ApiResponse, Enrollment } from '../types';

export const enrollmentService = {
  async getMy() {
    const res = (await api.get('/enrollments/my')) as ApiResponse<Enrollment[]>;
    return res.data;
  },
};

