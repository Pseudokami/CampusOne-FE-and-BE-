export type StudentStatus = 'regular' | 'irregular';

export interface Student {
  name: string;
  studentNumber: string;
  program: string;
  schoolYear: string;
  status: StudentStatus;
}

export const mockStudent: Student = {
  name: 'Juan Dela Cruz',
  studentNumber: '2022-000123',
  program: 'BS Information Technology',
  schoolYear: '2026-2027',
  status: 'irregular',
};

