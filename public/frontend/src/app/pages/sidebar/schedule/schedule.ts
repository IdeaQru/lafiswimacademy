// schedule/schedule.component.ts

import {
  Component, OnInit, AfterViewInit, OnDestroy,
  signal, computed, Inject, PLATFORM_ID, ChangeDetectorRef
} from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject, forkJoin } from 'rxjs';
import { startWith, takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';

// Services
import { ScheduleService } from '../../../services/schedule.service';
import { CoachService } from '../../../services/coach.service';
import { StudentService } from '../../../services/student.service';
import { ClassProgramService } from '../../../services/class-program.service';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../services/user.service';

// Models
import { Schedule, SchedulePayload, ReminderSettings, ScheduleType } from '../../../models/schedule.model';
import { Coach } from '../../../models/coach.model';
import { Student } from '../../../models/student.model';

// Local modules
import {
  CalendarDay, STATUS_OPTIONS, PROGRAMS, DISPLAYED_COLUMNS,
  toLocalDateString, formatShortDate, formatFullDate,
  getDayNamed, getDayName, generateGroupName,
  calculateDurationMinutes, extractId, extractProgramType,
  normalizeProgramType, getProgramTypeLabel, mapProgramType
} from './schedule.utils';

import {
  getFilteredStudentsByType, applyScheduleFilters,
  getStatusColor, getStatusLabel, getScheduleDisplayName,
  getScheduleParticipants, getStudentShortNames, getCoachNames,
  buildPrivatePayload, buildGroupOrSemiPayload,
  prepareReplicationPayload, isScheduleExist
} from './schedule.helpers';

// Angular Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatListModule } from '@angular/material/list';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatAutocompleteModule } from '@angular/material/autocomplete';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule,
    MatFormFieldModule, MatAutocompleteModule, MatSelectModule,
    MatInputModule, MatButtonModule, MatIconModule, MatCardModule,
    MatChipsModule, MatRadioModule, MatCheckboxModule, MatListModule,
    MatDatepickerModule, MatNativeDateModule, MatProgressSpinnerModule,
    MatButtonToggleModule, MatDividerModule, MatTableModule, MatTooltipModule,
  ],
  templateUrl: './schedule.html',
  styleUrl: './schedule.scss',
})
export class ScheduleComponent implements OnInit, AfterViewInit, OnDestroy {
  private isBrowser: boolean;
  private destroy$ = new Subject<void>();

  // ==================== STATE ====================
  schedules = signal<Schedule[]>([]);
  coaches = signal<Coach[]>([]);
  students = signal<Student[]>([]);
  selectedDate = signal<Date>(new Date());
  currentMonth = signal<Date>(new Date());
  selectedSchedule = signal<Schedule | null>(null);
  isLoading = signal(false);
  showModal = signal(false);
  modalMode = signal<'create' | 'edit' | 'view'>('view');
  repeatWeeks = signal<number>(0);

  // User
  currentUser = signal<User | null>(null);
  userRole = signal<string>('guest');
  isAdmin = signal<boolean>(false);
  isCoach = signal<boolean>(false);

  // View
  viewMode = signal<'calendar' | 'list'>('calendar');

  // Filters
  filterCoach = signal('');
  filterProgram = signal('');
  filterStatus = signal('');
  filterScheduleType = signal<'all' | 'private' | 'semiPrivate' | 'group'>('all');
  filterDateFrom = signal<Date | null>(null);
  filterDateTo = signal<Date | null>(null);

  // Schedule type
  scheduleType = signal<'private' | 'group' | 'semiPrivate'>('private');
  selectedCoaches = signal<string[]>([]);
  selectedStudents = signal<string[]>([]);
  groupName = signal<string>('');

  // ✅ FIX: Autocomplete lock flags
  isStudentLocked = false;
  isCoachLocked = false;

  // Form controls for autocomplete search
  studentSearchControl = new FormControl<string>('');
  coachSearchControl = new FormControl<string>('');

  studentSearchValue = toSignal(
    this.studentSearchControl.valueChanges.pipe(startWith('')),
    { initialValue: '' }
  );
  coachSearchValue = toSignal(
    this.coachSearchControl.valueChanges.pipe(startWith('')),
    { initialValue: '' }
  );

  // Constants exposed to template
  statusOptions = STATUS_OPTIONS;
  inlineStatusOptions = [
    { value: 'scheduled', label: 'Terjadwal', color: '#3b6fad' },
    { value: 'completed', label: 'Selesai', color: '#4caf50' },
    { value: 'cancelled', label: 'Dibatalkan', color: '#f44336' },
    { value: 'rescheduled', label: 'Dijadwalkan Ulang (Bensin)', color: '#ff9800' },
  ];
  updatingStatusId = signal<string | null>(null);
  programs = PROGRAMS;
  displayedColumns = DISPLAYED_COLUMNS;

  // Form data
  formData: Partial<Schedule> = this.getInitialFormData();
  reminderSettings: ReminderSettings = { enabled: true, beforeHours: 24 };

  // Replication
  showReplicationModal = signal(false);
  replicationData = {
    sourceStart: null as Date | null,
    sourceEnd: null as Date | null,
    targetStart: null as Date | null,
  };

  // ==================== COMPUTED ====================

  filteredStudentsWithSelected = computed(() => {
    const searchValue = (this.studentSearchValue() || '').toLowerCase().trim();
    const allStudents = this.getFilteredStudents();
    const selectedIds = this.selectedStudents();

    const selected = allStudents.filter(s => selectedIds.includes(s._id!));
    const unselected = allStudents.filter(s => {
      if (selectedIds.includes(s._id!)) return false;
      if (!searchValue) return true;
      return (
        s.fullName?.toLowerCase().includes(searchValue) ||
        s.shortName?.toLowerCase().includes(searchValue) ||
        s.studentId?.toLowerCase().includes(searchValue)
      );
    });
    return [...selected, ...unselected];
  });

  filteredCoachesWithSelected = computed(() => {
    const searchValue = (this.coachSearchValue() || '').toLowerCase().trim();
    const allCoaches = this.coaches();
    const selectedIds = this.selectedCoaches();

    const selected = allCoaches.filter(c => selectedIds.includes(c._id!));
    const unselected = allCoaches.filter(c => {
      if (selectedIds.includes(c._id!)) return false;
      if (!searchValue) return true;
      return (
        c.fullName?.toLowerCase().includes(searchValue) ||
        c.phone?.includes(searchValue) ||
        c.email?.toLowerCase().includes(searchValue)
      );
    });
    return [...selected, ...unselected];
  });

  calendarDays = computed(() => {
    try { return this.generateCalendarDays(); }
    catch (e) { console.error('Error generating calendar:', e); return []; }
  });

  filteredSchedules = computed(() => {
    try {
      const currentUserValue = this.currentUser();
      const activeCoachFilter =
        this.filterCoach() ||
        (this.isCoach() && currentUserValue?.coachId
          ? extractId(currentUserValue.coachId)
          : null);

      return applyScheduleFilters(this.schedules() || [], {
        coachId: activeCoachFilter,
        program: this.filterProgram(),
        scheduleType: this.filterScheduleType(),
        status: this.filterStatus(),
        dateFrom: this.filterDateFrom(),
        dateTo: this.filterDateTo(),
      });
    } catch (e) { console.error('Error in filteredSchedules:', e); return []; }
  });

  // ==================== CONSTRUCTOR ====================

  constructor(
    private scheduleService: ScheduleService,
    private coachService: CoachService,
    private studentService: StudentService,
    private classProgramService: ClassProgramService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // ==================== LIFECYCLE ====================

  ngOnInit(): void {
    try {
      const user = this.authService.getUser() as User;
      this.currentUser.set(user);
      this.userRole.set(user?.role || 'guest');
      this.isAdmin.set(user?.role === 'admin' || user?.role === 'superadmin');
      this.isCoach.set(user?.role === 'coach');

      if (this.isCoach() && user?.coachId) {
        const coachId = extractId(user.coachId);
        if (coachId) this.filterCoach.set(coachId);
      }
      this.loadCoaches();
      this.loadStudents();
      this.classProgramService.loadPublicClasses()
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => {
          const dynamicCats = this.classProgramService.allActiveCategoryNames();
          if (dynamicCats.length > 0) {
            this.programs = dynamicCats;
          }
        });
    } catch (e) { console.error('Error in ngOnInit:', e); }
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      setTimeout(() => this.loadSchedules(), 0);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ==================== DATA LOADING ====================

  loadSchedules(): void {
    if (!this.isBrowser) return;
    this.isLoading.set(true);

    const cm = this.currentMonth();
    if (!cm) { this.isLoading.set(false); return; }

    const year = cm.getFullYear();
    const month = cm.getMonth();
    const startDate = toLocalDateString(new Date(year, month, 1));
    const endDate = toLocalDateString(new Date(year, month + 1, 0));

    this.scheduleService.getSchedulesByDateRange(startDate, endDate).subscribe({
      next: (response) => {
        let schedules: Schedule[] = [];
        if (response?.data) {
          schedules = Array.isArray(response.data)
            ? response.data
            : [response.data as Schedule];
        }
        const normalized = schedules.map(s => ({
          ...s,
          coachId: s.scheduleType === 'private' ? extractId(s.coachId) || s.coachId : s.coachId,
          studentId: s.scheduleType === 'private' ? extractId(s.studentId) || s.studentId : s.studentId,
        }));
        this.schedules.set(normalized);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading schedules:', err);
        this.schedules.set([]);
        this.isLoading.set(false);
        this.showSweetAlert({ icon: 'error', title: 'Error!', text: err?.error?.message || 'Gagal mengambil jadwal', confirmButtonColor: '#3b6fad' });
      },
    });
  }

  loadCoaches(): void {
    this.coachService.getAllCoachesSimple().pipe(takeUntil(this.destroy$)).subscribe({
      next: (coaches: Coach[]) => this.coaches.set(coaches.filter(c => c.status === 'Aktif')),
      error: () => this.coaches.set([]),
    });
  }

  loadStudents(): void {
    this.studentService.getAllStudentsSimple().subscribe({
      next: (students: Student[]) => this.students.set((students || []).filter(s => s.status === 'Aktif')),
      error: () => this.students.set([]),
    });
  }

  // ==================== INIT HELPERS ====================

  private getInitialFormData(): Partial<Schedule> {
    this.repeatWeeks = signal<number>(0);
    return {
      scheduleType: 'private', studentId: '', coachId: '', groupName: '',
      program: '', programCategory: '', date: new Date(),
      startTime: '08:00', endTime: '09:00', duration: 60,
      location: 'Kolam Utama', notes: '', status: 'scheduled',
      reminderEnabled: true, reminderSent: false,
    };
  }

  // ==================== AUTOCOMPLETE HANDLERS (✅ FIX) ====================

  /**
   * ✅ FIXED: Saat student dipilih dari dropdown, kita:
   * 1. Simpan ID ke formData
   * 2. Set display text ke FormControl (BUKAN displayWith)
   * 3. Lock input supaya tidak bisa diedit manual
   */
// Di component TS:
onStudentSelected(studentId: string): void {
  this.formData.studentId = studentId;
  this.isStudentLocked = true;
  const student = this.students().find(s => s._id === studentId);
  if (student) {
    // ✅ Set display text langsung ke FormControl
    this.studentSearchControl.setValue(
      `${student.fullName} (${student.shortName || '-'})`,
      { emitEvent: false }
    );
  }
}


  /** ✅ FIXED: Same pattern for coach */
  onCoachSelected(coachId: string): void {
    if (!coachId) return;
    this.formData.coachId = coachId;
    this.isCoachLocked = true;

    const coach = this.coaches().find(c => c._id === coachId);
    if (coach) {
      this.coachSearchControl.setValue(coach.fullName, { emitEvent: false });
    }
  }

  /** ✅ Unlock student field untuk pilih ulang */
  unlockStudent(): void {
    this.isStudentLocked = false;
    this.formData.studentId = '';
    this.studentSearchControl.setValue('', { emitEvent: true });
  }

  /** ✅ Unlock coach field untuk pilih ulang */
  unlockCoach(): void {
    this.isCoachLocked = false;
    this.formData.coachId = '';
    this.coachSearchControl.setValue('', { emitEvent: true });
  }

  // ==================== FILTERED DATA DELEGATES ====================

  getFilteredStudents(): Student[] {
    return getFilteredStudentsByType(
      this.students(),
      this.scheduleType(),
      (code: string) => this.classProgramService.getScheduleModeByCode(code)
    );
  }

  getFilteredCoaches(): Coach[] {
    return this.coaches();
  }

  getProgramCategoryLabel(student: Student): string {
    const cls = this.classProgramService.findByCode(student.programType);
    if (cls) return `${cls.icon || '🏊'} ${cls.name}`;
    return getProgramTypeLabel(student.programType);
  }

  // ==================== TEMPLATE DELEGATES ====================
  // Delegate ke helper functions supaya template tetap bisa panggil method

  formatShortDate = formatShortDate;
  formatDate = formatFullDate;
  getDayNamed = getDayNamed;
  getStatusColor = getStatusColor;
  getStatusLabel = getStatusLabel;
  getScheduleDisplayName = getScheduleDisplayName;
  getScheduleParticipants = getScheduleParticipants;

  getStudentShortNames(schedule: Schedule): string {
    return getStudentShortNames(schedule, this.students());
  }

  getCoachNames(coaches: any[]): string {
    return getCoachNames(coaches);
  }

  getCoachDisplayName(coach: any): string {
    return `${coach.fullName}${coach.phone ? ` (${coach.phone})` : ''}`;
  }

  getStudentDisplayName(student: any): string {
    return `${student.fullName}${student.shortName ? ` (${student.shortName})` : ''}`;
  }

  // ==================== PERMISSIONS ====================

  canCreateSchedule(): boolean { return this.isAdmin(); }

  canEditSchedule(schedule: Schedule): boolean {
    if (this.isAdmin()) return true;
    // if (this.isCoach()) {
    //   const userCoachId = extractId(this.currentUser()?.coachId);
    //   if (schedule.scheduleType === 'private') return extractId(schedule.coachId) === userCoachId;
    //   return schedule.coaches?.some(c => c._id === userCoachId) || false;
    // }
    return false;
  }

  canDeleteSchedule(_schedule: Schedule): boolean { return this.isAdmin(); }

  // ==================== CALENDAR ====================

  generateCalendarDays(): CalendarDay[] {
    const cm = this.currentMonth();
    if (!cm) return [];

    const year = cm.getFullYear();
    const month = cm.getMonth();
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const today = new Date(); today.setHours(0, 0, 0, 0);
    const schedules = this.filteredSchedules() || [];
    const days: CalendarDay[] = [];

    for (let i = 0; i < 42; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);
      const dStr = toLocalDateString(d);

      days.push({
        date: d,
        dayNumber: d.getDate(),
        isCurrentMonth: d.getMonth() === month,
        isToday: d.toDateString() === today.toDateString(),
        schedules: schedules.filter(s => s?.date && toLocalDateString(s.date) === dStr),
      });
    }
    return days;
  }

  previousMonth(): void {
    const d = new Date(this.currentMonth());
    d.setMonth(d.getMonth() - 1);
    this.currentMonth.set(d);
    this.loadSchedules();
  }

  nextMonth(): void {
    const d = new Date(this.currentMonth());
    d.setMonth(d.getMonth() + 1);
    this.currentMonth.set(d);
    this.loadSchedules();
  }

  goToToday(): void {
    this.currentMonth.set(new Date());
    this.loadSchedules();
  }

  selectDate(date: Date): void { this.selectedDate.set(date); }

  // ==================== SCHEDULE TYPE ====================

  switchScheduleType(type: 'private' | 'group' | 'semiPrivate'): void {
    this.scheduleType.set(type);
    this.selectedCoaches.set([]);
    this.selectedStudents.set([]);
    this.groupName.set(generateGroupName(type));
    this.formData.studentId = '';
    this.formData.coachId = '';
    this.isStudentLocked = false;
    this.isCoachLocked = false;
    this.studentSearchControl.setValue('', { emitEvent: false });
    this.coachSearchControl.setValue('', { emitEvent: false });
    this.cdr?.markForCheck?.();
  }

  isCoachSelected(coachId: string): boolean { return this.selectedCoaches().includes(coachId); }
  isStudentSelected(studentId: string): boolean { return this.selectedStudents().includes(studentId); }

  toggleStudentSelection(studentId: string): void {
    const current = this.selectedStudents();
    const idx = current.indexOf(studentId);
    this.selectedStudents.set(idx === -1 ? [...current, studentId] : current.filter(id => id !== studentId));
    this.studentSearchControl.setValue('', { emitEvent: false });
  }

  toggleCoachSelection(coachId: string): void {
    const current = this.selectedCoaches();
    const idx = current.indexOf(coachId);
    this.selectedCoaches.set(idx === -1 ? [...current, coachId] : current.filter(id => id !== coachId));
    this.coachSearchControl.setValue('', { emitEvent: false });
  }

  generateGroupName(): string {
    return generateGroupName(this.scheduleType());
  }

  // ==================== FILTERS ====================

  setFilterProgramType(type: 'all' | 'private' | 'semiPrivate' | 'group'): void {
    this.filterScheduleType.set(type);
  }

  clearFilters(): void {
    this.filterCoach.set('');
    this.filterProgram.set('');
    this.filterStatus.set('');
    this.filterScheduleType.set('all');
  }

  setDateFilter(preset: 'today' | 'week' | 'month' | 'all'): void {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    switch (preset) {
      case 'today':
        this.filterDateFrom.set(today);
        this.filterDateTo.set(today);
        break;
      case 'week': {
        const sw = new Date(today);
        const day = sw.getDay();
        sw.setDate(sw.getDate() - day + (day === 0 ? -6 : 1));
        const ew = new Date(sw); ew.setDate(sw.getDate() + 6);
        this.filterDateFrom.set(sw);
        this.filterDateTo.set(ew);
        break;
      }
      case 'month': {
        this.filterDateFrom.set(new Date(today.getFullYear(), today.getMonth(), 1));
        this.filterDateTo.set(new Date(today.getFullYear(), today.getMonth() + 1, 0));
        break;
      }
      case 'all':
        this.filterDateFrom.set(null);
        this.filterDateTo.set(null);
        break;
    }
  }

  // ==================== MODAL ====================

  openCreateModal(): void {
    if (!this.canCreateSchedule()) {
      this.showSweetAlert({ icon: 'error', title: 'Akses Ditolak', text: 'Anda tidak memiliki akses untuk membuat jadwal!' });
      return;
    }
    this.isStudentLocked = false;
    this.isCoachLocked = false;
    this.studentSearchControl.setValue('', { emitEvent: false });
    this.coachSearchControl.setValue('', { emitEvent: false });

    this.formData = { ...this.getInitialFormData(), date: toLocalDateString(this.selectedDate()) as any };
    this.scheduleType.set('private');
    this.selectedCoaches.set([]);
    this.selectedStudents.set([]);
    this.groupName.set(generateGroupName('private'));
    this.modalMode.set('create');
    this.showModal.set(true);
  }

  openEditModal(schedule: Schedule): void {
    this.repeatWeeks.set(0);
    if (!this.canEditSchedule(schedule)) {
      this.showSweetAlert({ icon: 'error', title: 'Akses Ditolak', text: 'Anda tidak memiliki akses untuk mengedit jadwal ini!' });
      return;
    }

    this.selectedSchedule.set(schedule);
    const dateStr = toLocalDateString(schedule.date);

    if (schedule.scheduleType === 'private') {
      this.scheduleType.set('private');
      this.formData = {
        ...schedule,
        studentId: extractId(schedule.studentId) || '',
        coachId: extractId(schedule.coachId) || '',
        date: dateStr as any,
        startTime: schedule.startTime || '08:00',
        endTime: schedule.endTime || '09:00',
        duration: schedule.duration || 60,
        location: schedule.location || 'Kolam Utama',
        program: schedule.program || '',
        programCategory: schedule.programCategory || '',
        status: schedule.status || 'scheduled',
        notes: schedule.notes || '',
        reminderEnabled: schedule.reminderEnabled ?? false,
        reminderSent: schedule.reminderSent || false,
      };
      // ✅ FIX: Set display text & lock
      const student = this.students().find(s => s._id === this.formData.studentId);
      const coach = this.coaches().find(c => c._id === this.formData.coachId);
      this.studentSearchControl.setValue(
        student ? `${student.fullName}${student.shortName ? ' (' + student.shortName + ')' : ''}` : '',
        { emitEvent: false }
      );
      this.coachSearchControl.setValue(coach ? coach.fullName : '', { emitEvent: false });
      this.isStudentLocked = true;
      this.isCoachLocked = true;

    } else if (schedule.scheduleType === 'semiPrivate') {
      this.scheduleType.set('semiPrivate');
      this.groupName.set(schedule.groupName || '');
      const coachIds = schedule.coaches?.map(c => c._id).filter((id): id is string => !!id) || [];
      const studentIds = schedule.students?.map(s => s._id).filter((id): id is string => !!id) || [];
      this.selectedCoaches.set(coachIds);
      this.selectedStudents.set(studentIds);
      this.formData = {
        ...schedule, date: dateStr as any,
        startTime: schedule.startTime || '08:00', endTime: schedule.endTime || '09:00',
        duration: schedule.duration || 60, location: schedule.location || 'Kolam Utama',
        program: schedule.program || '', programCategory: schedule.programCategory || '',
        status: schedule.status || 'scheduled', notes: schedule.notes || '',
        reminderEnabled: schedule.reminderEnabled ?? false,
      };
      setTimeout(() => this.cdr.detectChanges(), 100);

    } else {
      this.scheduleType.set('group');
      this.groupName.set(schedule.groupName || '');
      const coachIds = schedule.coaches?.map(c => c.id || c._id).filter((id): id is string => !!id) || [];
      const studentIds = schedule.students?.map(s => s._id || s.id).filter((id): id is string => !!id) || [];
      this.selectedCoaches.set(coachIds);
      this.selectedStudents.set(studentIds);
      this.formData = {
        ...schedule, date: dateStr as any,
        startTime: schedule.startTime || '08:00', endTime: schedule.endTime || '09:00',
        duration: schedule.duration || 60, location: schedule.location || 'Kolam Utama',
        program: schedule.program || '', programCategory: schedule.programCategory || '',
        status: schedule.status || 'scheduled', notes: schedule.notes || '',
        reminderEnabled: schedule.reminderEnabled ?? false,
      };
      setTimeout(() => this.cdr.detectChanges(), 100);
    }

    this.modalMode.set('edit');
    this.showModal.set(true);
  }

  openViewModal(schedule: Schedule): void {
    this.selectedSchedule.set(schedule);
    this.modalMode.set('view');
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.selectedSchedule.set(null);
    this.scheduleType.set('private');
    this.selectedCoaches.set([]);
    this.selectedStudents.set([]);
    this.groupName.set('');
    this.formData = this.getInitialFormData();
    this.isStudentLocked = false;
    this.isCoachLocked = false;
    this.studentSearchControl.setValue('', { emitEvent: false });
    this.coachSearchControl.setValue('', { emitEvent: false });
  }

  // ==================== CRUD ====================

  saveSchedule(): void {
    if (!this.validateFormBeforeSubmit()) return;
    if (this.modalMode() === 'create') this.createSchedule();
    else if (this.modalMode() === 'edit') this.updateSchedule();
  }

  createSchedule(): void {
    this.isLoading.set(true);
    const weeksToRepeat = this.repeatWeeks();
    if (weeksToRepeat === 0) { this.executeCreateSingle(); return; }
    this.executeCreateBatch(weeksToRepeat);
  }

  private executeCreateSingle(): void {
    if (this.scheduleType() === 'private') this.createPrivateSchedule();
    else if (this.scheduleType() === 'group') this.createGroupSchedule();
    else this.createSemiPrivateSchedule();
  }

  private async executeCreateBatch(weeks: number): Promise<void> {
    const baseDate = new Date(this.formData.date as any);
    let successCount = 0, failCount = 0;

    for (let i = 0; i <= weeks; i++) {
      const nextDate = new Date(baseDate);
      nextDate.setDate(baseDate.getDate() + (i * 7));
      this.formData.date = toLocalDateString(nextDate) as any;

      try { await this.createSchedulePromise(); successCount++; }
      catch { failCount++; }
    }

    this.formData.date = toLocalDateString(baseDate) as any;
    this.isLoading.set(false);
    this.closeModal();
    this.loadSchedules();

    if (failCount === 0) {
      this.showSweetAlert({ icon: 'success', title: 'Selesai!', text: `Berhasil membuat ${successCount} jadwal.`, timer: 2000, showConfirmButton: false });
    } else {
      this.showSweetAlert({ icon: 'warning', title: 'Selesai Sebagian', text: `Berhasil: ${successCount}, Gagal: ${failCount}.` });
    }
  }

  private createSchedulePromise(): Promise<any> {
    return new Promise((resolve, reject) => {
      let payload: any;
      if (this.scheduleType() === 'private') {
        payload = buildPrivatePayload(this.formData, this.students(), this.coaches());
      } else {
        payload = buildGroupOrSemiPayload(
          this.scheduleType() as 'group' | 'semiPrivate',
          this.formData, this.groupName(),
          this.selectedCoaches(), this.selectedStudents(),
          this.coaches(), this.students()
        );
      }
      this.scheduleService.createSchedule(payload).subscribe({ next: resolve, error: reject });
    });
  }

  private createPrivateSchedule(): void {
    const student = this.students().find(s => s._id === this.formData.studentId);
    const coach = this.coaches().find(c => c._id === this.formData.coachId);

    if (!student || !coach) {
      this.showSweetAlert({ icon: 'error', title: 'Data Tidak Lengkap', text: 'Siswa atau Pelatih tidak ditemukan!' });
      this.isLoading.set(false); return;
    }

    const payload: SchedulePayload = {
      scheduleType: 'private',
      groupName: this.formData.groupName,
      studentId: student._id || '',
      coachId: coach._id || '',
      coachPhone: coach.phone || '',
      date: toLocalDateString(this.formData.date as any),
      startTime: this.formData.startTime || '08:00',
      endTime: this.formData.endTime || '09:00',
      program: this.classProgramService.findByCode(student.programType)?.name || mapProgramType(student.programType),
      location: this.formData.location || 'Kolam Utama',
      status: (this.formData.status as any) || 'scheduled',
      notes: this.formData.notes || '',
      reminderEnabled: this.formData.reminderEnabled !== false,
    };

    this.scheduleService.createSchedule(payload).subscribe({
      next: () => {
        this.closeModal(); this.isLoading.set(false);
        this.showSweetAlert({ icon: 'success', title: 'Berhasil!', text: `Private Training untuk ${student.fullName} berhasil dibuat`, timer: 2000, showConfirmButton: false });
        this.loadSchedules();
      },
      error: (err) => {
        this.isLoading.set(false);
        this.showSweetAlert({ icon: 'error', title: 'Gagal!', text: err?.error?.error || err?.error?.message || 'Gagal membuat jadwal' });
      },
    });
  }

  private createGroupSchedule(): void {
    const sc = this.selectedCoaches(), ss = this.selectedStudents();
    if (sc.length === 0) { this.showSweetAlert({ icon: 'error', title: 'Error', text: 'Pilih minimal 1 pelatih!' }); this.isLoading.set(false); return; }
    if (ss.length === 0) { this.showSweetAlert({ icon: 'error', title: 'Error', text: 'Pilih minimal 1 siswa!' }); this.isLoading.set(false); return; }

    const payload = buildGroupOrSemiPayload('group', this.formData, this.groupName(), sc, ss, this.coaches(), this.students());
    payload.date = toLocalDateString(this.formData.date as any);

    this.scheduleService.createSchedule(payload).subscribe({
      next: () => {
        this.closeModal(); this.isLoading.set(false);
        this.showSweetAlert({ icon: 'success', title: 'Berhasil!', text: 'Group Class berhasil dibuat!', timer: 2000, showConfirmButton: false });
        this.loadSchedules();
      },
      error: (err) => {
        this.isLoading.set(false);
        this.showSweetAlert({ icon: 'error', title: 'Gagal!', text: err?.error?.error || err?.error?.message || 'Gagal membuat group class' });
      },
    });
  }

  private createSemiPrivateSchedule(): void {
    const sc = this.selectedCoaches(), ss = this.selectedStudents();
    if (sc.length === 0) { this.showSweetAlert({ icon: 'error', title: 'Error', text: 'Pilih minimal 1 pelatih!' }); this.isLoading.set(false); return; }
    if (ss.length < 2 || ss.length > 3) { this.showSweetAlert({ icon: 'error', title: 'Error', text: 'Semi-private harus 2-3 siswa!' }); this.isLoading.set(false); return; }

    const payload = buildGroupOrSemiPayload('semiPrivate', this.formData, this.groupName(), sc, ss, this.coaches(), this.students());
    payload.date = toLocalDateString(this.formData.date as any);

    this.scheduleService.createSchedule(payload).subscribe({
      next: () => {
        this.closeModal(); this.isLoading.set(false);
        this.showSweetAlert({ icon: 'success', title: 'Berhasil!', text: 'Jadwal Semi Private berhasil dibuat!', timer: 2000, showConfirmButton: false });
        this.loadSchedules();
      },
      error: (err) => {
        this.isLoading.set(false);
        this.showSweetAlert({ icon: 'error', title: 'Gagal!', text: err?.error?.error || err?.error?.message || 'Gagal membuat semi-private' });
      },
    });
  }

  updateSchedule(): void {
    if (!this.selectedSchedule()?._id) return;
    this.isLoading.set(true);

    let updatedData: any;

    if (this.isCoach()) {
      updatedData = { status: this.formData.status, notes: this.formData.notes };
    } else if (this.scheduleType() === 'private') {
      const student = this.students().find(s => s._id === this.formData.studentId);
      const coach = this.coaches().find(c => c._id === this.formData.coachId);
      if (!student || !coach) {
        this.showSweetAlert({ icon: 'error', title: 'Data Tidak Lengkap', text: 'Siswa atau Pelatih tidak ditemukan!' });
        this.isLoading.set(false); return;
      }
      updatedData = {
        scheduleType: 'private',
        studentId: student._id, coachId: coach._id,
        studentName: student.fullName, studentPhone: student.phone,
        coachName: coach.fullName, coachPhone: coach.phone,
        date: toLocalDateString(this.formData.date as any),
        startTime: this.formData.startTime || '08:00',
        endTime: this.formData.endTime || '09:00',
        program: this.classProgramService.findByCode(student.programType)?.name || mapProgramType(student.programType),
        programCategory: student.programCategory,
        location: this.formData.location || 'Kolam Utama',
        status: this.formData.status || 'scheduled',
        notes: this.formData.notes || '',
        reminderEnabled: this.formData.reminderEnabled ?? false,
      };
    } else {
      // Group / Semi Private
      const sc = this.selectedCoaches(), ss = this.selectedStudents();
      if (sc.length === 0 || ss.length === 0) {
        this.showSweetAlert({ icon: 'error', title: 'Data Kurang', text: 'Pilih minimal 1 pelatih dan 1 siswa!' });
        this.isLoading.set(false); return;
      }
      updatedData = buildGroupOrSemiPayload(
        this.scheduleType() as 'group' | 'semiPrivate',
        this.formData, this.groupName(), sc, ss, this.coaches(), this.students()
      );
      updatedData.date = toLocalDateString(this.formData.date as any);
    }

    this.scheduleService.updateSchedule(this.selectedSchedule()!._id!, updatedData).subscribe({
      next: () => {
        this.closeModal(); this.isLoading.set(false);
        const t = this.scheduleType();
        const msg = t === 'private' ? 'Jadwal Private' : t === 'semiPrivate' ? 'Jadwal Semi Private' : 'Jadwal Group Class';
        this.showSweetAlert({ icon: 'success', title: 'Berhasil!', text: `${msg} berhasil diupdate`, timer: 2000, showConfirmButton: false });
        this.loadSchedules();
      },
      error: (err) => {
        this.isLoading.set(false);
        this.showSweetAlert({ icon: 'error', title: 'Gagal!', text: err?.error?.error || err?.error?.message || 'Gagal mengupdate jadwal' });
      },
    });

    // Batch repeat for edit
    const weeksToRepeat = this.repeatWeeks();
    if (weeksToRepeat > 0) {
      this.executeBatchCreate(weeksToRepeat, 1, true);
    }
  }

  private async executeBatchCreate(weeks: number, startIndex: number, isFromEdit = false): Promise<void> {
    const baseDate = new Date(this.formData.date as any);
    let successCount = 0, failCount = 0;

    for (let i = startIndex; i <= weeks; i++) {
      const nextDate = new Date(baseDate);
      nextDate.setDate(baseDate.getDate() + (i * 7));
      this.formData.date = toLocalDateString(nextDate) as any;
      try { await this.createSchedulePromise(); successCount++; }
      catch { failCount++; }
    }
    this.formData.date = toLocalDateString(baseDate) as any;

    if (failCount === 0 && successCount > 0) {
      this.finishAction(isFromEdit
        ? `Jadwal diupdate & ${successCount} jadwal minggu depan berhasil dibuat!`
        : `Berhasil membuat ${successCount} jadwal.`);
    } else if (failCount > 0) {
      this.isLoading.set(false); this.closeModal(); this.loadSchedules();
      this.showSweetAlert({ icon: 'warning', title: 'Selesai Sebagian', text: `Berhasil: ${successCount}, Gagal: ${failCount}.` });
    }
  }

  private finishAction(message: string): void {
    this.isLoading.set(false); this.closeModal(); this.loadSchedules();
    this.showSweetAlert({ icon: 'success', title: 'Sukses!', text: message, timer: 2000, showConfirmButton: false });
  }

  async deleteSchedule(id: string): Promise<void> {
    const schedule = this.schedules().find(s => s._id === id);
    if (schedule && !this.canDeleteSchedule(schedule)) {
      this.showSweetAlert({ icon: 'error', title: 'Akses Ditolak', text: 'Anda tidak memiliki akses untuk menghapus jadwal!' });
      return;
    }

    const result = await this.showSweetAlert({
      title: 'Hapus Jadwal?', text: 'Apakah Anda yakin?', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#f44336', cancelButtonColor: '#999',
      confirmButtonText: 'Ya, Hapus!', cancelButtonText: 'Batal',
    });
    if (!result.isConfirmed) return;

    this.isLoading.set(true);
    this.scheduleService.deleteSchedule(id).subscribe({
      next: () => {
        this.schedules.update(list => list.filter(s => s._id !== id));
        this.closeModal(); this.isLoading.set(false);
        this.showSweetAlert({ icon: 'success', title: 'Terhapus!', text: 'Jadwal berhasil dihapus', timer: 2000, showConfirmButton: false });
      },
      error: (err) => {
        this.isLoading.set(false);
        this.showSweetAlert({ icon: 'error', title: 'Gagal!', text: err.message || 'Gagal menghapus jadwal' });
      },
    });
  }

  // ==================== STATUS & REMINDER ====================

  normalizeStatus(status: string | undefined): string {
    const lower = (status || 'scheduled').toLowerCase().trim();
    if (['completed', 'selesai'].includes(lower)) return 'completed';
    if (['cancelled', 'batal'].includes(lower)) return 'cancelled';
    if (lower === 'rescheduled') return 'rescheduled';
    if (lower === 'archived') return 'archived';
    return 'scheduled';
  }

  onInlineStatusChange(row: Schedule, event: Event): void {
    const selectEl = event.target as HTMLSelectElement;
    const newStatus = selectEl.value;
    const oldStatus = this.normalizeStatus(row.status);

    if (!this.isAdmin() || !row._id || newStatus === oldStatus) {
      selectEl.value = oldStatus;
      return;
    }

    // Kembalikan visual select ke status lama sampai dikonfirmasi
    selectEl.value = oldStatus;

    const oldLabel = getStatusLabel(oldStatus);
    const newLabel = getStatusLabel(newStatus);
    const coachDisplay = row.scheduleType === 'private'
      ? (row.coachName || '-')
      : getCoachNames(row.coaches || []);
    const studentDisplay = getStudentShortNames(row, this.students());
    const bensinNote = newStatus === 'rescheduled'
      ? `<div style="margin-top:10px;padding:8px 10px;border-radius:6px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;font-size:12px;">
           ⛽ Sesi berstatus <strong>Dijadwalkan Ulang</strong> akan dihitung sebagai <strong>Bensin</strong> di laporan pelatih.
         </div>`
      : '';

    this.showSweetAlert({
      title: 'Konfirmasi Ubah Status?',
      icon: 'question',
      html: `
        <div style="text-align:left;font-size:13px;line-height:1.6;">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;margin-bottom:12px;">
            <div><strong>Tanggal:</strong> ${formatShortDate(row.date)} (${row.startTime} - ${row.endTime})</div>
            <div><strong>Pelatih:</strong> ${coachDisplay}</div>
            <div><strong>Siswa:</strong> ${studentDisplay}</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;">
            <span style="padding:4px 10px;border-radius:14px;color:#fff;font-weight:600;font-size:12px;background:${getStatusColor(oldStatus)};">${oldLabel}</span>
            <span style="font-weight:700;color:#64748b;">→</span>
            <span style="padding:4px 10px;border-radius:14px;color:#fff;font-weight:600;font-size:12px;background:${getStatusColor(newStatus)};">${newLabel}</span>
          </div>
          ${bensinNote}
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Ya, Ubah Status',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#3b6fad',
      cancelButtonColor: '#94a3b8',
    }).then((result: any) => {
      if (!result?.isConfirmed || !row._id) return;

      this.updatingStatusId.set(row._id);
      this.scheduleService.updateScheduleStatus(row._id, newStatus).subscribe({
        next: () => {
          this.schedules.update(list =>
            list.map(item =>
              item._id === row._id
                ? { ...item, status: newStatus as Schedule['status'] }
                : item
            )
          );
          this.updatingStatusId.set(null);
          this.showSweetAlert({
            icon: 'success',
            title: 'Berhasil!',
            text: `Status diubah ke ${newLabel}`,
            timer: 1500,
            showConfirmButton: false,
          });
        },
        error: (err) => {
          this.updatingStatusId.set(null);
          this.showSweetAlert({
            icon: 'error',
            title: 'Gagal!',
            text: err?.error?.message || err?.message || 'Gagal mengupdate status',
          });
        },
      });
    });
  }

  updateStatus(id: string, status: string): void {
    this.scheduleService.updateScheduleStatus(id, status).subscribe({
      next: () => {
        this.loadSchedules();
        this.showSweetAlert({ icon: 'success', title: 'Berhasil!', text: 'Status berhasil diupdate', timer: 2000, showConfirmButton: false });
      },
      error: (err) => this.showSweetAlert({ icon: 'error', title: 'Gagal!', text: err.message || 'Gagal mengupdate status' }),
    });
  }

  toggleReminder(schedule: Schedule): void {
    if (!schedule._id) return;
    const newStatus = !schedule.reminderEnabled;
    this.scheduleService.toggleReminder(schedule._id, newStatus).subscribe({
      next: () => {
        this.loadSchedules();
        this.showSweetAlert({ icon: 'success', title: 'Berhasil!', text: `Pengingat WhatsApp ${newStatus ? 'diaktifkan' : 'dinonaktifkan'}`, timer: 2000, showConfirmButton: false });
      },
      error: (err) => this.showSweetAlert({ icon: 'error', title: 'Gagal!', text: err.message || 'Gagal mengubah status pengingat' }),
    });
  }

  confirmManualReminder(type: 'daily' | 'weekly'): void {
    const title = type === 'daily' ? 'Kirim Rekap Harian?' : 'Kirim Rekap Mingguan?';
    const text = type === 'daily'
      ? 'Sistem akan mengirimkan jadwal HARI INI ke masing-masing pelatih dan rekap ke Admin.'
      : 'Sistem akan mengirimkan jadwal MINGGU INI ke masing-masing pelatih dan rekap ke Admin.';

    Swal.fire({ title, text, icon: 'question', showCancelButton: true, confirmButtonColor: '#25D366', cancelButtonColor: '#d33', confirmButtonText: 'Ya, Kirim Sekarang!', cancelButtonText: 'Batal' })
      .then(result => { if (result.isConfirmed) this.sendManualReminder(type); });
  }

  sendManualReminder(type: 'daily' | 'weekly'): void {
    this.isLoading.set(true);
    this.scheduleService.triggerManualReminder(type).subscribe({
      next: () => {
        this.isLoading.set(false);
        Swal.fire({ title: 'Berhasil!', text: `Pesan rekap ${type === 'daily' ? 'harian' : 'mingguan'} sedang diproses.`, icon: 'success', timer: 2000, showConfirmButton: false });
      },
      error: () => { this.isLoading.set(false); Swal.fire('Error', 'Gagal mengirim pesan rekap.', 'error'); },
    });
  }

  // ==================== REPLICATION ====================

  openReplicationModal(): void {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));
    const sunday = new Date(today.setDate(diff + 6));
    const nextMonday = new Date(today.setDate(diff + 7));

    this.replicationData = { sourceStart: monday, sourceEnd: sunday, targetStart: nextMonday };
    this.showReplicationModal.set(true);
  }

  closeReplicationModal(): void { this.showReplicationModal.set(false); }

  submitReplication(): void {
    const { sourceStart, sourceEnd, targetStart } = this.replicationData;
    if (!sourceStart || !sourceEnd || !targetStart) {
      this.showSweetAlert({ icon: 'warning', title: 'Data Kurang', text: 'Harap isi semua tanggal.' });
      return;
    }

    const srcDayIdx = sourceStart.getDay();
    const targetDayIdx = targetStart.getDay();
    let adjustedTarget = new Date(targetStart);
    let dayShiftInfo = '';

    if (srcDayIdx !== targetDayIdx) {
      const daysToAdd = (srcDayIdx - targetDayIdx + 7) % 7;
      adjustedTarget.setDate(adjustedTarget.getDate() + daysToAdd);
      dayShiftInfo = `<div style="background:#fff3cd;padding:10px;border-radius:5px;margin-bottom:10px;font-size:0.9em"><strong>⚠️ Penyesuaian Otomatis:</strong><br>Target digeser ke <b>${getDayName(adjustedTarget)}, ${formatShortDate(adjustedTarget)}</b>.</div>`;
    }

    const diffDays = Math.ceil((adjustedTarget.getTime() - sourceStart.getTime()) / (1000 * 60 * 60 * 24));
    this.isLoading.set(true);

    this.scheduleService.getSchedules().subscribe({
      next: (allSchedules) => {
        const sourceSchedules = allSchedules.filter((s: any) => {
          const sDate = new Date(s.date); sDate.setHours(0, 0, 0, 0);
          const start = new Date(sourceStart); start.setHours(0, 0, 0, 0);
          const end = new Date(sourceEnd); end.setHours(23, 59, 59, 999);
          return sDate >= start && sDate <= end;
        });

        if (sourceSchedules.length === 0) {
          this.isLoading.set(false);
          this.showSweetAlert({ icon: 'info', title: 'Tidak Ada Jadwal', text: 'Tidak ada jadwal pada rentang sumber.' });
          return;
        }

        const tasks: any[] = [];
        let skipped = 0;

        sourceSchedules.forEach((src: any) => {
          const targetDate = new Date(new Date(src.date));
          targetDate.setDate(targetDate.getDate() + diffDays);
          if (isScheduleExist(allSchedules, src, targetDate)) { skipped++; }
          else { tasks.push(this.scheduleService.createSchedule(prepareReplicationPayload(src, targetDate))); }
        });

        if (tasks.length === 0) {
          this.isLoading.set(false);
          this.showSweetAlert({ icon: 'warning', title: 'Semua Terlewati', text: `Semua ${skipped} jadwal sudah ada di target.` });
          return;
        }

        this.showSweetAlert({
          icon: 'question', title: 'Konfirmasi Replikasi',
          html: `${dayShiftInfo}<p>Total: <b>${sourceSchedules.length}</b></p><p style="color:green">Dibuat: <b>${tasks.length}</b></p><p style="color:red">Duplikat: <b>${skipped}</b></p>`,
          showCancelButton: true, confirmButtonText: 'Ya, Lanjutkan', confirmButtonColor: '#3b6fad',
        }).then(res => {
          if (res.isConfirmed) {
            forkJoin(tasks).subscribe({
              next: (results) => {
                this.isLoading.set(false); this.closeReplicationModal();
                this.showSweetAlert({ icon: 'success', title: 'Sukses!', text: `Berhasil menyalin ${results.length} jadwal.`, timer: 2000, showConfirmButton: false });
                this.loadSchedules();
              },
              error: () => {
                this.isLoading.set(false);
                this.showSweetAlert({ icon: 'error', title: 'Gagal', text: 'Terjadi kesalahan saat replikasi.' });
              },
            });
          } else { this.isLoading.set(false); }
        });
      },
      error: () => { this.isLoading.set(false); },
    });
  }

  duplicateCurrentWeek(): void {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const startOfWeek = new Date(today); startOfWeek.setDate(today.getDate() + diffToMonday); startOfWeek.setHours(0, 0, 0, 0);
    const endOfWeek = new Date(startOfWeek); endOfWeek.setDate(startOfWeek.getDate() + 6); endOfWeek.setHours(23, 59, 59, 999);

    this.showSweetAlert({
      icon: 'question', title: 'Replikasi Jadwal?',
      text: `Duplikasi jadwal ${formatShortDate(startOfWeek)} - ${formatShortDate(endOfWeek)} ke minggu depan?`,
      showCancelButton: true, confirmButtonText: 'Ya, Replikasi!', cancelButtonText: 'Batal', confirmButtonColor: '#3b6fad',
    }).then(result => {
      if (result.isConfirmed) this.executeReplication(startOfWeek, endOfWeek);
    });
  }

  private executeReplication(start: Date, end: Date): void {
    this.isLoading.set(true);
    this.scheduleService.getSchedules().subscribe({
      next: (allSchedules) => {
        const toDuplicate = allSchedules.filter((s: any) => {
          const sDate = new Date(s.date); sDate.setHours(0, 0, 0, 0);
          const startCmp = new Date(start); startCmp.setHours(0, 0, 0, 0);
          const endCmp = new Date(end); endCmp.setHours(23, 59, 59, 999);
          return sDate >= startCmp && sDate <= endCmp;
        });

        if (toDuplicate.length === 0) {
          this.isLoading.set(false);
          this.showSweetAlert({ icon: 'info', title: 'Kosong', text: 'Tidak ada jadwal ditemukan.' });
          return;
        }

        const tasks = toDuplicate.map((s: any) => {
          const newDate = new Date(s.date); newDate.setDate(newDate.getDate() + 7);
          return this.scheduleService.createSchedule(prepareReplicationPayload(s, newDate));
        });

        forkJoin(tasks).subscribe({
          next: (results) => {
            this.isLoading.set(false);
            this.showSweetAlert({ icon: 'success', title: 'Selesai!', text: `Berhasil menduplikasi ${results.length} jadwal.`, timer: 2000, showConfirmButton: false });
            this.loadSchedules();
          },
          error: () => {
            this.isLoading.set(false);
            this.showSweetAlert({ icon: 'error', title: 'Gagal Sebagian', text: 'Cek console untuk detail.' });
            this.loadSchedules();
          },
        });
      },
      error: () => {
        this.isLoading.set(false);
        this.showSweetAlert({ icon: 'error', title: 'Gagal', text: 'Gagal mengambil data jadwal.' });
      },
    });
  }

  // ==================== VALIDATION ====================

  private validateFormBeforeSubmit(): boolean {
    if (this.scheduleType() === 'private') {
      if (!this.formData.studentId || !this.formData.coachId) {
        this.showSweetAlert({ icon: 'error', title: 'Data Kurang', text: 'Siswa dan Pelatih wajib dipilih!' });
        return false;
      }
    } else {
      if (this.selectedCoaches().length === 0 || this.selectedStudents().length === 0) {
        this.showSweetAlert({ icon: 'error', title: 'Data Kurang', text: 'Pilih minimal 1 pelatih dan 1 siswa!' });
        return false;
      }
      if (this.scheduleType() === 'group' && !this.groupName()) {
        this.showSweetAlert({ icon: 'error', title: 'Data Kurang', text: 'Nama Group Class wajib diisi!' });
        return false;
      }
    }
    return true;
  }

  // ==================== UTILITY ====================

  calculateDuration(): void {
    if (this.formData.startTime && this.formData.endTime) {
      this.formData.duration = calculateDurationMinutes(this.formData.startTime as string, this.formData.endTime as string);
    }
  }

  formatTime(time: string): string { return time || ''; }

  switchViewMode(mode: 'calendar' | 'list'): void { this.viewMode.set(mode); }

  getMonthName(): string {
    try { return this.currentMonth().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }); }
    catch { return ''; }
  }

  onFilterChange(): void {}

  getSchedulesForDate(date: Date): Schedule[] {
    const dateStr = toLocalDateString(date);
    return (this.filteredSchedules() || []).filter(s => s?.date && toLocalDateString(s.date) === dateStr);
  }

  getStudentCountByType(typeFilter: string): number {
    return this.students().filter(s => this.classProgramService.getScheduleModeByCode(s.programType) === typeFilter).length;
  }

  private showSweetAlert(config: any): Promise<any> {
    if (!this.isBrowser || typeof window === 'undefined') return Promise.resolve({ isConfirmed: false });
    try { return Swal.fire(config); }
    catch { return Promise.resolve({ isConfirmed: false }); }
  }
    displayStudentFn = (studentId: string): string => {
    if (!studentId) return '';
    const student = this.students().find(s => s._id === studentId);
    return student ? `${student.fullName} (${student.shortName || '-'})` : '';
  };
   displayCoachFn = (coachId: string): string => {
    if (!coachId) return '';
    const coach = this.coaches().find(c => c._id === coachId);
    return coach ? coach.fullName : '';
  };
}
