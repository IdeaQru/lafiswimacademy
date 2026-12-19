export interface Coach {
  _id?: string;
  coachId: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: Date | string;
  gender: 'Laki-laki' | 'Perempuan';
  address: string;
  photo?: string;
  certification: string[];
  experience: number; // in years
  status: 'Aktif' | 'Non-Aktif' | 'Cuti';
  joinDate: Date | string;
  salary?: number;
  emergencyContact: string;
  emergencyPhone: string;
  bio?: string;
  achievements?: string[];
  rating?: number;
  totalStudents?: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}
