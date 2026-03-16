import { useQuery } from '@tanstack/react-query';
import { enrollmentService } from '../services/enrollment.service';
import type { Enrollment } from '../types';

export const useEnrollments = () => {
  return useQuery<Enrollment[]>({
    queryKey: ['enrollments'],
    queryFn: () => enrollmentService.getMy(),
  });
};

