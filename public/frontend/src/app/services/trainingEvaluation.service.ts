// frontend/src/app/services/trainingEvaluation.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { TrainingEvaluation } from '../models/evaluation.model';

// ==================== INTERFACES ====================

// frontend/src/app/services/trainingEvaluation.service.ts

// ==================== DTOs ====================

export interface CreateTrainingEvaluationDTO {
  scheduleId?: string;  // ✅ Optional saat create
  studentId: string;
  coachId?: string;
  trainingDate: Date | string;
  attendance: 'Hadir' | 'Tidak Hadir' | 'Izin' | 'Sakit';
  notes?: string;
}

// ==================== SERVICE ====================

/**
 * ✅ Create training evaluation dengan DTO yang fleksibel
 */



export interface AttendanceLabel {
  label: string;
  icon: string;
  color: string;
}

export interface TrainingProgress {
  monthCount: number;
  totalCount: number;
  carryOver: number;
  message: string;
}

export interface SessionCounter {
  _id?: string;
  studentId: string;
  currentMonth: number;
  totalCount: number;
  carryOver: number;
  lastResetDate?: string | null;
  lastResetMonth?: number | null;
  lastResetYear?: number | null;
  autoResetEnabled: boolean;
  minimumSessionsToReset: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CounterStatus {
  currentMonth: number;
  totalCount: number;
  carryOver: number;
  canReset: boolean;
  resetReason: string;
  lastReset?: string | null;
  autoResetEnabled: boolean;
  minimumSessionsToReset: number;
}

export interface ResetResult {
  success: boolean;
  message: string;
  oldMonth?: number;
  newMonth?: number;
  resetDate?: string;
}

export interface AttendanceSummary {
  _id: string;
  count: number;
}

export interface AttendanceStatistic {
  _id: string;
  totalSessions: number;
  presentSessions: number;
  attendancePercentage: number;
  studentInfo: Array<any>;
}

// ==================== SERVICE ====================

@Injectable({
  providedIn: 'root'
})
export class TrainingEvaluationService {
  private apiUrl = `${environment.apiUrl}/training-evaluations`;
  
  private evaluationsSubject = new BehaviorSubject<TrainingEvaluation[]>([]);
  public evaluations$ = this.evaluationsSubject.asObservable();

  private counterSubject = new BehaviorSubject<SessionCounter | null>(null);
  public counter$ = this.counterSubject.asObservable();

  private progressSubject = new BehaviorSubject<TrainingProgress | null>(null);
  public progress$ = this.progressSubject.asObservable();

  constructor(private http: HttpClient) {}

  // ==================== EVALUATION CRUD ====================

  /**
   * ✅ Create training evaluation
   */
createEvaluation(evaluation: CreateTrainingEvaluationDTO | TrainingEvaluation): Observable<TrainingEvaluation> {
  console.log('📝 Creating evaluation:', evaluation);
  
  return this.http.post<TrainingEvaluation>(`${this.apiUrl}`, evaluation)
    .pipe(
      tap(created => {
        console.log('✅ Evaluation created:', created);
        this.loadEvaluations();
      })
    );
}

  /**
   * ✅ Get all evaluations dengan filter
   */
  getEvaluations(filters?: {
    studentId?: string;
    coachId?: string;
    year?: number;
    month?: number;
    attendance?: string;
  }): Observable<TrainingEvaluation[]> {
    let params = new HttpParams();

    if (filters) {
      if (filters.studentId) params = params.set('studentId', filters.studentId);
      if (filters.coachId) params = params.set('coachId', filters.coachId);
      if (filters.year) params = params.set('year', filters.year.toString());
      if (filters.month) params = params.set('month', filters.month.toString());
      if (filters.attendance) params = params.set('attendance', filters.attendance);
    }

    return this.http.get<TrainingEvaluation[]>(`${this.apiUrl}`, { params })
      .pipe(
        tap(evaluations => {
          console.log('✅ Evaluations loaded:', evaluations.length);
          this.evaluationsSubject.next(evaluations);
        })
      );
  }

  /**
   * ✅ Get evaluation by ID
   */
  getEvaluationById(id: string): Observable<TrainingEvaluation> {
    return this.http.get<TrainingEvaluation>(`${this.apiUrl}/${id}`)
      .pipe(
        tap(evaluation => {
          console.log('✅ Evaluation fetched:', evaluation);
        })
      );
  }

  /**
   * ✅ Get evaluations by student
   */
  getEvaluationsByStudent(studentId: string, filters?: {
    year?: number;
    month?: number;
    attendance?: string;
  }): Observable<TrainingEvaluation[]> {
    let params = new HttpParams();

    if (filters) {
      if (filters.year) params = params.set('year', filters.year.toString());
      if (filters.month) params = params.set('month', filters.month.toString());
      if (filters.attendance) params = params.set('attendance', filters.attendance);
    }

    return this.http.get<TrainingEvaluation[]>(`${this.apiUrl}/student/${studentId}/evaluations`, { params })
      .pipe(
        tap(evaluations => {
          console.log(`✅ Evaluations for student ${studentId}:`, evaluations.length);
        })
      );
  }

  /**
   * ✅ Update attendance
   */
  updateAttendance(evaluationId: string, attendance: string): Observable<any> {
    console.log(`✏️ Updating attendance for ${evaluationId} to ${attendance}`);

    return this.http.patch<any>(`${this.apiUrl}/${evaluationId}/attendance`, { attendance })
      .pipe(
        tap(response => {
          console.log('✅ Attendance updated:', response);
          this.loadEvaluations();
        })
      );
  }

  /**
   * ✅ Update notes
   */
  updateNotes(evaluationId: string, notes: string): Observable<TrainingEvaluation> {
    return this.http.patch<TrainingEvaluation>(`${this.apiUrl}/${evaluationId}/notes`, { notes })
      .pipe(
        tap(response => {
          console.log('✅ Notes updated:', response);
          this.loadEvaluations();
        })
      );
  }

  /**
   * ✅ Delete evaluation
   */
  deleteEvaluation(evaluationId: string): Observable<any> {
    console.log('🗑️ Deleting evaluation:', evaluationId);

    return this.http.delete<any>(`${this.apiUrl}/${evaluationId}`)
      .pipe(
        tap(() => {
          console.log('✅ Evaluation deleted');
          this.loadEvaluations();
        })
      );
  }

  /**
   * ✅ Load evaluations ke BehaviorSubject
   */
  private loadEvaluations(): void {
    this.getEvaluations().subscribe();
  }

  // ==================== PROGRESS & TRACKING ====================

  /**
   * ✅ Get student progress (monthCount, totalCount, carryOver)
   */
  getStudentProgress(studentId: string): Observable<TrainingProgress> {
    console.log('📊 Fetching progress for student:', studentId);

    return this.http.get<TrainingProgress>(`${this.apiUrl}/student/${studentId}/progress`)
      .pipe(
        tap(progress => {
          console.log('✅ Progress fetched:', progress);
          this.progressSubject.next(progress);
        })
      );
  }

  /**
   * ✅ Get attendance summary untuk bulan tertentu
   */
  getAttendanceSummary(studentId: string, year: number, month: number): Observable<AttendanceSummary[]> {
    console.log(`📋 Getting attendance summary for ${studentId} (${year}-${month})`);

    return this.http.get<AttendanceSummary[]>(`${this.apiUrl}/attendance/summary/${studentId}/${year}/${month}`)
      .pipe(
        tap(summary => {
          console.log('✅ Summary fetched:', summary);
        })
      );
  }

  /**
   * ✅ Get attendance statistics
   */
  getAttendanceStats(minPercentage: number = 80): Observable<AttendanceStatistic[]> {
    const params = new HttpParams().set('minPercentage', minPercentage.toString());

    return this.http.get<AttendanceStatistic[]>(`${this.apiUrl}/attendance/stats`, { params })
      .pipe(
        tap(stats => {
          console.log(`✅ Attendance stats fetched (min ${minPercentage}%):`, stats.length);
        })
      );
  }

  // ==================== SESSION COUNTER MANAGEMENT ====================

  /**
   * ✅ Get session counter untuk student
   */
  getSessionCounter(studentId: string): Observable<CounterStatus> {
    console.log('🔢 Getting counter for student:', studentId);

    return this.http.get<CounterStatus>(`${this.apiUrl}/counter/${studentId}`)
      .pipe(
        tap(counter => {
          console.log('✅ Counter fetched:', counter);
          this.counterSubject.next(counter as any);
        })
      );
  }

  /**
   * ✅ Update counter policy (autoReset, minimumSessions)
   */
  updateCounterPolicy(studentId: string, policy: {
    autoResetEnabled?: boolean;
    minimumSessionsToReset?: number;
  }): Observable<any> {
    console.log(`⚙️ Updating counter policy for ${studentId}:`, policy);

    return this.http.patch<any>(`${this.apiUrl}/counter/${studentId}/policy`, policy)
      .pipe(
        tap(response => {
          console.log('✅ Counter policy updated:', response);
          this.getSessionCounter(studentId).subscribe();
        })
      );
  }

  /**
   * ✅ Decrement counter (untuk pembayaran/package usage)
   * @param studentId - Student ID
   * @param amount - Jumlah sesi yang dikurangi (default: 1)
   */
  decrementCounter(studentId: string, amount: number = 1): Observable<any> {
    console.log(`⬇️ Decrementing counter for ${studentId} by ${amount}`);

    return this.http.post<any>(`${this.apiUrl}/counter/${studentId}/decrement`, { amount })
      .pipe(
        tap(response => {
          console.log('✅ Counter decremented:', response);
          this.getSessionCounter(studentId).subscribe();
        })
      );
  }

  /**
   * ✅ Reset counter dengan policy check
   * @param studentId - Student ID
   * @param forceReset - Bypass policy check (admin only)
   */
  resetCounter(studentId: string, forceReset: boolean = false): Observable<ResetResult> {
    console.log(`🔄 Resetting counter for ${studentId} (force: ${forceReset})`);

    return this.http.post<ResetResult>(`${this.apiUrl}/counter/${studentId}/reset`, { forceReset })
      .pipe(
        tap(response => {
          console.log('✅ Counter reset result:', response);
          if (response.success) {
            this.getSessionCounter(studentId).subscribe();
          }
        })
      );
  }

  /**
   * ✅ Sync counter dari TrainingEvaluation
   */
  syncCounter(studentId: string): Observable<any> {
    console.log(`🔁 Syncing counter for ${studentId}`);

    return this.http.post<any>(`${this.apiUrl}/counter/${studentId}/sync`, {})
      .pipe(
        tap(response => {
          console.log('✅ Counter synced:', response);
          this.getSessionCounter(studentId).subscribe();
        })
      );
  }

  // ==================== HELPER METHODS ====================

  /**
   * ✅ Get attendance label dengan icon
   */
  getAttendanceLabel(attendance: string): AttendanceLabel {
    const labels: { [key: string]: AttendanceLabel } = {
      'Hadir': {
        label: 'Hadir',
        icon: '✅',
        color: 'success'
      },
      'Tidak Hadir': {
        label: 'Tidak Hadir',
        icon: '❌',
        color: 'danger'
      },
      'Izin': {
        label: 'Izin',
        icon: '📝',
        color: 'info'
      },
      'Sakit': {
        label: 'Sakit',
        icon: '🏥',
        color: 'warning'
      }
    };

    return labels[attendance] || {
      label: attendance,
      icon: '❓',
      color: 'secondary'
    };
  }

  /**
   * ✅ Check if attendance counts (Hadir = counts)
   */
  isAttendanceCounting(attendance: string): boolean {
    return attendance === 'Hadir';
  }

  /**
   * ✅ Format counter status untuk display
   */
  formatCounterStatus(counter: CounterStatus): string {
    return `
      🔢 *Session Counter*
      ├ Bulan Ini: ${counter.currentMonth} sesi
      ├ Total: ${counter.totalCount} sesi
      ├ Carry Over: ${counter.carryOver} sesi
      ├ Bisa Reset: ${counter.canReset ? '✅ Ya' : '❌ Tidak'}
      ├ Auto Reset: ${counter.autoResetEnabled ? 'Aktif' : 'Matikan'}
      └ Min Sessions: ${counter.minimumSessionsToReset}
    `.trim();
  }

  /**
   * ✅ Get reset reason explanation
   */
  getResetExplanation(counter: CounterStatus): string {
    if (counter.canReset) {
      return 'Counter sudah siap untuk di-reset ke bulan berikutnya';
    }

    const remaining = counter.currentMonth - counter.minimumSessionsToReset;
    if (remaining > 0) {
      return `Mohon habiskan terlebih dahulu ${remaining} sesi sebelum reset`;
    }

    return 'Counter tidak bisa di-reset pada saat ini';
  }

  /**
   * ✅ Calculate days until next reset
   */
  calculateDaysUntilReset(lastResetDate: string | null | undefined): number {
    if (!lastResetDate) {
      return 0;
    }

    const lastReset = new Date(lastResetDate);
    const nextReset = new Date(lastReset);
    nextReset.setMonth(nextReset.getMonth() + 1);

    const today = new Date();
    const diffTime = nextReset.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return Math.max(0, diffDays);
  }

  /**
   * ✅ Batch update attendance untuk multiple evaluations
   */
  batchUpdateAttendance(updates: Array<{ evaluationId: string; attendance: string }>): Observable<any> {
    console.log('📦 Batch updating attendance for', updates.length, 'evaluations');

    const requests = updates.map(update =>
      this.updateAttendance(update.evaluationId, update.attendance)
    );

    return new Observable(observer => {
      let completed = 0;
      const results: any[] = [];

      requests.forEach((req, index) => {
        req.subscribe({
          next: (result) => {
            results[index] = result;
            completed++;
            
            if (completed === requests.length) {
              console.log('✅ Batch update completed');
              observer.next(results);
              observer.complete();
            }
          },
          error: (error) => {
            console.error('❌ Batch update error:', error);
            observer.error(error);
          }
        });
      });
    });
  }

  /**
   * ✅ Export evaluations ke CSV
   */
  exportEvaluationsToCSV(studentId: string, year: number, month: number): void {
    this.getEvaluationsByStudent(studentId, { year, month }).subscribe(evaluations => {
      const csv = this.convertToCsv(evaluations);
      this.downloadCsv(csv, `evaluations-${studentId}-${year}-${month}.csv`);
    });
  }

  private convertToCsv(data: TrainingEvaluation[]): string {
    if (data.length === 0) return '';

    const headers = ['Tanggal', 'Kehadiran', 'Catatan'];
    const rows = data.map(e => [
      new Date(e.trainingDate).toLocaleDateString('id-ID'),
      e.attendance,
      e.notes || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    return csvContent;
  }

  private downloadCsv(csv: string, filename: string): void {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }

  /**
   * ✅ Check counter status dan trigger auto-reset jika diperlukan
   */
  checkAndAutoReset(studentId: string): Observable<any> {
    return new Observable(observer => {
      this.getSessionCounter(studentId).subscribe(counter => {
        if (counter.autoResetEnabled && counter.canReset && counter.currentMonth > 0) {
          console.log('⚡ Auto-reset triggered for student:', studentId);
          
          this.resetCounter(studentId, false).subscribe({
            next: (result) => {
              console.log('✅ Auto-reset successful:', result);
              observer.next(result);
              observer.complete();
            },
            error: (error) => {
              console.error('❌ Auto-reset failed:', error);
              observer.next(counter);
              observer.complete();
            }
          });
        } else {
          observer.next(counter);
          observer.complete();
        }
      });
    });
  }
}
