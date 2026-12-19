// frontend/src/app/models/schedule.model.ts

/**
 * ✅ Schedule Interface - LENGKAP untuk Private & Group
 */
export interface Schedule {
  // ==================== ID ====================
  _id?: string;

  // ==================== SCHEDULE TYPE ====================
  scheduleType: 'private' | 'group' | 'semiPrivate'; // ✅ Tipe jadwal

  // ==================== PRIVATE SCHEDULE (1:1) ====================
  studentId?: string;
  studentName?: string;
  studentPhone?: string;
  coachId?: string;
  coachName?: string;
  coachPhone?: string;

  // ==================== GROUP CLASS ====================
  groupName?: string; // ✅ Nama group class
  coaches?: Array<{
    _id?: string;
      id?: string;
    fullName?: string;
    phone?: string;
  }>;
  students?: Array<{
    _id?: string;
      id?: string;
    fullName?: string;
    phone?: string;
    shortName?:string;
  }>;

  // ==================== PROGRAM ====================
  program: string;
  programCategory?: string;

  // ==================== SCHEDULE DETAILS ====================
  date: Date | string;
  startTime: string;
  endTime: string;
  duration: number;
  location: string;

  // ==================== STATUS & NOTES ====================
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled' | 'archived';
  notes?: string;

  // ==================== REMINDER ====================
  reminderEnabled: boolean;
  reminderSent: boolean;
  reminderSentAt?: Date | string;
  reminderAttempts?: number;
  reminderLastAttempt?: Date | string;
  reminderBeforeHours?: number;

  // ==================== AUDIT ====================
  createdAt?: Date | string;
  updatedAt?: Date | string;
  createdBy?: string;
  updatedBy?: string;
}

/**
 * ✅ Schedule Payload - untuk Create & Update
 * PENTING: Untuk group schedule, HARUS include coaches & students arrays
 */
export interface SchedulePayload {
  // ==================== TYPE ====================
  scheduleType: 'private' | 'group' | 'semiPrivate' ;

  // ==================== PRIVATE FIELDS (hanya untuk private) ====================
  studentId?: string;
  coachId?: string;
  coachPhone?:any;
  programCategory?: string;

  // ==================== GROUP FIELDS (hanya untuk group) ====================
  groupName?: string;
  coachIds?: string[]; // Array untuk multiple coaches
  studentIds?: string[]; // Array untuk multiple students
  
  // ✅ NEW: Data detail untuk coaches & students (diperlukan saat create group)
  coaches?: Array<{
    _id?: string;
    fullName?: string;
    phone?: string;
  }>;
  students?: Array<{
    _id?: string;
    fullName?: string;
    phone?: string;
  }>;

  // ==================== SCHEDULE DETAILS ====================
  date: string; // YYYY-MM-DD format
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  duration?: number; // Auto-calculated, opsional saat submit
  program: string;
  location: string;

  // ==================== OPTIONAL ====================
  status?: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled' | 'archived';
  
  notes?: string;
  reminderEnabled?: boolean;
  reminderBeforeHours?: number;
}

/**
 * ✅ Schedule Filter - untuk query & search
 */
export interface ScheduleFilter {
  // ==================== DATE RANGE ====================
  date?: Date | string;
  startDate?: Date | string;
  endDate?: Date | string;

  // ==================== IDs ====================
  coachId?: string;
  studentId?: string;
  groupId?: string;

  // ==================== FILTERS ====================
  program?: string;
  programCategory?: string;
  status?: string;
  location?: string;
  scheduleType?: 'private' | 'group';

  // ==================== PAGINATION ====================
  page?: number;
  limit?: number;

  // ==================== SORTING ====================
  sortBy?: 'date' | 'startTime' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

/**
 * ✅ Reminder Settings
 */
export interface ReminderSettings {
  enabled: boolean;
  beforeHours: number;
  retryCount?: number;
  maxRetries?: number;
  lastAttempt?: Date | string;
  status?: 'pending' | 'sent' | 'failed';
}

/**
 * ✅ Update Schedule Payload - untuk Update partial
 */
export interface ScheduleUpdatePayload {
  date?: string;
  startTime?: string;
  endTime?: string;
  duration?: number;
  location?: string;
  program?: string;
  programCategory?: string;
  status?: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled' | 'archived';
  notes?: string;
  reminderEnabled?: boolean;
  reminderSettings?: ReminderSettings;
}

/**
 * ✅ Reminder Payload - untuk send WhatsApp reminder
 */
export interface ReminderPayload {
  scheduleId: string;
  recipients?: 'all' | 'coaches' | 'students';
  message?: string;
  sendImmediately?: boolean;
}

/**
 * ✅ API Response untuk Schedule
 */
export interface ScheduleResponse {
  success: boolean;
  message?: string;
  count?: number;
  data?: Schedule | Schedule[];
  error?: string;
  timestamp?: Date;
}

/**
 * ✅ Bulk Schedule Payload
 */
export interface BulkSchedulePayload {
  schedules: SchedulePayload[];
  recurringPattern?: {
    type: 'daily' | 'weekly' | 'biweekly' | 'monthly';
    endDate: string;
    excludeDates?: string[];
  };
}

/**
 * ✅ Calendar Day dengan Schedules
 */
export interface CalendarDay {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  schedules: Schedule[];
  hasConflict?: boolean;
}

/**
 * ✅ Schedule Statistics
 */
export interface ScheduleStats {
  total: number;
  scheduled: number;
  completed: number;
  cancelled: number;
  rescheduled: number;
  byProgram: { [key: string]: number };
  byLocation: { [key: string]: number };
  upcomingCount: number;
  completionRate: number;
}

/**
 * ✅ Coach Schedule Summary
 */
export interface CoachScheduleSummary {
  coachId: string;
  coachName: string;
  totalSchedules: number;
  upcomingSchedules: number;
  completedSchedules: number;
  totalStudents: number;
  programs: string[];
}

/**
 * ✅ Student Schedule Summary
 */
export interface StudentScheduleSummary {
  studentId: string;
  studentName: string;
  totalSchedules: number;
  upcomingSchedules: number;
  completedSchedules: number;
  totalCoaches: number;
  program: string;
  lastSchedule?: Date;
}

/**
 * ✅ Group Class Summary
 */
export interface GroupClassSummary {
  groupId: string;
  groupName: string;
  coachCount: number;
  studentCount: number;
  program: string;
  schedule: {
    date: string;
    startTime: string;
    endTime: string;
    location: string;
  };
  status: string;
  reminderEnabled: boolean;
}

/**
 * ✅ Schedule Conflict Detection
 */
export interface ScheduleConflict {
  schedule1Id: string;
  schedule2Id: string;
  conflictType: 'coach' | 'student' | 'location';
  coach?: {
    _id: string;
    name: string;
  };
  student?: {
    _id: string;
    name: string;
  };
  location?: string;
  timeOverlap: {
    start: string;
    end: string;
  };
}

/**
 * ✅ Export Interface untuk report
 */
export interface ScheduleExport {
  format: 'csv' | 'excel' | 'pdf';
  dateRange: {
    startDate: string;
    endDate: string;
  };
  filters?: ScheduleFilter;
  includeFields?: Array<keyof Schedule>;
}

/**
 * ✅ Validation Result
 */
export interface ScheduleValidationResult {
  isValid: boolean;
  errors: Array<{
    field: string;
    message: string;
  }>;
  warnings?: Array<{
    field: string;
    message: string;
  }>;
}

/**
 * ✅ ENUM untuk Status
 */
export enum ScheduleStatus {
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  RESCHEDULED = 'rescheduled',
  ARCHIVED = 'archived'
}

/**
 * ✅ ENUM untuk Schedule Type
 */
export enum ScheduleType {
  PRIVATE = 'private',
  GROUP = 'group'
}

/**
 * ✅ ENUM untuk Reminder Status
 */
export enum ReminderStatus {
  PENDING = 'pending',
  SENT = 'sent',
  FAILED = 'failed'
}

/**
 * ✅ CONSTANTS untuk Status Options
 */
export const SCHEDULE_STATUS_OPTIONS = [
  { value: ScheduleStatus.SCHEDULED, label: 'Terjadwal', color: '#3b6fad', icon: '📅' },
  { value: ScheduleStatus.COMPLETED, label: 'Selesai', color: '#4caf50', icon: '✅' },
  { value: ScheduleStatus.CANCELLED, label: 'Dibatalkan', color: '#f44336', icon: '❌' },
  { value: ScheduleStatus.RESCHEDULED, label: 'Dijadwalkan Ulang', color: '#ff9800', icon: '🔄' },
  { value: ScheduleStatus.ARCHIVED, label: 'Arsip', color: '#9e9e9e', icon: '📦' }
];

/**
 * ✅ CONSTANTS untuk Program Options
 */
export const PROGRAM_OPTIONS = [
  { value: 'Baby Swimming', label: '👶 Baby Swimming', icon: '👶' },
  { value: 'Kids Class', label: '👧 Kids Class', icon: '👧' },
  { value: 'Teen & Adult', label: '👨 Teen & Adult', icon: '👨' },
  { value: 'Private Training', label: '🧑 Private Training', icon: '🧑' },
  { value: 'Competition Team', label: '🏆 Competition Team', icon: '🏆' }
];

/**
 * ✅ CONSTANTS untuk Schedule Type
 */
export const SCHEDULE_TYPE_OPTIONS = [
  { value: 'private', label: '🔒 Private Training', icon: '🔒' },
  { value: 'group', label: '👨‍👩‍👧‍👦 Group Class', icon: '👨‍👩‍👧‍👦' }
];

/**
 * ✅ Helper function untuk validasi schedule
 */
export function validateSchedule(schedule: Partial<Schedule>): ScheduleValidationResult {
  const errors: Array<{ field: string; message: string }> = [];
  const warnings: Array<{ field: string; message: string }> = [];

  // Required fields
  if (!schedule.scheduleType) {
    errors.push({ field: 'scheduleType', message: 'Schedule type wajib diisi' });
  }

  if (!schedule.date) {
    errors.push({ field: 'date', message: 'Tanggal wajib diisi' });
  }

  if (!schedule.startTime) {
    errors.push({ field: 'startTime', message: 'Jam mulai wajib diisi' });
  }

  if (!schedule.endTime) {
    errors.push({ field: 'endTime', message: 'Jam selesai wajib diisi' });
  }

  if (!schedule.location) {
    errors.push({ field: 'location', message: 'Lokasi wajib diisi' });
  }

  if (!schedule.program) {
    errors.push({ field: 'program', message: 'Program wajib diisi' });
  }

  // Private schedule validation
  if (schedule.scheduleType === 'private') {
    if (!schedule.studentId) {
      errors.push({
        field: 'studentId',
        message: 'Siswa wajib dipilih untuk private schedule'
      });
    }
    if (!schedule.coachId) {
      errors.push({
        field: 'coachId',
        message: 'Pelatih wajib dipilih untuk private schedule'
      });
    }
  }

  // Group schedule validation
  if (schedule.scheduleType === 'group') {
    if (!schedule.groupName) {
      errors.push({ field: 'groupName', message: 'Nama group class wajib diisi' });
    }
    if (!schedule.coaches || schedule.coaches.length === 0) {
      errors.push({ field: 'coaches', message: 'Minimal 1 pelatih harus dipilih' });
    }
    if (!schedule.students || schedule.students.length === 0) {
      errors.push({ field: 'students', message: 'Minimal 1 siswa harus dipilih' });
    }
  }

  // Duration warning
  if (schedule.duration && schedule.duration < 30) {
    warnings.push({
      field: 'duration',
      message: 'Durasi latihan kurang dari 30 menit'
    });
  }

  // Start time >= End time warning
  if (schedule.startTime && schedule.endTime && schedule.startTime >= schedule.endTime) {
    errors.push({
      field: 'endTime',
      message: 'Jam selesai harus lebih besar dari jam mulai'
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * ✅ Helper function untuk format waktu
 */
export function formatScheduleTime(startTime: string, endTime: string): string {
  return `${startTime} - ${endTime}`;
}

/**
 * ✅ Helper function untuk cek jadwal berlawanan
 */
export function checkTimeOverlap(
  start1: string,
  end1: string,
  start2: string,
  end2: string
): boolean {
  const timeToMinutes = (time: string): number => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  };

  const start1Min = timeToMinutes(start1);
  const end1Min = timeToMinutes(end1);
  const start2Min = timeToMinutes(start2);
  const end2Min = timeToMinutes(end2);

  return start1Min < end2Min && end1Min > start2Min;
}

/**
 * ✅ Helper function untuk get display name
 */
export function getScheduleDisplayName(schedule: Schedule): string {
  if (schedule.scheduleType === 'private') {
    return schedule.studentName || 'Private Schedule';
  } else {
    return schedule.groupName || 'Group Class';
  }
}

/**
 * ✅ Helper function untuk get participants info
 */
export function getScheduleParticipants(schedule: Schedule): string {
  if (schedule.scheduleType === 'private') {
    return `${schedule.coachName} → ${schedule.studentName}`;
  } else {
    const coaches = schedule.coaches?.map(c => c.fullName).join(', ') || 'Unknown';
    const studentCount = schedule.students?.length || 0;
    return `${coaches} (${studentCount} students)`;
  }
}

/**
 * ✅ Helper function untuk calculate duration
 */
export function calculateDuration(startTime: string, endTime: string): number {
  const timeToMinutes = (time: string): number => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  };

  const startMin = timeToMinutes(startTime);
  const endMin = timeToMinutes(endTime);

  return Math.max(0, endMin - startMin);
}

/**
 * ✅ Helper function untuk get program type label
 */
export function getProgramTypeLabel(programType: string): string {
  const type = programType?.toLowerCase().trim();

  switch (type) {
    case 'private':
      return '🔒 Private';
    case 'semi private':
      return '👥 Semi Private';
    case 'group':
      return '👨‍👩‍👧‍👦 Group Class';
    default:
      return programType || 'N/A';
  }
}

/**
 * ✅ Helper function untuk check if program is group-based
 */
export function isGroupProgram(programType: string): boolean {
  const type = programType?.toLowerCase().trim();
  return type === 'group' || type === 'semi private';
}

/**
 * ✅ Helper function untuk check if program is private
 */
export function isPrivateProgram(programType: string): boolean {
  return programType?.toLowerCase().trim() === 'private';
}

/**
 * ✅ Type guard untuk Schedule
 */
export function isSchedule(value: any): value is Schedule {
  return (
    value &&
    typeof value === 'object' &&
    'scheduleType' in value &&
    'date' in value &&
    'startTime' in value &&
    'endTime' in value
  );
}

/**
 * ✅ Type guard untuk Private Schedule
 */
export function isPrivateSchedule(schedule: Schedule): boolean {
  return (
    schedule.scheduleType === 'private' &&
    !!schedule.studentId &&
    !!schedule.coachId &&
    !!schedule.studentName &&
    !!schedule.coachName
  );
}

/**
 * ✅ Type guard untuk Group Schedule
 */
export function isGroupSchedule(schedule: Schedule): boolean {
  return (
    schedule.scheduleType === 'group' &&
    !!schedule.groupName &&
    !!schedule.coaches &&
    schedule.coaches.length > 0 &&
    !!schedule.students &&
    schedule.students.length > 0
  );
}
