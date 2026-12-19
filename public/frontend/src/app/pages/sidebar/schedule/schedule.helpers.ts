// schedule/schedule.helpers.ts

import { signal } from '@angular/core';
import { Schedule, SchedulePayload } from '../../../models/schedule.model';
import { Coach } from '../../../models/coach.model';
import { Student } from '../../../models/student.model';
import {
  extractProgramType, normalizeProgramType, mapProgramType,
  toLocalDateString, calculateDurationMinutes, extractId,
  extractCoachIds, STATUS_OPTIONS
} from './schedule.utils';

/**
 * Mixin-style helpers — dipanggil dari component dengan `this` context.
 * Import dan panggil sebagai standalone functions, passing data yang dibutuhkan.
 */

// ==================== FILTERING ====================

/** Get students filtered by current schedule type */
export function getFilteredStudentsByType(
  allStudents: Student[],
  scheduleType: 'private' | 'semiPrivate' | 'group',
  resolveMode?: (programType: string) => 'private' | 'semiPrivate' | 'group'
): Student[] {
  if (!scheduleType) return allStudents;
  return allStudents.filter(s => {
    if (resolveMode) {
      return resolveMode(s.programType) === scheduleType;
    }
    const extracted = extractProgramType(s.programType);
    const normalized = normalizeProgramType(extracted);
    return normalized === scheduleType;
  });
}

/** Filter schedules by all active filters */
export function applyScheduleFilters(
  schedules: Schedule[],
  filters: {
    coachId: string | null;
    program: string;
    scheduleType: string;
    status: string;
    dateFrom: Date | null;
    dateTo: Date | null;
  }
): Schedule[] {
  let filtered = schedules;

  // Coach filter
  if (filters.coachId) {
    filtered = filtered.filter(s => {
      if (s.scheduleType === 'private') {
        return extractId(s.coachId)?.toString() === filters.coachId;
      }
      return s.coaches?.some(c => c._id === filters.coachId) || false;
    });
  }

  // Program filter
  if (filters.program && filters.program !== 'all') {
    filtered = filtered.filter(s => s.program === filters.program);
  }

  // Schedule type filter
  if (filters.scheduleType && filters.scheduleType !== 'all') {
    filtered = filtered.filter(s => s.scheduleType === filters.scheduleType);
  }

  // Status filter
  if (filters.status && filters.status !== 'all') {
    filtered = filtered.filter(s => s.status === filters.status);
  }

  // Date range filter
  if (filters.dateFrom || filters.dateTo) {
    filtered = filtered.filter(s => {
      if (!s.date) return false;
      const scheduleDate = new Date(s.date);
      scheduleDate.setHours(0, 0, 0, 0);

      if (filters.dateFrom) {
        const from = new Date(filters.dateFrom);
        from.setHours(0, 0, 0, 0);
        if (scheduleDate < from) return false;
      }
      if (filters.dateTo) {
        const to = new Date(filters.dateTo);
        to.setHours(23, 59, 59, 999);
        if (scheduleDate > to) return false;
      }
      return true;
    });
  }

  return filtered;
}

// ==================== DISPLAY HELPERS ====================

export function getStatusColor(status: string | undefined): string {
  return STATUS_OPTIONS.find(o => o.value === status)?.color || '#999';
}

export function getStatusLabel(status: string | undefined): string {
  return STATUS_OPTIONS.find(o => o.value === status)?.label || status || '';
}

export function getScheduleDisplayName(schedule: Schedule): string {
  if (schedule.scheduleType === 'private') {
    return schedule.studentName || 'Jadwal';
  }
  return schedule.groupName || 'Group Class';
}

export function getScheduleParticipants(schedule: Schedule): string {
  if (schedule.scheduleType === 'private') {
    return `${schedule.coachName} - ${schedule.studentName}`;
  }
  const coachNames = schedule.coaches?.map(c => c.fullName).join(', ') || 'Unknown';
  const studentCount = schedule.students?.length || 0;
  return `${coachNames} (${studentCount} siswa)`;
}

export function getStudentShortNames(schedule: Schedule, allStudents: Student[]): string {
  if (!schedule.students && !schedule.studentId) return 'Tidak ada siswa';

  // Private
  if (schedule.scheduleType === 'private' && schedule.studentId) {
    const s = allStudents.find(st => st._id === schedule.studentId);
    return s?.shortName || s?.fullName || 'Tidak ada siswa';
  }

  // String (single ID)
  if (typeof schedule.students === 'string') {
    const s = allStudents.find(st => st._id === schedule.students);
    return s?.shortName || s?.fullName || 'Tidak ada siswa';
  }

  // Array
  if (Array.isArray(schedule.students)) {
    if (schedule.students.length === 0) return 'Tidak ada siswa';

    const names = schedule.students
      .map((student: any) => {
        if (typeof student === 'string') {
          const full = allStudents.find(s => s._id === student);
          return full?.shortName || full?.fullName || null;
        }
        if (typeof student === 'object' && student) {
          const full = allStudents.find(s => s._id === student._id);
          return full?.shortName || student.shortName || full?.fullName || student.fullName || null;
        }
        return null;
      })
      .filter(Boolean);

    return names.length > 0 ? names.join(', ') : 'Tidak ada siswa';
  }

  return 'Format siswa tidak valid';
}

export function getCoachNames(coaches: any[]): string {
  if (!coaches || coaches.length === 0) return '-';
  return coaches.map(c => c.fullName || 'Unknown').join(', ');
}

// ==================== PAYLOAD BUILDERS ====================

export function buildPrivatePayload(
  formData: Partial<Schedule>,
  students: Student[],
  coaches: Coach[]
): SchedulePayload {
  const student = students.find(s => s._id === formData.studentId);
  const coach = coaches.find(c => c._id === formData.coachId);
  const mappedProgram = mapProgramType(student?.programType || 'private');

  return {
    scheduleType: 'private',
    groupName: formData.groupName,
    studentId: student?._id,
    coachId: coach?._id,
    coachPhone: coach?.phone,
    date: formData.date as any,
    startTime: formData.startTime || '08:00',
    endTime: formData.endTime || '09:00',
    program: mappedProgram,
    location: formData.location || 'Kolam Utama',
    status: (formData.status as any) || 'scheduled',
    notes: formData.notes || '',
    reminderEnabled: formData.reminderEnabled !== false,
  };
}

export function buildGroupOrSemiPayload(
  type: 'group' | 'semiPrivate',
  formData: Partial<Schedule>,
  groupName: string,
  selectedCoachIds: string[],
  selectedStudentIds: string[],
  allCoaches: Coach[],
  allStudents: Student[]
): any {
  const coachesData = allCoaches
    .filter(c => selectedCoachIds.includes(c._id!))
    .map(c => ({ _id: c._id, fullName: c.fullName, phone: c.phone }));

  const studentsData = allStudents
    .filter(s => selectedStudentIds.includes(s._id!))
    .map(s => ({ _id: s._id, fullName: s.fullName, phone: s.phone }));

  const firstStudentProgram = studentsData.length > 0
    ? allStudents.find(s => selectedStudentIds.includes(s._id!))?.programType || ''
    : '';
  const mappedProgram = mapProgramType(firstStudentProgram);

  return {
    scheduleType: type,
    groupName,
    coachIds: selectedCoachIds,
    studentIds: selectedStudentIds,
    coaches: coachesData,
    students: studentsData,
    date: formData.date,
    startTime: formData.startTime || '08:00',
    endTime: formData.endTime || '09:00',
    duration: calculateDurationMinutes(formData.startTime as string, formData.endTime as string),
    program: mappedProgram,
    programCategory: type === 'semiPrivate' ? 'Semi Private' : 'Group',
    location: formData.location || 'Kolam Utama',
    status: formData.status || 'scheduled',
    notes: formData.notes || '',
    reminderEnabled: formData.reminderEnabled !== false,
  };
}

/** Prepare replication payload from existing schedule */
export function prepareReplicationPayload(oldSchedule: any, newDate: Date): any {
  const dateStr = toLocalDateString(newDate);
  const base = {
    date: dateStr,
    startTime: oldSchedule.startTime,
    endTime: oldSchedule.endTime,
    duration: oldSchedule.duration,
    location: oldSchedule.location,
    status: 'scheduled',
    notes: oldSchedule.notes,
    reminderEnabled: oldSchedule.reminderEnabled,
  };

  if (oldSchedule.scheduleType === 'private') {
    return {
      ...base,
      scheduleType: 'private',
      studentId: oldSchedule.studentId?._id || oldSchedule.studentId,
      coachId: oldSchedule.coachId?._id || oldSchedule.coachId,
      program: oldSchedule.program,
      programCategory: oldSchedule.programCategory,
    };
  }

  return {
    ...base,
    scheduleType: oldSchedule.scheduleType,
    groupName: oldSchedule.groupName,
    program: oldSchedule.program,
    programCategory: oldSchedule.programCategory,
    coaches: oldSchedule.coaches.map((c: any) => ({
      _id: c._id || c.id,
      fullName: c.fullName,
      phone: c.phone,
    })),
    students: oldSchedule.students.map((s: any) => ({
      _id: s._id || s.id,
      fullName: s.fullName,
      phone: s.phone,
    })),
  };
}

/** Check if schedule already exists at target */
export function isScheduleExist(
  allSchedules: any[],
  src: any,
  targetDate: Date
): boolean {
  const targetDateStr = toLocalDateString(targetDate);

  return allSchedules.some(existing => {
    const existingDateStr = toLocalDateString(new Date(existing.date));
    if (existingDateStr !== targetDateStr) return false;
    if (existing.startTime !== src.startTime) return false;

    const existingCoachIds = extractCoachIds(existing);
    const srcCoachIds = extractCoachIds(src);
    return existingCoachIds.some((id: string) => srcCoachIds.includes(id));
  });
}
