import { useQuery } from '@tanstack/react-query';
import { courseService } from '../services/course.service';
import type { Course } from '../types';

export const useCourses = () => {
  return useQuery<Course[]>({
    queryKey: ['courses'],
    queryFn: () => courseService.getAll(),
  });
};

