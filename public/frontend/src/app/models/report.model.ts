// src/app/models/report.model.ts

// ==================== STUDENT REPORT ====================

export interface StudentReport {
  totalStudents: number;
  totalActive: number;
  totalInactive: number;
  totalOnLeave: number;
  byLevel: LevelStats[];
  byAbility: AbilityStats[];
  byAge: AgeStats[];
  byGender: GenderStats[];
  studentList?: StudentListItem[];
}

export interface StudentListItem {
  studentId: string;
  fullName: string;
  gender: string;
  age?: number;
  classLevel: string;
  swimmingAbility: string;
  status: string;
  registrationDate: Date | string;
  phone: string;
  parentName: string;
}

export interface LevelStats {
  level: string;
  count: number;
  percentage: number;
}

export interface AbilityStats {
  ability: string;
  count: number;
  percentage: number;
}

export interface AgeStats {
  ageRange: string;
  count: number;
  percentage: number;
}

export interface GenderStats {
  gender: string;
  count: number;
  percentage: number;
}

// ==================== COACH REPORT ====================

export interface CoachReport {
  totalCoaches: number;
  totalSessions: number;
  coachReports: CoachReportDetail[];
}

export interface CoachReportDetail {
  coachId: string;
  coachName: string;
  specialization: string;
  totalSessions: number;
  completedSessions: number;
  cancelledSessions: number;
  upcomingSessions: number;
  sessions: CoachSessionWithEval[];
}

export interface CoachSessionWithEval {
  scheduleId: string;
  scheduleDate: Date | string;
  scheduleTime: string;
  location: string;
  classLevel: string;
  status: string;
  studentCount: number;
  students: StudentInSession[];
  notes: string;
  evaluations?: StudentEvaluationItem[];
}

export interface StudentInSession {
  _id?: string;
  studentId: string;
  fullName: string;
  classLevel: string;
}

export interface StudentEvaluationItem {
  studentId: string;
  studentName: string;
  studentLevel: string;
  attendance: string;
  notes: string;
}

// ==================== FINANCIAL REPORT ====================

export interface FinancialReport {
  summary: FinancialSummary;
  byMethod: PaymentMethodStats[];
  byStatus?: PaymentStatusStats[];
  monthlyRevenue: MonthlyRevenue[];
  paymentDetails: PaymentDetailItem[];
  overdueList: OverdueStudent[];
}

export interface FinancialSummary {
  totalRevenue: number;
  totalPayments: number;
  totalUnpaid: number;
  overdueCount: number;
  averagePayment: number;
}

export interface PaymentMethodStats {
  method: string;
  total: number;
  percentage: number;
}

export interface PaymentStatusStats {
  status: string;
  count: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  count: number;
}

export interface PaymentDetailItem {
  paymentDate: Date | string;
  studentName: string;
  studentId: string;
  month: string;
  amount: number;
  method: string;
  status: string;
  notes: string;
}

export interface OverdueStudent {
  studentId: string;
  fullName: string;
  monthsUnpaid: number;
  totalUnpaid: number;
  monthlyFee: number;
}

// ==================== COMMON ====================

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface ReportResponse<T> {
  success: boolean;
  data: T;
  meta?: {
    duration: string;
    dateRange: DateRange;
  };
}

// ==================== COACH REPORT DATA (FOR API) ====================

export interface CoachReportData {
  stats: {
    totalSessions: number;
    totalEvaluations: number;
    attendanceRate: number;
  };
  sessions: CoachReportSession[];
}

export interface CoachReportSession {
  scheduleId: string;
  scheduleDate: Date | string;
  scheduleTime: string;
  location: string;
  classLevel: string;
  coachId: string;
  coachName: string;
  studentEvaluations: StudentEvaluationItem[];
}
