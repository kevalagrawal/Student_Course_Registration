import api from './api';
import type { ApiResponse, Course } from '../types';

export const courseService = {
  async getAll() {
    const res = (await api.get('/courses')) as ApiResponse<Course[]>;
    return res.data;
  },
};

