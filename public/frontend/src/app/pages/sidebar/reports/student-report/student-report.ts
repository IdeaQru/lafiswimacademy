// src/app/components/reports/student-report/student-report.component.ts

import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Subject } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';
import { environment } from '../../../../../environments/environment';
import Swal from 'sweetalert2'; // ✅ ADD THIS

interface DateRange {
  startDate: string;
  endDate: string;
}

interface StudentWithStats {
  _id: string;
  studentId: string;
  fullName: string;
  shortName?: string;
  phone?: string; // ✅ ADD THIS
  status: string;
  totalSessions: number;
  hadir: number;
  tidakHadir: number;
  izin: number;
  sakit: number;
  attendanceRate: number;
}

interface StudentIndividualReport {
  student: {
    studentId: string;
    fullName: string;
    phone?: string; // ✅ ADD THIS
    swimmingAbility: string;
    status: string;
    age?: number;
    gender: string;
    registrationDate: Date | string;
  };
  stats: {
    totalSessions: number;
    hadir: number;
    tidakHadir: number;
    izin: number;
    sakit: number;
    attendanceRate: number;
  };
  history: {
    date: Date | string;
    time: string;
    location: string;
    program: string;
    coaches?: string;
    coachName?: string;
    coachSpecialization?: string;
    attendance: string;
    notes: string;
    createdAt: Date | string;
  }[];
  period: {
    startDate: string;
    endDate: string;
  };
}

@Component({
  selector: 'app-student-report',
  imports: [CommonModule, FormsModule],
  templateUrl: './student-report.html',
  styleUrl: './student-report.scss'
})
export class StudentReport implements OnInit, OnChanges {
  @Input() dateRange!: DateRange;
  @Input() currentUserRole: string = ''; // ✅ ADD THIS - Get from parent
  @Output() toast = new EventEmitter<{ message: string; type: 'success' | 'error' | 'info' | 'warning' }>();

  // Loading states
  isLoading = false;
  isLoadingDetail = false;
  isExporting = false;
  isSendingWhatsApp = false; // ✅ ADD THIS

  // Student list with stats
  students: StudentWithStats[] = [];
  filteredStudents: StudentWithStats[] = [];
  
  // Search
  searchQuery: string = '';

  // Selected student detail
  selectedStudent: StudentWithStats | null = null;
  studentDetail: StudentIndividualReport | null = null;
  showDetailModal = false;

  // Performance
  loadDuration: string = '';

  private destroy$ = new Subject<void>();

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('👥 Student Report Component initialized');
    console.log('   Current user role:', this.currentUserRole);
    this.loadStudentList();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dateRange'] && !changes['dateRange'].firstChange) {
      this.loadStudentList();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ==================== ROLE CHECK ====================
  


/**
 * ✅ Check if current user is admin (case-insensitive)
 */
isAdmin(): boolean {
  const role = (this.currentUserRole || '').toLowerCase();
  console.log('🔍 isAdmin check:', { currentUserRole: this.currentUserRole, role, isAdmin: role === 'admin' });
  return role === 'admin';
}


  // ==================== LOAD STUDENT LIST ====================

  loadStudentList(): void {
    const startTime = performance.now();
    this.isLoading = true;
    
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };

    // Get all active students with their stats
    this.http.get<any>(
      `${environment.apiUrl}/reports/students/list`,
      { params }
    )
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          const duration = performance.now() - startTime;
          this.loadDuration = `${Math.round(duration)}ms`;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          console.log('Student list:', response);
          this.students = response.data || [];
          this.filteredStudents = [...this.students];
        },
        error: (error: HttpErrorResponse) => {
          console.error('Error loading student list:', error);
          this.toast.emit({ message: 'Gagal memuat daftar siswa', type: 'error' });
        }
      });
  }

  // ==================== SEARCH ====================

  onSearchInput(): void {
    const query = this.searchQuery.toLowerCase().trim();
    
    if (!query) {
      this.filteredStudents = [...this.students];
      return;
    }

    this.filteredStudents = this.students.filter(student =>
      student.fullName.toLowerCase().includes(query) ||
      student.studentId.toLowerCase().includes(query) 
    );
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.filteredStudents = [...this.students];
  }

  // ==================== STUDENT DETAIL ====================

  viewDetail(student: StudentWithStats): void {
    this.selectedStudent = student;
    this.loadStudentDetail(student._id);
    this.showDetailModal = true;
  }

  loadStudentDetail(studentId: string): void {
    this.isLoadingDetail = true;
    
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };

    this.http.get<any>(
      `${environment.apiUrl}/reports/student/${studentId}`,
      { params }
    )
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoadingDetail = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          console.log('Student detail:', response);
          this.studentDetail = response.data;
        },
        error: (error: HttpErrorResponse) => {
          console.error('Error loading student detail:', error);
          this.toast.emit({ message: 'Gagal memuat detail siswa', type: 'error' });
        }
      });
  }

  closeDetail(): void {
    this.showDetailModal = false;
    this.selectedStudent = null;
    this.studentDetail = null;
  }

  // ==================== EXPORT PDF ====================

  exportPDF(studentId: string): void {
    this.exportStudentFile(studentId, 'pdf');
  }

  exportExcel(studentId: string): void {
    this.exportStudentFile(studentId, 'excel');
  }

  private exportStudentFile(studentId: string, format: 'pdf' | 'excel'): void {
    if (this.isExporting) return;

    this.isExporting = true;
    const label = format.toUpperCase();
    this.toast.emit({ message: `Mengekspor laporan ke ${label}...`, type: 'info' });

    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate,
      format,
      reportType: 'student-individual',
      studentId: studentId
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
        next: (blob) => {
          const student = this.students.find(s => s._id === studentId);
          const ext = format === 'excel' ? 'xlsx' : 'pdf';
          this.downloadFile(blob, `laporan-siswa-${student?.studentId || 'student'}-${Date.now()}.${ext}`);
          this.toast.emit({ message: `Laporan ${label} berhasil diunduh!`, type: 'success' });
        },
        error: () => {
          this.toast.emit({ message: `Gagal mengekspor ${label}`, type: 'error' });
        }
      });
  }

  // ==================== ✅ SEND PDF TO WHATSAPP ====================

  /**
   * ✅ Send PDF report to student's WhatsApp
   * Only accessible by admin
   */
  async sendPDFToWhatsApp(student: StudentWithStats): Promise<void> {
    // Double-check admin role
    if (!this.isAdmin()) {
      Swal.fire({
        icon: 'error',
        title: 'Akses Ditolak',
        text: 'Hanya admin yang dapat mengirim laporan ke WhatsApp.',
        confirmButtonColor: '#3b6fad'
      });
      return;
    }

    // Validation: Check phone number
    if (!student.phone) {
      Swal.fire({
        icon: 'error',
        title: 'Nomor HP Tidak Tersedia',
        html: `
          <p>Siswa <strong>${student.fullName}</strong> belum memiliki nomor HP.</p>
          <p>Silakan update data siswa terlebih dahulu.</p>
        `,
        confirmButtonColor: '#3b6fad'
      });
      return;
    }

    // Confirmation dialog
    const result = await Swal.fire({
      title: 'Kirim Laporan ke WhatsApp?',
      html: `
        <div style="text-align: left; padding: 10px;">
          <p style="margin-bottom: 10px;">Laporan akan dikirim ke:</p>
          <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
            <strong style="font-size: 16px;">${student.fullName}</strong><br>
            <small style="color: #666;">ID: ${student.studentId}</small><br>
            <span style="color: #25D366; font-weight: 600;">📱 ${student.phone}</span>
          </div>
          <div style="background: #f9fafb; padding: 10px; border-radius: 8px; font-size: 13px;">
            <strong>Periode:</strong><br>
            ${this.formatDateFull(this.dateRange.startDate)} - ${this.formatDateFull(this.dateRange.endDate)}
          </div>
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: '📱 Kirim Sekarang',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#25D366', // WhatsApp green
      cancelButtonColor: '#d33',
      width: '500px'
    });

    if (!result.isConfirmed) return;

    // Send request
    this.isSendingWhatsApp = true;
    this.toast.emit({ 
      message: `Mengirim laporan ke ${student.fullName}...`, 
      type: 'info' 
    });

    const body = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };

    this.http.post<any>(
      `${environment.apiUrl}/reports/student/${student._id}/send-whatsapp`,
      body
    )
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isSendingWhatsApp = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          console.log('✅ PDF sent to WhatsApp:', response);

          Swal.fire({
            icon: 'success',
            title: 'Berhasil Dikirim!',
            html: `
              <div style="text-align: left; padding: 10px;">
                <p style="margin-bottom: 10px;">Laporan berhasil dikirim ke:</p>
                <div style="background: #f0fdf4; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                  <strong style="font-size: 16px;">${student.fullName}</strong><br>
                  <span style="color: #25D366; font-weight: 600;">📱 ${student.phone}</span>
                </div>
                <div style="background: #f0f9ff; padding: 10px; border-radius: 8px; font-size: 13px;">
                  <strong>📊 Statistik:</strong><br>
                  ✅ Total Sesi: ${response.data?.stats?.total || 0}<br>
                  ✅ Hadir: ${response.data?.stats?.hadir || 0}<br>
                  📈 Tingkat Kehadiran: ${student.attendanceRate}%
                </div>
              </div>
            `,
            timer: 5000,
            showConfirmButton: true,
            confirmButtonText: 'OK',
            confirmButtonColor: '#25D366'
          });

          this.toast.emit({ 
            message: `Laporan berhasil dikirim ke ${student.fullName}!`, 
            type: 'success' 
          });
        },
        error: (error: HttpErrorResponse) => {
          console.error('❌ Error sending PDF:', error);
          
          const errorMsg = error?.error?.message || error?.message || 'Gagal mengirim laporan ke WhatsApp';
          
          Swal.fire({
            icon: 'error',
            title: 'Gagal Mengirim',
            html: `
              <p>${errorMsg}</p>
              ${error?.error?.error ? `<small style="color: #666;">${error.error.error}</small>` : ''}
            `,
            confirmButtonColor: '#3b6fad'
          });

          this.toast.emit({ 
            message: errorMsg, 
            type: 'error' 
          });
        }
      });
  }

  // ==================== UTILITIES ====================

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

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  /**
   * ✅ Format date (full version for display)
   */
  formatDateFull(date: string): string {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  formatNumber(num: number): string {
    return num.toString();
  }

  getAttendanceBadgeClass(attendance: string): string {
    switch (attendance) {
      case 'Hadir': return 'badge-success';
      case 'Tidak Hadir': return 'badge-danger';
      case 'Izin': return 'badge-warning';
      case 'Sakit': return 'badge-info';
      default: return '';
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Aktif': return 'badge-success';
      case 'Non-Aktif': return 'badge-danger';
      case 'Cuti': return 'badge-warning';
      default: return '';
    }
  }
}
