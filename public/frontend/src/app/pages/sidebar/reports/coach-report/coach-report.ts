// src/app/components/reports/coach-report/coach-report.component.ts

import {
  Component, Input, Output, EventEmitter,
  OnInit, OnChanges, SimpleChanges,
  ChangeDetectorRef, OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Subject } from 'rxjs';
import { takeUntil, finalize, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { AuthService } from '../../../../services/auth.service';
import { User } from '../../../../services/user.service';
import Swal from 'sweetalert2';

// ==================== INTERFACES ====================

interface DateRange {
  startDate: string;
  endDate: string;
}

interface CoachReportData {
  stats: {
    totalCoaches: number;
    totalSessions: number;
    totalEvaluations: number;
  };
  coachReports: CoachReportDetail[];
}

interface CoachReportDetail {
  _id?: string;
  coachId: string;
  coachName: string;
  specialization: string;
  totalSessions: number;
  completedSessions: number;
  cancelledSessions: number;
  rescheduledSessions?: number;
  upcomingSessions: number;
  sessions: CoachSessionWithEval[];
  totalStudents?: number;
}

interface CoachSessionWithEval {
  scheduleId: string;
  scheduleDate: Date | string;
  scheduleTime: string;
  location: string;
  program: string;
  programCategory: string;
  status: string;
  scheduleType: 'private' | 'semiPrivate' | 'group';
  groupName?: string;
  students: StudentInSession[];
  studentId?: any;
  studentName?: string;
  studentCount?: number;
  evaluations?: StudentEvaluationMerged[];
}

interface StudentInSession {
  _id: string;
  studentId: string;
  fullName: string;
  shortName: string;
  classLevel: string;
}

interface StudentEvaluationMerged {
  studentId: string;
  studentName: string;
  studentLevel: string;
  attendance?: string;
  notes?: string;
  coachEvaluations: CoachEvaluation[];
  coachNotesHistory?: CoachNoteHistory[];
}

interface CoachEvaluation {
  coachId: string;
  coachName: string;
  attendance: string;
  notes: string;
}

interface CoachNoteHistory {
  coachName: string;
  notes: string;
  addedAt: string;
}

interface EvaluationItem {
  studentId: string;
  attendance: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit';
  notes: string;
}

interface BulkEvaluationDto {
  scheduleId: string;
  coachId: string;
  trainingDate: Date | string;
  evaluations: EvaluationItem[];
}

// ==================== COMPONENT ====================

@Component({
  selector: 'app-coach-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './coach-report.html',
  styleUrl: './coach-report.scss'
})
export class CoachReport implements OnInit, OnChanges, OnDestroy {
  @Input() dateRange!: DateRange;
  @Output() toast = new EventEmitter<{
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
  }>();

  isLoading = false;
  isSavingEvaluation = false;
  isExporting = false;

  coachReport: CoachReportData | null = null;

  currentUser: User | null = null;
  userRole: string = 'guest';
  isAdmin: boolean = false;
  isCoach: boolean = false;
  userCoachId: string | null = null;

  // Inline Status Dropdown (Khusus Admin — seragam dengan Penjadwalan)
  inlineStatusOptions = [
    { value: 'scheduled', label: 'Terjadwal', color: '#3b6fad' },
    { value: 'completed', label: 'Selesai', color: '#4caf50' },
    { value: 'cancelled', label: 'Dibatalkan', color: '#f44336' },
    { value: 'rescheduled', label: 'Dijadwalkan Ulang (Bensin)', color: '#ff9800' }
  ];
  updatingStatusId: string | null = null;

  selectedSession: CoachSessionWithEval | null = null;
  evaluationForm: {
    [studentId: string]: {
      attendance: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit';
      notes: string;
    };
  } = {};
  showEvaluationModal = false;

  previousCoachNotes: { [studentId: string]: CoachNoteHistory[] } = {};
  loadDuration: string = '';

  // ✅ Map _id → shortName dari /students — diisi sekali saat init
  private studentShortNameMap = new Map<string, string>();

  private destroy$ = new Subject<void>();

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private authService: AuthService
  ) {}

  // ==================== LIFECYCLE ====================

  ngOnInit(): void {
    this.currentUser = this.authService.getUser() as User;
    this.userRole = this.currentUser?.role || 'guest';
    this.isAdmin = this.userRole === 'admin' || this.userRole === 'superadmin';
    this.isCoach = this.userRole === 'coach';

    if (this.isCoach && this.currentUser?.coachId) {
      this.userCoachId = typeof this.currentUser.coachId === 'object'
        ? (this.currentUser.coachId as any)._id
        : this.currentUser.coachId;
    }

    // ✅ Load student list dulu, baru load report
    this.loadStudentShortNames();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dateRange'] && !changes['dateRange'].firstChange) {
      this.loadCoachReport();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ==================== STUDENT SHORT NAME MAP ====================

  /**
   * ✅ Fetch semua students dari endpoint yang sudah ada,
   * bangun map _id → shortName.
   * Setelah selesai, baru load coach report.
   */
  private loadStudentShortNames(): void {
    this.http.get<any>(`${environment.apiUrl}/students`, {
      params: { limit: '9999', status: 'all' }
    })
      .pipe(
        takeUntil(this.destroy$),
        catchError((err) => {
          // Jika gagal, tetap lanjut load report — pakai fallback firstName
          console.warn('⚠️ Gagal fetch student list, shortName pakai fallback firstName:', err.message);
          return of(null);
        })
      )
      .subscribe(response => {
        const students: any[] = response?.data ?? response?.students ?? [];

        students.forEach((s: any) => {
          const id = s._id?.toString();
          if (id) {
            // Prioritas: shortName dari DB → firstName dari fullName
            const short = this.resolveShortName(s.shortName, s.fullName);
            this.studentShortNameMap.set(id, short);
          }
        });

        console.log(`✅ studentShortNameMap loaded: ${this.studentShortNameMap.size} students`);

        // ✅ Baru load coach report setelah map siap
        this.loadCoachReport();
      });
  }

  // ==================== SHORTNAME HELPER ====================

  private resolveShortName(shortName?: string, fullName?: string): string {
    if (shortName && shortName.trim()) return shortName.trim();
    if (fullName && fullName.trim()) return fullName.trim().split(' ')[0];
    return '-';
  }

  /**
   * ✅ Resolve shortName untuk satu student:
   * Cek map dulu → fallback resolveShortName dari data lokal
   */
  private getShortNameForStudent(id: string, shortName?: string, fullName?: string): string {
    return this.studentShortNameMap.get(id)
      ?? this.resolveShortName(shortName, fullName);
  }

  // ==================== NORMALIZE SESSIONS ====================

  private normalizeSessionData(sessions: CoachSessionWithEval[]): CoachSessionWithEval[] {
    return sessions.map((session: CoachSessionWithEval) => {

      // ── PRIVATE ──────────────────────────────────────────────
      if (session.scheduleType === 'private') {
        if (!session.students || session.students.length === 0) {
          const student = this.extractPrivateStudentFallback(session);
          session.students = student ? [student] : [];
        } else {
          session.students = session.students.map(st => ({
            ...st,
            // ✅ Cek map dulu, baru fallback
            shortName: this.getShortNameForStudent(st._id, st.shortName, st.fullName)
          }));
        }
      }

      // ── SEMI PRIVATE & GROUP ──────────────────────────────────
      if (session.scheduleType === 'semiPrivate' || session.scheduleType === 'group') {
        session.students = (session.students ?? []).map(st => ({
          ...st,
          // ✅ Ambil dari map student list — pasti ada shortName asli
          shortName: this.getShortNameForStudent(st._id, st.shortName, st.fullName)
        }));
      }

      if (!session.students) session.students = [];

      return session;
    });
  }

  private extractPrivateStudentFallback(session: CoachSessionWithEval): StudentInSession | null {
    if (
      session.studentId &&
      typeof session.studentId === 'object' &&
      session.studentId._id
    ) {
      const s = session.studentId;
      const id = s._id?.toString() || s._id;
      return {
        _id: id,
        studentId: s.studentId || id || '',
        fullName: s.fullName || 'Unknown Student',
        shortName: this.getShortNameForStudent(id, s.shortName, s.fullName),
        classLevel: s.classLevel || ''
      };
    }

    if (session.studentId && typeof session.studentId === 'string') {
      return {
        _id: session.studentId,
        studentId: session.studentId,
        fullName: session.studentName || 'Unknown Student',
        shortName: this.getShortNameForStudent(
          session.studentId, undefined, session.studentName
        ),
        classLevel: ''
      };
    }

    return null;
  }

  // ==================== LOAD REPORT ====================

  loadCoachReport(): void {
    const startTime = performance.now();
    this.isLoading = true;

    const params: any = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };

    if (this.isCoach && this.userCoachId) {
      params.coachId = this.userCoachId;
    }

    this.http.get<any>(`${environment.apiUrl}/evaluations/coach-report`, { params })
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.loadDuration = `${Math.round(performance.now() - startTime)}ms`;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          if (response?.data?.coachReports) {
            response.data.coachReports.forEach((coach: CoachReportDetail) => {
              coach.sessions = this.normalizeSessionData(coach.sessions ?? []);
            });

            const mergedReport = this.mergeAllCoachesIntoOne(response.data.coachReports);
            response.data.coachReports = [mergedReport];
            response.data.stats.totalCoaches = 1;
          }

          this.coachReport = response.data;
        },
        error: (error: HttpErrorResponse) => {
          console.error('❌ Error loadCoachReport:', error);
          this.toast.emit({ message: 'Gagal memuat laporan', type: 'error' });
        }
      });
  }

  // ==================== MERGE COACHES ====================

  private mergeAllCoachesIntoOne(coachReports: CoachReportDetail[]): CoachReportDetail {
    if (coachReports.length === 0) {
      return {
        coachId: '', coachName: 'No Data', specialization: '',
        totalSessions: 0, completedSessions: 0,
        cancelledSessions: 0, rescheduledSessions: 0, upcomingSessions: 0, sessions: []
      };
    }

    const uniqueSessionsMap = new Map<string, CoachSessionWithEval>();
    coachReports.forEach((coach: CoachReportDetail) => {
      (coach.sessions ?? []).forEach((session: CoachSessionWithEval) => {
        if (!uniqueSessionsMap.has(session.scheduleId)) {
          uniqueSessionsMap.set(session.scheduleId, session);
        }
      });
    });

    const uniqueSessions = Array.from(uniqueSessionsMap.values())
      .sort((a, b) => {
        const dateA = new Date(a.scheduleDate).getTime();
        const dateB = new Date(b.scheduleDate).getTime();
        if (dateA !== dateB) return dateA - dateB;
        return this.getStartTime(a.scheduleTime)
          .localeCompare(this.getStartTime(b.scheduleTime));
      });

    const allCoachNames = coachReports
      .map(c => c.coachName)
      .filter((name, idx, arr) => arr.indexOf(name) === idx)
      .join(' & ');

    const completedSessions = uniqueSessions.filter(s =>
      ['completed', 'selesai'].includes(s.status?.toLowerCase() ?? '')
    ).length;

    const cancelledSessions = uniqueSessions.filter(s =>
      ['cancelled', 'batal'].includes(s.status?.toLowerCase() ?? '')
    ).length;

    const rescheduledSessions = uniqueSessions.filter(s =>
      (s.status?.toLowerCase() ?? '') === 'rescheduled'
    ).length;

    const upcomingSessions = uniqueSessions.filter(s =>
      ['scheduled', 'pending', 'active'].includes(s.status?.toLowerCase() ?? '')
    ).length;

    const uniqueStudentIds = new Set<string>();
    uniqueSessions.forEach(s =>
      s.students?.forEach(st => uniqueStudentIds.add(st._id))
    );

    return {
      coachId: coachReports[0].coachId,
      coachName: allCoachNames,
      specialization: coachReports[0].specialization,
      sessions: uniqueSessions,
      totalSessions: uniqueSessions.length,
      completedSessions,
      cancelledSessions,
      rescheduledSessions,
      upcomingSessions,
      totalStudents: uniqueStudentIds.size
    };
  }

  // ==================== DATE & FORMAT HELPERS ====================

  getStartTime(timeRange: string): string {
    if (!timeRange) return '00:00';
    return timeRange.split('-')[0].trim();
  }

  getDayNamed(dateInput: string | Date): string {
    if (!dateInput) return '-';
    return new Intl.DateTimeFormat('id-ID', { weekday: 'long' })
      .format(new Date(dateInput));
  }

  formatDateTimeComplete(date: Date | string, timeRange: string): string {
    const d = new Date(date);
    const dayName = d.toLocaleDateString('id-ID', { weekday: 'long' });
    const dateStr = d.toLocaleDateString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
    return `${dayName}, ${dateStr} • ${this.getStartTime(timeRange)}`;
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  }

  formatDateTime(date: Date | string): string {
    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  formatNumber(num: number): string {
    return num?.toString() ?? '0';
  }

  // ==================== STUDENT DISPLAY HELPERS ====================

  getStudentShortNames(students: StudentInSession[]): string {
    if (!students || students.length === 0) return '-';
    const names = students
      .map(s => this.getShortNameForStudent(s._id, s.shortName, s.fullName))
      .filter(n => n && n !== '-')
      .join(', ');
    return names.length > 50 ? names.substring(0, 47) + '...' : names || '-';
  }

  getFullStudentNamesList(students: StudentInSession[]): string {
    if (!students || students.length === 0) return 'Tidak ada siswa';
    return students
      .map((s, idx) => `${idx + 1}. ${s.fullName || 'Unknown'} (${s.studentId || '-'})`)
      .join('\n');
  }

  getStudentCountLabel(session: CoachSessionWithEval): string {
    const count = session.students?.length ?? 0;
    if (session.scheduleType === 'private') return '1 Siswa';
    if (session.scheduleType === 'semiPrivate') return `${count} Siswa (Semi Private)`;
    return `${count} Siswa (Group)`;
  }

  // ==================== SESSION BADGE HELPERS ====================

  getSessionBadgeLabel(scheduleType: string): string {
    if (scheduleType === 'private') return 'Private 1:1';
    if (scheduleType === 'semiPrivate') return 'Semi Private';
    return 'Group Class';
  }

  getSessionBadgeClass(scheduleType: string): string {
    if (scheduleType === 'private') return 'badge-private';
    if (scheduleType === 'semiPrivate') return 'badge-semiprivate';
    return 'badge-group';
  }

  getSessionIcon(scheduleType: string): string {
    if (scheduleType === 'private') return '👤';
    if (scheduleType === 'semiPrivate') return '👥';
    return '👨‍👩‍👧‍👦';
  }

  isGroupOrSemiPrivateSession(session: CoachSessionWithEval): boolean {
    return session.scheduleType === 'group' || session.scheduleType === 'semiPrivate';
  }

  isPrivateSession(session: CoachSessionWithEval): boolean {
    return session.scheduleType === 'private';
  }

  // ==================== EVALUATION HELPERS ====================

  hasEvaluation(session: CoachSessionWithEval): boolean {
    return !!(session.evaluations && session.evaluations.length > 0);
  }

  getEvaluationCount(session: CoachSessionWithEval): number {
    return session.evaluations?.length ?? 0;
  }

  canEvaluateSession(session: CoachSessionWithEval): boolean {
    return !['cancelled', 'batal'].includes(session.status?.toLowerCase() ?? '');
  }

  getCoachesDisplay(session: CoachSessionWithEval): string {
    if (!session.evaluations || session.evaluations.length === 0) return '-';
    const coachNames = new Set<string>();
    session.evaluations.forEach((ev: StudentEvaluationMerged) => {
      ev.coachEvaluations?.forEach((ce: CoachEvaluation) => {
        if (ce.coachName) coachNames.add(ce.coachName);
      });
    });
    return Array.from(coachNames).join(', ') || '-';
  }

  // ==================== EVALUATION MODAL ====================

  openEvaluationForm(session: CoachSessionWithEval): void {
    if (!this.canEvaluateSession(session)) {
      this.toast.emit({ message: 'Sesi ini sudah dibatalkan', type: 'warning' });
      return;
    }

    if (!session.students || session.students.length === 0) {
      this.toast.emit({ message: 'Tidak ada siswa dalam sesi ini', type: 'error' });
      return;
    }

    this.selectedSession = session;
    this.evaluationForm = {};
    this.previousCoachNotes = {};

    session.students.forEach((student: StudentInSession) => {
      const existingEval = session.evaluations?.find(
        (e: StudentEvaluationMerged) => e.studentId === student._id.toString()
      );

      this.evaluationForm[student._id] = {
        attendance: (existingEval?.attendance as any) ?? 'Hadir',
        notes: existingEval?.notes ?? ''
      };

      if (existingEval?.coachNotesHistory) {
        this.previousCoachNotes[student._id] = existingEval.coachNotesHistory;
      }
    });

    this.showEvaluationModal = true;
    this.cdr.detectChanges();
  }

  closeEvaluationForm(): void {
    this.showEvaluationModal = false;
    this.selectedSession = null;
    this.evaluationForm = {};
    this.previousCoachNotes = {};
    this.cdr.detectChanges();
  }

  saveEvaluations(): void {
    if (!this.selectedSession || this.isSavingEvaluation) return;

    const targetSession = this.selectedSession;
    const evaluations: EvaluationItem[] = (targetSession.students ?? [])
      .map((student: StudentInSession) => ({
        studentId: student._id,
        attendance: this.evaluationForm[student._id]?.attendance ?? 'Hadir',
        notes: this.evaluationForm[student._id]?.notes ?? ''
      }));

    const hadirCount = evaluations.filter(e => e.attendance === 'Hadir').length;
    const tidakHadirCount = evaluations.filter(e => e.attendance === 'Tidak Hadir').length;
    const izinCount = evaluations.filter(e => e.attendance === 'Izin').length;
    const sakitCount = evaluations.filter(e => e.attendance === 'Sakit').length;

    Swal.fire({
      title: 'Konfirmasi Simpan Evaluasi?',
      icon: 'question',
      html: `
        <div style="text-align:left;font-size:13px;line-height:1.6;">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;margin-bottom:10px;">
            <div><strong>Tanggal:</strong> ${this.formatDate(targetSession.scheduleDate)} (${targetSession.scheduleTime})</div>
            <div><strong>Lokasi:</strong> ${targetSession.location || '-'}</div>
            <div><strong>Jumlah Siswa:</strong> ${evaluations.length} siswa</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:12px;font-weight:600;">
            <span style="padding:3px 9px;border-radius:12px;background:#dcfce7;color:#166534;">✓ Hadir: ${hadirCount}</span>
            <span style="padding:3px 9px;border-radius:12px;background:#fee2e2;color:#991b1b;">✕ Tidak Hadir: ${tidakHadirCount}</span>
            <span style="padding:3px 9px;border-radius:12px;background:#fef3c7;color:#92400e;">📝 Izin: ${izinCount}</span>
            <span style="padding:3px 9px;border-radius:12px;background:#e0f2fe;color:#075985;">🤒 Sakit: ${sakitCount}</span>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Ya, Simpan Evaluasi',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#94a3b8'
    }).then((result) => {
      if (!result?.isConfirmed) return;

      const bulkData: BulkEvaluationDto = {
        scheduleId: targetSession.scheduleId,
        coachId: this.userCoachId ?? '',
        trainingDate: targetSession.scheduleDate,
        evaluations
      };

      this.isSavingEvaluation = true;
      this.cdr.detectChanges();

      this.http.post(`${environment.apiUrl}/evaluations/bulk`, bulkData)
        .pipe(
          takeUntil(this.destroy$),
          finalize(() => {
            this.isSavingEvaluation = false;
            this.cdr.detectChanges();
          })
        )
        .subscribe({
          next: (response: any) => {
            const msg = response.message ?? 'Evaluasi berhasil disimpan';
            this.toast.emit({ message: msg, type: 'success' });
            this.closeEvaluationForm();
            this.loadCoachReport();
            Swal.fire({
              icon: 'success',
              title: 'Berhasil!',
              text: msg,
              timer: 1500,
              showConfirmButton: false
            });
          },
          error: (err: HttpErrorResponse) => {
            const errMsg = err.error?.message || 'Gagal menyimpan evaluasi';
            this.toast.emit({ message: errMsg, type: 'error' });
            Swal.fire({
              icon: 'error',
              title: 'Gagal!',
              text: errMsg
            });
          }
        });
    });
  }

  setAllAttendance(status: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit'): void {
    if (!this.selectedSession?.students) return;
    this.selectedSession.students.forEach((student: StudentInSession) => {
      if (this.evaluationForm[student._id]) {
        this.evaluationForm[student._id].attendance = status;
      }
    });
    this.cdr.detectChanges();
  }

  getPreviousNotes(studentId: string): CoachNoteHistory[] {
    return this.previousCoachNotes[studentId] ?? [];
  }

  formatPreviousNotes(notes: CoachNoteHistory[]): string {
    if (!notes || notes.length === 0) return '';
    return notes.map((n: CoachNoteHistory) => {
      const date = new Date(n.addedAt).toLocaleDateString('id-ID', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
      return `[${n.coachName}] (${date}): ${n.notes}`;
    }).join('\n\n');
  }

  // ==================== INLINE STATUS CHANGE (KHUSUS ADMIN) ====================

  normalizeStatus(status: string | undefined): string {
    const lower = (status || 'scheduled').toLowerCase().trim();
    if (['completed', 'selesai'].includes(lower)) return 'completed';
    if (['cancelled', 'batal'].includes(lower)) return 'cancelled';
    if (lower === 'rescheduled') return 'rescheduled';
    if (lower === 'archived') return 'archived';
    return 'scheduled';
  }

  getStatusColor(status: string | undefined): string {
    const normalized = this.normalizeStatus(status);
    const found = this.inlineStatusOptions.find(o => o.value === normalized);
    if (found) return found.color;
    if (normalized === 'archived') return '#9e9e9e';
    return '#3b6fad';
  }

  getStatusLabel(status: string | undefined): string {
    const normalized = this.normalizeStatus(status);
    const found = this.inlineStatusOptions.find(o => o.value === normalized);
    if (found) return found.label;
    if (normalized === 'archived') return 'Arsip';
    return status || '-';
  }

  onInlineStatusChange(session: CoachSessionWithEval, event: Event): void {
    const selectEl = event.target as HTMLSelectElement;
    const newStatus = selectEl.value;
    const oldStatus = this.normalizeStatus(session.status);

    if (!this.isAdmin || !session.scheduleId || newStatus === oldStatus) {
      selectEl.value = oldStatus;
      return;
    }

    // Kembalikan visual select ke status lama sampai dikonfirmasi
    selectEl.value = oldStatus;

    const oldLabel = this.getStatusLabel(oldStatus);
    const newLabel = this.getStatusLabel(newStatus);
    const studentDisplay = this.getStudentShortNames(session.students);
    const bensinNote = newStatus === 'rescheduled'
      ? `<div style="margin-top:10px;padding:8px 10px;border-radius:6px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;font-size:12px;">
           ⛽ Sesi berstatus <strong>Dijadwalkan Ulang</strong> akan dihitung sebagai <strong>Bensin</strong> di laporan pelatih.
         </div>`
      : '';

    Swal.fire({
      title: 'Konfirmasi Ubah Status?',
      icon: 'question',
      html: `
        <div style="text-align:left;font-size:13px;line-height:1.6;">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;margin-bottom:12px;">
            <div><strong>Tanggal:</strong> ${this.formatDate(session.scheduleDate)} (${session.scheduleTime})</div>
            <div><strong>Lokasi:</strong> ${session.location || '-'}</div>
            <div><strong>Siswa:</strong> ${studentDisplay}</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;">
            <span style="padding:4px 10px;border-radius:14px;color:#fff;font-weight:600;font-size:12px;background:${this.getStatusColor(oldStatus)};">${oldLabel}</span>
            <span style="font-weight:700;color:#64748b;">→</span>
            <span style="padding:4px 10px;border-radius:14px;color:#fff;font-weight:600;font-size:12px;background:${this.getStatusColor(newStatus)};">${newLabel}</span>
          </div>
          ${bensinNote}
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Ya, Ubah Status',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#3b6fad',
      cancelButtonColor: '#94a3b8'
    }).then((result) => {
      if (!result?.isConfirmed) return;

      this.updatingStatusId = session.scheduleId;
      this.cdr.detectChanges();

      this.http.patch<any>(
        `${environment.apiUrl}/schedules/${session.scheduleId}/status`,
        { status: newStatus }
      )
        .pipe(
          takeUntil(this.destroy$),
          finalize(() => {
            this.updatingStatusId = null;
            this.cdr.detectChanges();
          })
        )
        .subscribe({
          next: () => {
            session.status = newStatus;
            this.recalculateCoachStats();
            this.toast.emit({
              message: `Status sesi berhasil diubah ke ${newLabel}`,
              type: 'success'
            });
            Swal.fire({
              icon: 'success',
              title: 'Berhasil!',
              text: `Status diubah ke ${newLabel}`,
              timer: 1500,
              showConfirmButton: false
            });
          },
          error: (err: HttpErrorResponse) => {
            console.error('❌ Error updating schedule status:', err);
            const errMsg = err.error?.message || 'Gagal mengubah status sesi';
            this.toast.emit({
              message: errMsg,
              type: 'error'
            });
            Swal.fire({
              icon: 'error',
              title: 'Gagal!',
              text: errMsg
            });
          }
        });
    });
  }

  private recalculateCoachStats(): void {
    if (!this.coachReport?.coachReports) return;
    this.coachReport.coachReports.forEach((coach: CoachReportDetail) => {
      const sessions = coach.sessions ?? [];
      coach.completedSessions = sessions.filter(s =>
        ['completed', 'selesai'].includes(s.status?.toLowerCase() ?? '')
      ).length;
      coach.cancelledSessions = sessions.filter(s =>
        ['cancelled', 'batal'].includes(s.status?.toLowerCase() ?? '')
      ).length;
      coach.rescheduledSessions = sessions.filter(s =>
        (s.status?.toLowerCase() ?? '') === 'rescheduled'
      ).length;
      coach.upcomingSessions = sessions.filter(s =>
        ['scheduled', 'pending', 'active'].includes(s.status?.toLowerCase() ?? '')
      ).length;
    });
  }

  // ==================== EXPORT ====================

  exportPDF(): void {
    this.exportFile('pdf', `laporan-coach-${Date.now()}.pdf`);
  }

  exportExcel(): void {
    this.exportFile('excel', `laporan-coach-${Date.now()}.xlsx`);
  }

  private exportFile(format: string, filename: string): void {
    if (this.isExporting || !this.coachReport) return;

    this.isExporting = true;
    this.toast.emit({ message: `Mengekspor ${format.toUpperCase()}...`, type: 'info' });

    const params: any = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate,
      format,
      reportType: 'coach',
      ...(this.isCoach && this.userCoachId ? { coachId: this.userCoachId } : {})
    };

    this.http.get(`${environment.apiUrl}/reports/export`, {
      params,
      responseType: 'blob'
    })
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isExporting = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (blob: Blob) => {
          this.downloadFile(blob, filename);
          this.toast.emit({
            message: `${format.toUpperCase()} berhasil diunduh`,
            type: 'success'
          });
        },
        error: () => this.toast.emit({
          message: `Gagal export ${format.toUpperCase()}`,
          type: 'error'
        })
      });
  }

  private downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
}
