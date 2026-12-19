// src/app/models/evaluation.model.ts

// ==================== TRAINING EVALUATION ====================

export interface TrainingEvaluation {
  _id?: string;
  scheduleId: string;
  studentId: string;
  coachId: string;
  trainingDate: Date | string;
  attendance: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit';
  notes: string;
  createdBy?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

// ==================== DTOs ====================

export interface BulkEvaluationDto {
  scheduleId: string;
  coachId: string;
  trainingDate: Date | string;
  evaluations: EvaluationItem[];
}

export interface EvaluationItem {
  studentId: string;
  attendance: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit';
  notes: string;
}

export interface CreateEvaluationDto {
  scheduleId: string;
  studentId: string;
  coachId: string;
  trainingDate: Date | string;
  attendance: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit';
  notes: string;
}

export interface UpdateEvaluationDto {
  _id: string;
  attendance?: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit';
  notes?: string;
}

// ==================== STUDENT HISTORY ====================

export interface StudentEvaluationHistory {
  student: StudentInfo;
  stats: AttendanceStats;
  history: TrainingEvaluation[];
}

export interface StudentInfo {
  studentId: string;
  fullName: string;
  photo?: string;
  classLevel: string;
  status: string;
}

export interface AttendanceStats {
  totalSessions: number;
  hadir: number;
  tidakHadir: number;
  izin: number;
  sakit: number;
  attendanceRate: number;
}

// ==================== COACH EVALUATION REPORT ====================

export interface CoachEvaluationReport {
  coach: CoachInfo;
  stats: CoachEvaluationStats;
  sessions: EvaluationSession[];
}

export interface CoachInfo {
  coachId: string;
  fullName: string;
  specialization: string;
}

export interface CoachEvaluationStats {
  totalSessions: number;
  totalEvaluations: number;
  attendanceRate: number;
  averageAttendance: number;
}

export interface EvaluationSession {
  scheduleId: string;
  scheduleDate: Date | string;
  scheduleTime: string;
  location: string;
  classLevel: string;
  totalStudents: number;
  evaluations: SessionEvaluation[];
}

export interface SessionEvaluation {
  studentId: string;
  studentName: string;
  attendance: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit';
  notes: string;
}

// ==================== API RESPONSES ====================

export interface EvaluationResponse {
  success: boolean;
  message?: string;
  data?: TrainingEvaluation | TrainingEvaluation[];
  count?: number;
}

export interface BulkEvaluationResponse {
  success: boolean;
  message: string;
  data: TrainingEvaluation[];
}

// ==================== ENUMS ====================

export enum AttendanceStatus {
  Present = 'Hadir',
  Absent = 'Tidak Hadir',
  Excused = 'Izin',
  Sick = 'Sakit'
}

// ==================== HELPER TYPES ====================

export type EvaluationFormData = Omit<TrainingEvaluation, '_id' | 'createdAt' | 'updatedAt' | 'createdBy'>;
