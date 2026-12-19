import { PaymentRecord } from "./payment.model";

// ==================== TRAINING SESSION INTERFACE ====================
export interface TrainingSession {
  _id?: string;
  trainingDate: string | Date;
  duration?: number;
  notes?: string;
  coach?: string;
  createdAt?: string;
}

// ==================== STUDENT INTERFACE ====================
export interface Student {
  _id?: string;
  studentId: string;
  fullName: string;
  dateOfBirth: Date | string;
  age?: number;
  gender: 'Laki-laki' | 'Perempuan';
  parentName: string;
  phone: string;
  email?: string;
  address: string;
  shortName?: string;
  // Program fields (dinamis dari ClassProgram)
  programType: string;
  programCategory: string;

  // Location & Schedule
  poolLocation: string;
  trainingDay: string;

  // Health information
  healthCondition?: string;
  allergies?: string;
  // ✅ TAMBAHAN: Jumlah sesi latihan per bulan
  sessions: number; // e.g., 4, 8, 12
  // ✅ Dihitung backend (GET /students): kuota - sesi terpakai. null jika siswa tak punya kuota
  sessionsUsed?: number | null;
  remainingSessions?: number | null;

  // Registration information
  knownFrom: 'Instagram' | 'TikTok' | 'Facebook' | 'WhatsApp' | 'Teman/Keluarga' | 'Google' | 'Iklan' | 'Lainnya';
  registrationDate: Date | string;
  status?: 'Aktif' | 'Non-Aktif' | 'Cuti';
  photo?: string | null;

  // ✅ Payment fields - SIMPLIFIED (removed auto fields)
  paymentStatus: 'Lunas' | 'Belum Bayar' | 'Cicilan';
  monthlyFee?: number;
  paymentDueDate?: number;

  // Relations
  trainingHistory?: TrainingSession[];
  paymentHistory?: PaymentRecord[];

  createdAt?: Date | string;
  updatedAt?: Date | string;
}

// ==================== DTOs ====================

export interface CreateStudentDto {
  studentId: string;
  fullName: string;
  dateOfBirth: Date | string;
  gender: 'Laki-laki' | 'Perempuan';
  parentName: string;
  phone: string;
  email?: string;
  address: string;
  programType: string;
  programCategory: string;
  poolLocation: string;
  trainingDay: string;
  healthCondition?: string;
  allergies?: string;
  knownFrom: 'Instagram' | 'TikTok' | 'Facebook' | 'WhatsApp' | 'Teman/Keluarga' | 'Google' | 'Iklan' | 'Lainnya';
  registrationDate: Date | string;
  status?: 'Aktif' | 'Non-Aktif' | 'Cuti';
  photo?: string;
  paymentStatus: 'Lunas' | 'Belum Bayar' | 'Cicilan';
  monthlyFee?: number;
  paymentDueDate?: number;
}

export interface UpdateStudentDto {
  _id: string;
  studentId?: string;
  fullName?: string;
  shortName?: string;
  dateOfBirth?: Date | string;
  gender?: 'Laki-laki' | 'Perempuan';
  parentName?: string;
  phone?: string;
  email?: string;
  address?: string;
  programType?: string;
  programCategory?: string;
  poolLocation?: string;
  trainingDay?: string;
  healthCondition?: string;
  allergies?: string;
  knownFrom?: 'Instagram' | 'TikTok' | 'Facebook' | 'WhatsApp' | 'Teman/Keluarga' | 'Google' | 'Iklan' | 'Lainnya';
  registrationDate?: Date | string;
  status?: 'Aktif' | 'Non-Aktif' | 'Cuti';
  photo?: string;
  paymentStatus?: 'Lunas' | 'Belum Bayar' | 'Cicilan';
  monthlyFee?: number;
  paymentDueDate?: number;
}

// ==================== STATS ====================

export interface StudentStats {
  total: number;
  active: number;
  inactive: number;
  onLeave: number;
  byProgram: ProgramCount[];
  byCategory: CategoryCount[];
}

export interface ProgramCount {
  _id: string;
  count: number;
}

export interface CategoryCount {
  _id: string;
  count: number;
}

export interface TrainingCount {
  studentId: string;
  studentName: string;
  trainingCount: number;
}

// ==================== PROGRAM INTERFACES ====================

export interface ProgramConfig {
  title: string;
  description: string;
  participants: string;
  price: string;
  categories: string[];
}

export interface ProgramMap {
  [key: string]: ProgramConfig;
}

// ==================== ENUMS ====================

export enum Gender {
  Male = 'Laki-laki',
  Female = 'Perempuan'
}

export enum ProgramType {
  Private = 'private',
  SemiPrivate = 'semiPrivate',
  Group = 'group'
}

export enum ProgramCategory {
  Aquatike = 'Aquatike',
  Beginner = 'Beginner',
  TeenAdult = 'Teen & Adult',
  Therapy = 'Therapy',
  Preschool = 'Preschool'
}

export enum StudentStatus {
  Active = 'Aktif',
  Inactive = 'Non-Aktif',
  OnLeave = 'Cuti'
}

export enum SourceOfInfo {
  Instagram = 'Instagram',
  TikTok = 'TikTok',
  Facebook = 'Facebook',
  WhatsApp = 'WhatsApp',
  FriendFamily = 'Teman/Keluarga',
  Google = 'Google',
  Advertisement = 'Iklan',
  Other = 'Lainnya'
}

// ==================== CONSTANTS ====================

export const PRIVATE_CATEGORIES = ['Aquatike', 'Beginner', 'Teen & Adult', 'Therapy'];
export const SEMI_PRIVATE_CATEGORIES = ['Preschool', 'Beginner', 'Teen & Adult'];
export const GROUP_CATEGORIES = ['Beginner', 'Teen & Adult'];

export const PROGRAM_INFO: ProgramMap = {
  private: {
    title: 'Private Training - 1 Siswa (1-on-1)',
    description: 'Program pelatihan pribadi dengan pendekatan pembelajaran yang disesuaikan dengan kebutuhan individual siswa.',
    participants: '1 Siswa (1-on-1 dengan Instruktur)',
    price: 'Mulai dari 500 ribu per bulan',
    categories: PRIVATE_CATEGORIES
  },
  semiPrivate: {
    title: 'Semi Private Training - 2-3 Siswa',
    description: 'Program kelompok kecil yang memberikan perhatian personal namun dengan suasana belajar yang lebih interaktif.',
    participants: '2-3 Siswa dengan 1 Instruktur',
    price: 'Mulai dari 750 ribu per bulan',
    categories: SEMI_PRIVATE_CATEGORIES
  },
  group: {
    title: 'Group Class - 4-5 Siswa',
    description: 'Program kelompok yang efisien dengan fokus pada pembelajaran teknik dasar dan pembangunan kepercayaan diri.',
    participants: '4-5 Siswa dengan 1 Instruktur',
    price: 'Mulai dari 1.2 juta per bulan',
    categories: GROUP_CATEGORIES
  }
};

export const TRAINING_DAYS = [
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
  'Minggu',
  'Fleksibel'
];

// ==================== HELPER TYPES ====================

export type StudentFormData = Omit<Student, '_id' | 'age' | 'createdAt' | 'updatedAt'>;

// ==================== TYPE GUARDS ====================

export function isStudent(obj: any): obj is Student {
  return (
    obj &&
    typeof obj.studentId === 'string' &&
    typeof obj.fullName === 'string' &&
    typeof obj.programType === 'string'
  );
}

export function isProgramType(value: any): value is 'private' | 'semiPrivate' | 'group' {
  return ['private', 'semiPrivate', 'group'].includes(value);
}

export function isProgramCategory(value: any): value is 'Aquatike' | 'Beginner' | 'Teen & Adult' | 'Therapy' | 'Preschool' {
  return ['Aquatike', 'Beginner', 'Teen & Adult', 'Therapy', 'Preschool'].includes(value);
}

export function isSourceOfInfo(value: any): value is 'Instagram' | 'TikTok' | 'Facebook' | 'WhatsApp' | 'Teman/Keluarga' | 'Google' | 'Iklan' | 'Lainnya' {
  return ['Instagram', 'TikTok', 'Facebook', 'WhatsApp', 'Teman/Keluarga', 'Google', 'Iklan', 'Lainnya'].includes(value);
}

// ==================== UTILITY FUNCTIONS ====================

export function getCategoriesForProgram(programType: string): string[] {
  const program = PROGRAM_INFO[programType as keyof typeof PROGRAM_INFO];
  return program ? program.categories : [];
}

export function getProgramInfo(programType: string): ProgramConfig | null {
  return PROGRAM_INFO[programType as keyof typeof PROGRAM_INFO] || null;
}

export function getProgramTitle(programType: string): string {
  const program = PROGRAM_INFO[programType as keyof typeof PROGRAM_INFO];
  return program ? program.title : '';
}

export function getProgramPrice(programType: string): string {
  const program = PROGRAM_INFO[programType as keyof typeof PROGRAM_INFO];
  return program ? program.price : '';
}

export function getProgramParticipants(programType: string): string {
  const program = PROGRAM_INFO[programType as keyof typeof PROGRAM_INFO];
  return program ? program.participants : '';
}

export function getProgramDescription(programType: string): string {
  const program = PROGRAM_INFO[programType as keyof typeof PROGRAM_INFO];
  return program ? program.description : '';
}

// ==================== VALIDATION FUNCTIONS ====================

export function validateStudent(student: Partial<Student>): string[] {
  const errors: string[] = [];

  if (!student.fullName || student.fullName.trim() === '') {
    errors.push('Nama lengkap harus diisi');
  }

  if (!student.dateOfBirth) {
    errors.push('Tanggal lahir harus diisi');
  }

  if (!student.gender) {
    errors.push('Jenis kelamin harus dipilih');
  }

  if (!student.parentName || student.parentName.trim() === '') {
    errors.push('Nama orang tua/wali harus diisi');
  }

  if (!student.phone || student.phone.trim() === '') {
    errors.push('Nomor telepon harus diisi');
  }

  const phoneStr = (student.phone || '').toString().replace(/\D/g, '');
  if (phoneStr.length < 10 || phoneStr.length > 15) {
    errors.push('Nomor telepon tidak valid (10-15 digit)');
  }

  if (!student.address || student.address.trim() === '') {
    errors.push('Alamat harus diisi');
  }

  if (!student.programType) {
    errors.push('Tipe program harus dipilih');
  }

  if (!student.programCategory) {
    errors.push('Kategori program harus dipilih');
  }

  if (!student.poolLocation) {
    errors.push('Lokasi kolam harus dipilih');
  }

  if (!student.trainingDay) {
    errors.push('Hari latihan harus dipilih');
  }

  if (!student.knownFrom) {
    errors.push('Sumber informasi harus dipilih');
  }

  return errors;
}

// ==================== MAPPER FUNCTIONS ====================

export function studentToFormData(student: Student): StudentFormData {
  const { _id, age, createdAt, updatedAt, ...formData } = student;
  return formData as StudentFormData;
}

export function formatStudentDisplay(student: Student): string {
  return `${student.fullName} (${student.programCategory})`;
}

export function getStudentStatus(status: string | undefined): string {
  switch (status) {
    case 'Aktif':
      return '✓ Aktif';
    case 'Non-Aktif':
      return '✗ Non-Aktif';
    case 'Cuti':
      return '⏸ Cuti';
    default:
      return status || 'Tidak ada status';
  }
}

// ==================== HELPER: Get Student Display Info ====================

/**
 * ✅ Get student info untuk WhatsApp reminder
 */
export function getStudentReminderInfo(student: Student): {
  name: string;
  phone: string;
  hasPhone: boolean;
} {
  return {
    name: student.fullName,
    phone: student.phone,
    hasPhone: !!student.phone
  };
}
