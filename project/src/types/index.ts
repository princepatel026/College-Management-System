export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'student' | 'faculty';
  avatar?: string;
  createdAt: string;
}

export interface Student extends User {
  role: 'student';
  studentId: string;
  department: string;
  year: number;
  semester: number;
  enrollmentDate: string;
  phone: string;
  address: string;
  guardianName: string;
  guardianPhone: string;
}

export interface Faculty extends User {
  role: 'faculty';
  facultyId: string;
  department: string;
  designation: string;
  specialization: string;
  phone: string;
  joinDate: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  department: string;
  credits: number;
  semester: number;
  year: number;
  facultyId: string;
  facultyName: string;
  description: string;
  enrolledStudents: number;
  maxCapacity: number;
}

export interface Marks {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  internal: number;
  external: number;
  total: number;
  grade: string;
  semester: number;
  year: number;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  academicYear: string;
  semester: number;
  totalFee: number;
  paidAmount: number;
  dueAmount: number;
  dueDate: string;
  status: 'paid' | 'partial' | 'overdue';
  lastPaymentDate?: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  remarks?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}