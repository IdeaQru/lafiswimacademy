// frontend/src/app/pages/sidebar/students/students.ts - COMPLETE & FIXED

import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { StudentService } from '../../../services/student.service';
import { PaymentService } from '../../../services/payment.service';
import { ClassProgramService } from '../../../services/class-program.service';
import { ClassProgram } from '../../../models/class-program.model';
import { Student } from '../../../models/student.model';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged, finalize } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

type ProgramType = string;

interface PaymentRecord {
  _id?: string;
  paymentDate: string;
  amount: number;
  method?: string;
  paymentMethod?: string;
  notes?: string;
  status?: string;
  createdAt?: string;
}

interface TrainingSession {
  trainingDate: string;
  duration: number;
  notes: string;
}

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.html',
  styleUrls: ['./students.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Students implements OnInit, OnDestroy {
  // ==================== STUDENT DATA ====================
  students: Student[] = [];
  filteredStudents: Student[] = [];
  selectedStudent: Student | null = null;
  selectedPaymentStudent: Student | null = null;
  trainingCounts: Map<string, number> = new Map();
  
  // ✅ ALL STUDENTS (for stats calculation)
  allStudents: Student[] = [];

  // ==================== PAGINATION (FROM BACKEND) ====================
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;
  totalItems = 0;
  hasNextPage = false;
  hasPrevPage = false;

  // ==================== FILTERS ====================
  searchQuery = '';
  filterPaymentStatus = 'Semua';
  filterProgram = 'Semua';
  filterStatus = 'Aktif';
  // ✅ '' = semua, 'low' = sisa sesi hampir habis (datang dari card dashboard: ?sessionFilter=low)
  filterSession: '' | 'low' = '';
  readonly lowSessionThreshold = 2;
  sortBy = 'createdAt';
  sortOrder: 'asc' | 'desc' = 'desc';

  // ==================== PHOTO UPLOAD ====================
  selectedFile: File | null = null;
  photoPreview: string | null = null;
  private photoUrlCache = new Map<string, string>();

  // ==================== PROGRAM OPTIONS (DINAMIS DARI ClassProgramService) ====================
  programTypes: { value: string; label: string }[] = [
    { value: 'private', label: '🧑 Private Training - 1 Siswa' },
    { value: 'semiPrivate', label: '👥 Semi Private Training - 2-3 Siswa' },
    { value: 'group', label: '👨‍👩‍👧‍👦 Group Class - 4-5 Siswa' }
  ];

  programCategories: { [key: string]: string[] } = {
    private: ['Aquatike', 'Preschool', 'Beginner', 'Teen & Adult', 'Therapy'],
    semiPrivate: ['Aquatike', 'Preschool', 'Beginner', 'Teen & Adult'],
    group: ['Beginner', 'Teen & Adult']
  };

  trainingDays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu', 'Fleksibel'];

  // ==================== UI STATES ====================
  isLoading = false;
  showModal = false;
  showPaymentModal = false;
  showResetCounterModal = false;
  isEditMode = false;

  // ==================== FORM ====================
  studentForm: Student = this.initializeForm();

  // ==================== PAYMENT FORM ====================
  paymentForm = {
    paymentDate: '',
    amount: null as number | null,
    paymentMethod: 'Transfer' as 'Transfer' | 'Tunai' | 'E-Wallet',
    notes: ''
  };

  // ==================== RESET COUNTER FORM ====================
  resetCounterForm = {
    studentId: '',
    studentName: '',
    currentCount: 0,
    confirmReset: false
  };

  // ==================== NOTIFICATIONS ====================
  showNotification = false;
  notificationMessage = '';
  notificationType: 'success' | 'error' | 'info' | 'warning' = 'success';

  // ==================== PAYMENT STATUS ====================
  paymentStatuses = ['Semua', 'Lunas', 'Belum Bayar', 'Cicilan'];

  // ==================== UTILS ====================
  Math = Math;

  // ==================== SEARCH DEBOUNCE ====================
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(
    private studentService: StudentService,
    private paymentService: PaymentService,
    private classProgramService: ClassProgramService,
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // console.log('📚 [STUDENTS COMPONENT] Initialized');
    this.setupSearchDebounce();
    this.loadClassPrograms();

    // ✅ Filter awal dari query param (klik card dashboard)
    if (this.route.snapshot.queryParamMap.get('sessionFilter') === 'low') {
      this.filterSession = 'low';
      this.filterStatus = 'Aktif';
    }
    
    // ✅ Load all students untuk stats
    this.loadAllStudents();
    
    // ✅ Load paginated students
    this.loadStudents();

    this.studentService.refresh$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        // console.log('🔄 Refresh triggered');
        this.loadAllStudents();
        this.loadStudents();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.photoUrlCache.clear();
  }

  // ==================== SETUP SEARCH DEBOUNCE ====================
  private setupSearchDebounce(): void {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(query => {
        // console.log('🔍 Search query:', query);
        this.searchQuery = query;
        this.currentPage = 1;
        this.loadStudents();
      });
  }

  // ==================== LOAD ALL STUDENTS (FOR STATS) ====================
  private loadAllStudents(): void {
    // console.log('📊 Loading all students for stats...');

    this.studentService.getAllStudentsSimple()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (students) => {
          // console.log('✅ All students loaded:', students.length);
          this.allStudents = students;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error('❌ Error loading all students:', error);
          this.allStudents = [];
          this.cdr.markForCheck();
        }
      });
  }

  // ==================== LOAD STUDENTS WITH PAGINATION ====================
  loadStudents(): void {
    this.isLoading = true;
    this.clearPhotoUrlCache();



    this.studentService.getStudents(
      this.currentPage,
      this.itemsPerPage,
      this.filterStatus,
      this.searchQuery,
      this.sortBy,
      this.sortOrder,
      this.filterSession
    )
    .pipe(
      takeUntil(this.destroy$),
      finalize(() => {
        this.isLoading = false;
        this.cdr.markForCheck();
      })
    )
    .subscribe({
      next: (response) => {
        console.log('✅ Students response:', response);

        this.students = response.data || [];
        this.filteredStudents = this.students;

        if (response.pagination) {
          this.currentPage = response.pagination.currentPage;
          this.totalPages = response.pagination.totalPages;
          this.totalItems = response.pagination.totalItems;
          this.hasNextPage = response.pagination.hasNextPage;
          this.hasPrevPage = response.pagination.hasPrevPage;

          console.log('📄 Pagination:', {
            currentPage: this.currentPage,
            totalPages: this.totalPages,
            totalItems: this.totalItems
          });
        }

        this.loadTrainingCounts();
      },
      error: (error) => {
        console.error('❌ Error loading students:', error);
        this.students = [];
        this.filteredStudents = [];
        this.showToast('Gagal memuat data siswa: ' + error.message, 'error');
      }
    });
  }

  // ==================== LOAD TRAINING COUNTS ====================
  private loadTrainingCounts(): void {
    console.log('📊 Loading training counts...');
    this.trainingCounts.clear();

    this.students.forEach(student => {
      if (student._id) {
        this.loadTrainingCountForStudent(student._id);
      }
    });
  }

  private loadTrainingCountForStudent(studentId: string): void {
    this.http.get<any>(`${environment.apiUrl}/evaluations/progress/${studentId}`)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            const monthCount = response.data.totalCount || 0;
            this.trainingCounts.set(studentId, monthCount);
            this.cdr.markForCheck();
          }
        },
        error: (error) => {
          console.error(`❌ Error getting training count for ${studentId}:`, error);
          this.trainingCounts.set(studentId, 0);
          this.cdr.markForCheck();
        }
      });
  }

  /** Status sisa sesi untuk badge di kolom Kuota Sesi */
  getSessionState(student: Student): 'none' | 'ok' | 'low' | 'out' {
    const remaining = student.remainingSessions;
    if (remaining === null || remaining === undefined) return 'none';
    if (remaining <= 0) return 'out';
    return remaining <= this.lowSessionThreshold ? 'low' : 'ok';
  }

  getTrainingCount(studentId: string): number {
    return this.trainingCounts.get(studentId) || 0;
  }

  // ==================== SEARCH & FILTER ====================
  onSearch(query: string): void {
    this.searchSubject.next(query);
  }

  onFilterStatus(status: string): void {
    console.log('🔍 Filter status:', status);
    this.filterStatus = status;
    this.currentPage = 1;
    this.loadStudents();
  }

  onFilterChange(): void {
    console.log('🔍 Filter changed');
    this.currentPage = 1;
    this.loadStudents();
  }

  // ==================== PAGINATION ====================
  getPaginatedStudents(): Student[] {
    return this.filteredStudents;
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    
    let startPage = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(this.totalPages, startPage + maxVisible - 1);
    
    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    
    console.log('📄 Changing page to:', page);
    this.currentPage = page;
    this.loadStudents();
  }

  changeItemsPerPage(limit: number): void {
    console.log('📄 Changing items per page:', limit);
    this.itemsPerPage = limit;
    this.currentPage = 1;
    this.loadStudents();
  }

  // ==================== SORT ====================
  onSort(field: string): void {
    if (this.sortBy === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = field;
      this.sortOrder = 'asc';
    }
    console.log('🔄 Sorting:', { field, order: this.sortOrder });
    this.loadStudents();
  }

  // ==================== STATISTICS (FROM allStudents) ====================
  getTotalStudents(): number {
    return this.allStudents.length;
  }

  getActiveStudents(): number {
    return this.allStudents.filter(s => s.status === 'Aktif').length;
  }

  getInactiveStudents(): number {
    return this.allStudents.filter(s => s.status === 'Non-Aktif').length;
  }

  getOnLeaveStudents(): number {
    return this.allStudents.filter(s => s.status === 'Cuti').length;
  }

  countPaymentStatus(status: string): number {
    return this.allStudents.filter(s => s.paymentStatus === status).length;
  }

  getPaymentStatusBadgeClass(status: string | undefined): string {
    const classes: { [key: string]: string } = {
      'Lunas': 'badge-success',
      'Belum Bayar': 'badge-danger',
      'Cicilan': 'badge-warning'
    };
    return classes[status || ''] || 'badge-secondary';
  }

  // ==================== MODAL MANAGEMENT ====================
  openModal(student?: Student): void {
    this.isEditMode = !!student;

    if (student) {
      this.studentForm = { ...student ,
        shortName: student.shortName || ''
      };

      if (this.studentForm.dateOfBirth) {
        const dob = new Date(this.studentForm.dateOfBirth);
        const year = dob.getFullYear();
        const month = String(dob.getMonth() + 1).padStart(2, '0');
        const day = String(dob.getDate()).padStart(2, '0');
        this.studentForm.dateOfBirth = `${year}-${month}-${day}` as any;
      }
    } else {
      this.studentForm = this.initializeForm();
    }

    this.selectedFile = null;
    this.photoPreview = null;
    this.showModal = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.showModal = false;
    this.studentForm = this.initializeForm();
    this.selectedFile = null;
    this.photoPreview = null;
    this.cdr.markForCheck();
  }

  viewDetails(student: Student): void {
    this.selectedStudent = student;
    this.cdr.markForCheck();
  }

  closeDetails(): void {
    this.selectedStudent = null;
    this.cdr.markForCheck();
  }

  // ==================== PROGRAM MANAGEMENT ====================
  private loadClassPrograms(): void {
    this.classProgramService.loadPublicClasses()
      .pipe(takeUntil(this.destroy$))
      .subscribe((classes: ClassProgram[]) => {
        const active = (classes || []).filter(c => c.isActive);
        if (active.length === 0) return;

        this.programTypes = active.map(cls => ({
          value: cls.code,
          label: `${cls.icon || '🏊'} ${cls.name}${cls.categoryLabel ? ' - ' + cls.categoryLabel : ''}`
        }));

        const catMap: { [key: string]: string[] } = {};
        active.forEach(cls => {
          catMap[cls.code] = (cls.categories || [])
            .filter(cat => cat.isActive !== false)
            .map(cat => cat.name);
        });
        this.programCategories = catMap;
        this.cdr.markForCheck();
      });
  }

  /** Daftar tipe program untuk dropdown form (termasuk nilai lama siswa saat edit jika kelasnya sudah di-OFF) */
  getProgramTypesForForm(): { value: string; label: string }[] {
    const list = [...this.programTypes];
    const current = this.studentForm?.programType;
    if (current && !list.some(p => p.value === current)) {
      list.push({ value: current, label: `📂 ${current} (Nonaktif)` });
    }
    return list;
  }

  /** Daftar kategori untuk program terpilih (termasuk kategori lama siswa saat edit jika sudah di-OFF) */
  getCategoriesForForm(): string[] {
    const currentType = this.studentForm?.programType;
    const list = [...(this.programCategories[currentType] || [])];
    const currentCat = this.studentForm?.programCategory;
    if (currentCat && !list.includes(currentCat)) {
      list.push(currentCat);
    }
    return list;
  }

  onProgramTypeChange(): void {
    const programType = this.studentForm.programType as ProgramType;
    const categories = this.programCategories[programType];

    if (categories && categories.length > 0) {
      this.studentForm.programCategory = categories[0] as any;
    } else {
      this.studentForm.programCategory = '' as any;
    }

    this.cdr.markForCheck();
  }

  // ==================== CRUD OPERATIONS ====================
  saveStudent(): void {
    if (!this.validateForm()) {
      this.showToast('Mohon lengkapi semua field wajib!', 'warning');
      return;
    }

    this.isLoading = true;

    if (!this.isEditMode && this.selectedFile) {
      this.performCreate();
    } else if (this.isEditMode && this.selectedFile && this.studentForm._id) {
      this.uploadPhotoSync(this.studentForm._id, () => {
        this.performUpdateOnly();
      });
    } else {
      if (this.isEditMode) {
        this.performUpdateOnly();
      } else {
        this.performCreate();
      }
    }
  }

  private performCreate(): void {
    this.studentService.createStudent(this.studentForm)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (createdStudent) => {
          if (this.selectedFile && createdStudent._id) {
            this.uploadPhotoForNewStudent(createdStudent._id);
          } else {
            this.isLoading = false;
            this.showToast(`${this.studentForm.fullName} berhasil ditambahkan!`, 'success');
            this.loadAllStudents();
            this.loadStudents();
            setTimeout(() => this.closeModal(), 500);
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.showToast(`Gagal menambahkan: ${error.message}`, 'error');
        }
      });
  }

  private performUpdateOnly(): void {
    this.studentService.updateStudent(this.studentForm._id!, this.studentForm)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.isLoading = false;
          this.showToast(`${this.studentForm.fullName} berhasil diupdate!`, 'success');
          this.loadAllStudents();
          this.loadStudents();
          setTimeout(() => this.closeModal(), 500);
        },
        error: (error) => {
          this.isLoading = false;
          this.showToast(`Gagal mengupdate: ${error.message}`, 'error');
        }
      });
  }

  private uploadPhotoSync(studentId: string, callback: () => void): void {
    if (!this.selectedFile) {
      callback();
      return;
    }

    this.studentService.uploadPhoto(studentId, this.selectedFile)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.studentForm.photo = response.photo;
          this.selectedFile = null;
          this.photoPreview = null;
          callback();
        },
        error: () => {
          callback();
        }
      });
  }

  private uploadPhotoForNewStudent(studentId: string): void {
    if (!this.selectedFile) {
      this.isLoading = false;
      this.showToast(`${this.studentForm.fullName} berhasil ditambahkan!`, 'success');
      this.loadAllStudents();
      this.loadStudents();
      setTimeout(() => this.closeModal(), 500);
      return;
    }

    this.studentService.uploadPhoto(studentId, this.selectedFile)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.isLoading = false;
          this.selectedFile = null;
          this.photoPreview = null;
          this.showToast(`${this.studentForm.fullName} berhasil ditambahkan dengan foto!`, 'success');
          this.loadAllStudents();
          this.loadStudents();
          setTimeout(() => this.closeModal(), 500);
        },
        error: () => {
          this.isLoading = false;
          this.showToast(`${this.studentForm.fullName} ditambahkan, tapi foto gagal upload`, 'warning');
          this.loadAllStudents();
          this.loadStudents();
          setTimeout(() => this.closeModal(), 500);
        }
      });
  }

  deleteStudent(student: Student): void {
    if (!confirm(`Hapus siswa ${student.fullName}?`)) {
      return;
    }

    if (!student._id) return;

    this.studentService.deleteStudent(student._id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.loadAllStudents();
          this.loadStudents();
          this.showToast(`${student.fullName} berhasil dihapus!`, 'success');
        },
        error: (error) => {
          this.showToast(`Gagal menghapus: ${error.message}`, 'error');
        }
      });
  }

  // ==================== PAYMENT HISTORY ====================
  viewPaymentHistory(student: Student): void {
    console.log('💳 Opening payment history for:', student.fullName);

    this.isLoading = true;
    this.selectedPaymentStudent = { ...student };
    this.showPaymentModal = true;

    const today = new Date().toISOString().split('T')[0];
    this.paymentForm = {
      paymentDate: today,
      amount: null,
      paymentMethod: 'Transfer',
      notes: ''
    };

    this.paymentService.getPaymentsByStudentId(student._id!)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (payments) => {
          if (this.selectedPaymentStudent) {
            this.selectedPaymentStudent.paymentHistory = payments;
          }
        },
        error: () => {
          if (this.selectedPaymentStudent) {
            this.selectedPaymentStudent.paymentHistory = [];
          }
          this.showToast('Gagal memuat riwayat pembayaran', 'error');
        }
      });
  }

  closePaymentHistory(): void {
    this.showPaymentModal = false;
    this.selectedPaymentStudent = null;
    this.resetPaymentForm();
    this.cdr.markForCheck();
  }

  private resetPaymentForm(): void {
    this.paymentForm = {
      paymentDate: '',
      amount: null,
      paymentMethod: 'Transfer',
      notes: ''
    };
  }

  // ==================== PAYMENT OPERATIONS ====================
  addPayment(): void {
    if (!this.paymentForm.paymentDate) {
      this.showToast('Tanggal pembayaran harus diisi', 'warning');
      return;
    }

    if (!this.paymentForm.amount || this.paymentForm.amount <= 0) {
      this.showToast('Jumlah pembayaran harus lebih dari 0', 'warning');
      return;
    }

    if (!this.selectedPaymentStudent?._id) {
      this.showToast('Data siswa tidak valid', 'error');
      return;
    }

    this.isLoading = true;

    const paymentData = {
      studentId: this.selectedPaymentStudent._id,
      amount: this.paymentForm.amount,
      paymentDate: this.paymentForm.paymentDate,
      method: this.paymentForm.paymentMethod === 'E-Wallet' ? 'E-Wallet' :
        this.paymentForm.paymentMethod === 'Tunai' ? 'Cash' : 'Transfer',
      notes: this.paymentForm.notes || ''
    };

    this.paymentService.addPayment(paymentData)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: () => {
          this.showToast('Pembayaran berhasil dicatat', 'success');
          this.reloadPaymentHistory();

          const today = new Date().toISOString().split('T')[0];
          this.paymentForm = {
            paymentDate: today,
            amount: null,
            paymentMethod: 'Transfer',
            notes: ''
          };
        },
        error: (error) => {
          this.showToast(`Gagal mencatat pembayaran: ${error.message}`, 'error');
        }
      });
  }

  private reloadPaymentHistory(): void {
    if (!this.selectedPaymentStudent?._id) return;

    this.paymentService.getPaymentsByStudentId(this.selectedPaymentStudent._id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (payments) => {
          if (this.selectedPaymentStudent) {
            this.selectedPaymentStudent.paymentHistory = payments;
            this.cdr.markForCheck();
          }
        }
      });
  }

  deletePayment(paymentId: string | undefined): void {
    if (!paymentId) {
      this.showToast('ID pembayaran tidak valid', 'error');
      return;
    }

    if (!confirm('Apakah Anda yakin ingin menghapus pembayaran ini?')) {
      return;
    }

    this.isLoading = true;

    this.paymentService.deletePayment(paymentId)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: () => {
          this.showToast('Pembayaran berhasil dihapus', 'success');
          this.reloadPaymentHistory();
        },
        error: (error) => {
          this.showToast(`Gagal menghapus pembayaran: ${error.message}`, 'error');
        }
      });
  }

  getTotalPayment(paymentHistory: PaymentRecord[] | undefined): number {
    if (!paymentHistory || paymentHistory.length === 0) {
      return 0;
    }
    return paymentHistory.reduce((total, payment) => total + (payment.amount || 0), 0);
  }

  getPaymentMethodIcon(method: string): string {
    const icons: { [key: string]: string } = {
      'Transfer': '🏦',
      'Tunai': '💵',
      'Cash': '💵',
      'E-Wallet': '📱'
    };
    return icons[method] || '💳';
  }

  // ==================== RESET COUNTER ====================
  openResetCounterModal(student: Student): void {
    const currentCount = this.getTrainingCount(student._id!);

    this.resetCounterForm = {
      studentId: student._id || '',
      studentName: student.fullName,
      currentCount: currentCount,
      confirmReset: false
    };

    this.showResetCounterModal = true;
    this.cdr.markForCheck();
  }

  closeResetCounterModal(): void {
    this.showResetCounterModal = false;
    this.resetCounterForm = {
      studentId: '',
      studentName: '',
      currentCount: 0,
      confirmReset: false
    };
    this.cdr.markForCheck();
  }

  resetTrainingCount(): void {
    if (!this.resetCounterForm.confirmReset) {
      this.showToast('Mohon centang konfirmasi terlebih dahulu', 'warning');
      return;
    }

    if (!this.resetCounterForm.studentId) {
      this.showToast('Data siswa tidak valid', 'error');
      return;
    }

    if (!confirm(`Apakah Anda yakin ingin mereset jumlah latihan untuk ${this.resetCounterForm.studentName}?`)) {
      return;
    }

    this.isLoading = true;

    this.http.post(`${environment.apiUrl}/evaluations/reset/${this.resetCounterForm.studentId}`, {})
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (response: any) => {
          this.showToast(
            `✅ Jumlah latihan untuk ${this.resetCounterForm.studentName} berhasil direset! (${response.data.deletedCount} training dihapus)`,
            'success'
          );

          this.resetCounterForm.confirmReset = false;
          this.closeResetCounterModal();
          setTimeout(() => this.loadStudents(), 500);
        },
        error: (error: any) => {
          const errorMsg = error.error?.message || error.message || 'Unknown error';
          this.showToast(`❌ Gagal mereset: ${errorMsg}`, 'error');
        }
      });
  }

  // ==================== PHOTO MANAGEMENT ====================
  private clearPhotoUrlCache(): void {
    this.photoUrlCache.clear();
  }

  onPhotoSelected(event: any): void {
    const file: File = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      this.showToast('Format foto harus JPG, PNG, atau WebP', 'error');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.showToast('Ukuran foto maksimal 5MB', 'error');
      event.target.value = '';
      return;
    }

    this.compressImage(file, (compressedFile: File) => {
      this.selectedFile = compressedFile;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.photoPreview = e.target.result;
        this.cdr.markForCheck();
      };
      reader.readAsDataURL(compressedFile);
    });
  }

  clearPhotoPreview(): void {
    this.photoPreview = null;
    this.selectedFile = null;
    this.cdr.markForCheck();
  }

  private compressImage(file: File, callback: (compressedFile: File) => void): void {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onload = (event: any) => {
      const img = new Image();
      img.src = event.target.result;
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        const MAX_WIDTH = 1200, MAX_HEIGHT = 1200;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) return;
            
            const compressedFile = new File([blob], file.name, {
              type: file.type,
              lastModified: Date.now(),
            });
            callback(compressedFile);
          },
          file.type,
          0.7
        );
      };
    };
  }

  getPhotoUrl(photoPath: string | null | undefined): string {
    if (!photoPath || photoPath.trim() === '') {
      return 'assets/images/avatar.png';
    }

    if (this.photoUrlCache.has(photoPath)) {
      return this.photoUrlCache.get(photoPath)!;
    }

    let url: string;

    if (photoPath.startsWith('http') || photoPath.startsWith('https') || photoPath.startsWith('data:')) {
      url = photoPath;
    } else if (photoPath.startsWith('/uploads') || photoPath.startsWith('uploads')) {
      const baseUrl = environment.apiUrl.replace('/api', '');
      url = `${baseUrl}${photoPath.startsWith('/') ? '' : '/'}${photoPath}`;
    } else {
      url = 'assets/images/avatar.png';
    }

    this.photoUrlCache.set(photoPath, url);
    return url;
  }

  onImageError(event: any): void {
    event.target.src = 'assets/images/avatar.png';
    event.target.onerror = null;

    const src = event.target.dataset.originalSrc;
    if (src) {
      this.photoUrlCache.delete(src);
    }
  }

  deletePhoto(student: any): void {
    if (!confirm('Hapus foto siswa ini?')) return;
    if (!student._id) {
      this.showToast('ID siswa tidak valid', 'error');
      return;
    }

    this.isLoading = true;
    this.studentService.deletePhoto(student._id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.isLoading = false;
          if (this.studentForm._id === student._id) {
            this.studentForm.photo = undefined;
            this.photoPreview = null;
          }
          this.loadStudents();
          this.showToast('✅ Foto berhasil dihapus!', 'success');
        },
        error: (error) => {
          this.isLoading = false;
          this.showToast(`Gagal hapus foto: ${error.message}`, 'error');
        }
      });
  }

  // ==================== WHATSAPP REMINDER ====================
  sendWhatsAppReminder(student: Student): void {
    if (!student.phone) {
      this.showToast('Nomor telepon siswa tidak tersedia', 'error');
      return;
    }

    this.paymentService.getPaymentsByStudentId(student._id!)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (payments) => {
          const lastPayment = payments && payments.length > 0 ? payments[0] : null;
          const lastPaymentDate = lastPayment
            ? this.formatDate(lastPayment.paymentDate)
            : 'Belum ada pembayaran';

          const trainingCount = this.getTrainingCount(student._id!);
          const message = this.buildReminderMessage(student, lastPaymentDate, trainingCount);

          this.isLoading = true;

          const reminderData = {
            phone: student.phone,
            message: message,
            studentName: student.fullName,
            lastPaymentDate: lastPaymentDate,
            trainingCount: trainingCount
          };

          this.studentService.sendPaymentReminder(student._id!, reminderData)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
              next: () => {
                this.isLoading = false;
                this.showToast(`📱 Pengingat berhasil dikirim ke ${student.phone}`, 'success');
              },
              error: (error) => {
                this.isLoading = false;
                this.showToast(`Gagal mengirim pengingat: ${error.message}`, 'error');
              }
            });
        }
      });
  }

  private buildReminderMessage(student: Student, lastPaymentDate: string, trainingCount: number): string {
    const currentMonth = new Date().toLocaleString('id-ID', { month: 'long', year: 'numeric' });

    return `Halo ${student.fullName} 👋

Ini adalah pengingat dari Lafi Swimming Academy:

📅 *Informasi Pembayaran*
├ Pembayaran terakhir: ${lastPaymentDate}
├ Status: ${student.paymentStatus}
└ Mohon segera lakukan pembayaran jika belum

🏊 *Informasi Latihan (${currentMonth})*
├ Total latihan: ${trainingCount} kali
└ Terus semangat belajar! 💪

💰 *Biaya Program*
├ Tipe: ${this.classProgramService.findByCode(student.programType)?.name || student.programType}
└ Kategori: ${student.programCategory}

Mohon segera lakukan pembayaran untuk melanjutkan program latihan.

Hubungi kami jika ada pertanyaan.

Terima kasih! 🙏`.trim();
  }

  copyReminderMessage(student: Student): void {
    this.paymentService.getPaymentsByStudentId(student._id!)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (payments) => {
          const lastPayment = payments && payments.length > 0 ? payments[0] : null;
          const lastPaymentDate = lastPayment
            ? this.formatDate(lastPayment.paymentDate)
            : 'Belum ada pembayaran';

          const trainingCount = this.getTrainingCount(student._id!);
          const message = this.buildReminderMessage(student, lastPaymentDate, trainingCount);

          navigator.clipboard.writeText(message).then(() => {
            this.showToast('Pesan berhasil dicopy ke clipboard', 'success');
          }).catch(() => {
            this.showToast('Gagal copy pesan', 'error');
          });
        }
      });
  }

  // ==================== FORM UTILITIES ====================
  private initializeForm(): Student {
    const now = new Date();
    return {
      studentId: this.generateStudentId(),
      fullName: '',
      shortName: '', // ✅ Tambahkan ini
      dateOfBirth: new Date(),
      gender: 'Laki-laki',
      parentName: '',
      phone: '',
      email: '',
      address: '',
      programType: 'private',
      programCategory: 'Beginner',
      poolLocation: '',
      sessions: 4,
      trainingDay: 'Senin',
      healthCondition: '',
      allergies: '',
      knownFrom: 'Lainnya',
      paymentStatus: 'Belum Bayar',
      registrationDate: now.toISOString(),
      trainingHistory: [],
      paymentHistory: []
    };
  }

  private generateStudentId(): string {
    const prefix = 'LS';
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}${year}${month}${random}`;
  }

  private validateForm(): boolean {
    return !!(
      this.studentForm.fullName &&
      this.studentForm.parentName &&
      this.studentForm.phone &&
      this.studentForm.address &&
      this.studentForm.programType &&
      this.studentForm.programCategory &&
      this.studentForm.trainingDay &&
      this.studentForm.poolLocation
    );
  }

  calculateAge(dateOfBirth: Date | string): number {
    if (!dateOfBirth) return 0;

    const today = new Date();
    const birthDate = typeof dateOfBirth === 'string' ? new Date(dateOfBirth) : dateOfBirth;

    if (isNaN(birthDate.getTime())) return 0;

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return '-';

    const d = new Date(date);

    if (isNaN(d.getTime())) return '-';

    return d.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  // ==================== NOTIFICATIONS ====================
  showToast(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success'): void {
    this.notificationMessage = message;
    this.notificationType = type;
    this.showNotification = true;
    this.cdr.markForCheck();

    setTimeout(() => {
      this.showNotification = false;
      this.cdr.markForCheck();
    }, 4000);
  }

  // ==================== TRACKBY OPTIMIZATION ====================
  trackByStudentId(index: number, student: Student): string {
    return student._id || student.studentId || index.toString();
  }

  trackByPaymentId(index: number, payment: PaymentRecord): string {
    return payment._id || index.toString();
  }

  trackByTrainingSessionId(index: number, session: TrainingSession): string {
    return session.trainingDate || index.toString();
  }
}
