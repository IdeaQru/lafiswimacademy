// schedule/schedule.utils.ts

// ==================== INTERFACES ====================

export interface CalendarDay {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  schedules: any[];
}

export interface StatusOption {
  value: string;
  label: string;
  color: string;
}

// ==================== CONSTANTS ====================

export const PROGRAMS = ['Aquatike', 'Beginner', 'Teen & Adult', 'Therapy', 'Preschool'];

export const STATUS_OPTIONS: StatusOption[] = [
  { value: 'scheduled', label: 'Terjadwal', color: '#3b6fad' },
  { value: 'completed', label: 'Selesai', color: '#4caf50' },
  { value: 'cancelled', label: 'Dibatalkan', color: '#f44336' },
  { value: 'rescheduled', label: 'Dijadwalkan Ulang (Bensin)', color: '#ff9800' },
  { value: 'archived', label: 'Arsip', color: '#9e9e9e' },
];

export const DISPLAYED_COLUMNS = ['date', 'type', 'student', 'coach', 'program', 'status', 'actions'];

// ==================== PROGRAM TYPE HELPERS ====================

/** Extract program type from DB format: "nama (type)" → "type" */
export function extractProgramType(programTypeField: string): string {
  if (!programTypeField) return '';
  const match = programTypeField.match(/\((.*?)\)/);
  if (match && match[1]) return match[1].toLowerCase().trim();
  return programTypeField.toLowerCase().trim();
}

/** Normalize program type to standard enum */
export function normalizeProgramType(type: string): 'private' | 'semiPrivate' | 'group' | 'unknown' {
  const n = type.toLowerCase().trim();
  if (['semiprivate', 'semipriv', 'semi-private', 'semi private'].includes(n)) return 'semiPrivate';
  if (n === 'private') return 'private';
  if (n === 'group' || n.startsWith('group')) return 'group';
  return 'unknown';
}

/** Map program type to display label */
export function getProgramTypeLabel(programTypeField: string): string {
  const normalized = normalizeProgramType(extractProgramType(programTypeField));
  switch (normalized) {
    case 'private': return '🔒 Private';
    case 'semiPrivate': return '👥 Semi Private';
    case 'group': return '👨‍👩‍👧‍👦 Group Class';
    default: return `📂 ${programTypeField}`;
  }
}

/** Map programType field to backend program name */
export function mapProgramType(programTypeField: string): string {
  const normalized = normalizeProgramType(extractProgramType(programTypeField));
  const mapping: Record<string, string> = {
    private: 'Private Training',
    semiPrivate: 'Semi Private Training',
    group: 'Group Class',
  };
  return mapping[normalized] || 'Private Training';
}

// ==================== DATE HELPERS ====================

export function toLocalDateString(date: Date | string): string {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatShortDate(date: Date | string | undefined): string {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatFullDate(date: Date | string | undefined): string {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export function getDayNamed(dateInput: string | Date): string {
  if (!dateInput) return '-';
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(new Date(dateInput));
}

export function getDayName(date: Date): string {
  return date.toLocaleDateString('id-ID', { weekday: 'long' });
}

export function calculateDurationMinutes(startTime: string, endTime: string): number {
  try {
    const [sh, sm] = startTime.split(':').map(Number);
    const [eh, em] = endTime.split(':').map(Number);
    return (eh * 60 + em) - (sh * 60 + sm);
  } catch {
    return 60;
  }
}

export function generateGroupName(type: 'semiPrivate' | 'group' | 'private'): string {
  const prefix = type === 'semiPrivate' ? 'Semi Private' : 'Group';
  const dateSuffix = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  return `${prefix} ${dateSuffix} ${rand}`;
}

// ==================== ID HELPERS ====================

export function extractId(value: any): string | null {
  if (!value) return null;
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value._id) return value._id.toString();
  return value.toString();
}

export function extractCoachIds(schedule: any): string[] {
  if (schedule.scheduleType === 'private') {
    return [schedule.coachId?._id || schedule.coachId].filter((id: any) => !!id);
  }
  if (!schedule.coaches) return [];
  return schedule.coaches.map((c: any) => c._id || c.id || c).filter((id: any) => !!id);
}
