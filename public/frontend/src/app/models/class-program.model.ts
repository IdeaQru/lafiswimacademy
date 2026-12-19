// frontend/src/app/models/class-program.model.ts

export type ScheduleMode = 'private' | 'semiPrivate' | 'group';

export interface ClassCategory {
  _id?: string;
  name: string;
  isActive: boolean;
  description: string;
  ageRange: string;
  duration: string;
  benefits: string[];
}

export interface ClassProgram {
  _id?: string;
  code: string;
  name: string;
  icon: string;
  categoryLabel: string;
  participants: string;
  duration: string;
  description: string;
  highlightSubtext: string;
  badge?: string;
  featured: boolean;
  comingSoon: boolean;
  scheduleMode: ScheduleMode;
  displayOrder: number;
  isActive: boolean;
  showOnHome: boolean;
  showOnRegistration: boolean;
  categories: ClassCategory[];
  studentCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export type ClassToggleField =
  | 'isActive'
  | 'showOnHome'
  | 'showOnRegistration'
  | 'comingSoon'
  | 'featured';

export interface ClassProgramResponse<T = ClassProgram[]> {
  success: boolean;
  count?: number;
  message?: string;
  data: T;
}
