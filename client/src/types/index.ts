export type Department =
  | 'CS'
  | 'ECE'
  | 'ME'
  | 'Civil'
  | 'MBA'
  | 'BBA'
  | 'Physics'
  | 'Mathematics';

export interface Student {
  _id: string;
  fullName: string;
  email: string;
  studentId: string;
  phone?: string;
  department: Department;
  yearOfStudy: 1 | 2 | 3 | 4;
  dateOfBirth?: string;
  role: 'student' | 'admin';
  enrolledCourses: string[];
  createdAt: string;
  isActive: boolean;
}

export interface Course {
  _id: string;
  courseCode: string;
  courseName: string;
  description?: string;
  department: Department;
  instructor: string;
  creditHours: number;
  capacity: number;
  enrolledCount: number;
  schedule?: string;
  startDate?: string;
  endDate?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  seatsAvailable?: number;
  isFull?: boolean;
}

export interface Enrollment {
  _id: string;
  student: Student | string;
  course: Course;
  enrolledAt: string;
  status: 'active' | 'dropped' | 'completed';
  grade?: string;
}

export interface AuthState {
  user: Student | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

