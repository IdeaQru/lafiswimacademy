// frontend/src/app/pages/sidebar/coaches/coaches.ts - COMPLETE & FIXED

import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoachService } from '../../../services/coach.service';
import { Coach } from '../../../models/coach.model';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged, finalize } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-coaches',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './coaches.html',
  styleUrls: ['./coaches.scss']
})
export class Coaches implements OnInit, OnDestroy {
  // ==================== DATA ====================
  coaches: Coach[] = [];
  selectedCoach: Coach | null = null;
  
  // ✅ ALL COACHES (for stats calculation - no filter)
  allCoaches: Coach[] = [];

  // ==================== PAGINATION (FROM BACKEND) ====================
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;
  totalItems = 0;
  hasNextPage = false;
  hasPrevPage = false;

  // ==================== FILTERS ====================
  searchQuery = '';
  filterStatus = 'Aktif';
  sortBy = 'createdAt';
  sortOrder: 'asc' | 'desc' = 'desc';

  // ==================== UI STATES ====================
  isLoading = false;
  isInitialLoad = true;
  showModal = false;
  isEditMode = false;

  // ==================== PHOTO UPLOAD ====================
  selectedFile: File | null = null;
  photoPreview: string | null = null;
  private photoUrlCache = new Map<string, string>();

  // ==================== NOTIFICATIONS ====================
  showGlobalNotification = false;
  globalNotificationMessage = '';
  globalNotificationType: 'success' | 'error' | 'info' | 'warning' = 'success';

  showModalNotification = false;
  modalNotificationMessage = '';
  modalNotificationType: 'success' | 'error' | 'info' | 'warning' = 'success';

  // ==================== FORM ====================
  coachForm: Coach = this.initializeForm();

  // ==================== UTILS ====================
  Math = Math;
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();  // ✅ MOVED HERE - correct position

  constructor(
    private coachService: CoachService,
    private cdr: ChangeDetectorRef
  ) { }

  // ==================== LIFECYCLE HOOKS ====================
  
  ngOnInit(): void {
    console.log('🎓 [COACHES COMPONENT] Initialized');
    this.setupSearchDebounce();
    
    // ✅ Load all coaches for stats (no filter)
    this.loadAllCoaches();
    
    // ✅ Load paginated coaches for table
    this.loadCoaches();

    // ✅ Subscribe to refresh events
    this.coachService.refresh$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        console.log('🔄 Refresh triggered');
        this.loadAllCoaches();
        this.loadCoaches();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.photoUrlCache.clear();
  }

  // ==================== SEARCH DEBOUNCE ====================
  
  private setupSearchDebounce(): void {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(query => {
        console.log('🔍 Search query:', query);
        this.searchQuery = query;
        this.currentPage = 1;
        this.loadCoaches();
      });
  }

  // ==================== LOAD ALL COACHES (FOR STATS) ====================
  
  /**
   * ✅ Load ALL coaches without filter for accurate stats
   */
 // frontend/src/app/pages/sidebar/coaches/coaches.ts

private loadAllCoaches(): void {
  console.log('📊 Loading ALL coaches for stats (no filter)...');

  this.coachService.getCoaches(
    1,
    1000,
    'Semua',
    '',
    'fullName',
    'asc'
  )
  .pipe(takeUntil(this.destroy$))
  .subscribe({
    next: (response) => {
      const coaches = response.data || [];
      console.log(`✅ All coaches loaded: ${coaches.length}`);
      
      // ✅ DEBUG: Check first coach structure
      if (coaches.length > 0) {
        console.log('📋 First coach sample:', coaches[0]);
        console.log('📋 Status field:', coaches[0].status);
        console.log('📋 All statuses:', coaches.map(c => c.status));
      }
      
      const stats = {
        total: coaches.length,
        active: coaches.filter(c => c.status === 'Aktif').length,
        inactive: coaches.filter(c => c.status === 'Non-Aktif').length,
        onLeave: coaches.filter(c => c.status === 'Cuti').length
      };
      
      console.log('📊 Stats:', stats);
      
      this.allCoaches = coaches;
      this.cdr.detectChanges();
    },
    error: (error) => {
      console.error('❌ Error loading all coaches:', error);
      this.allCoaches = [];
      this.cdr.detectChanges();
    }
  });
}


  // ==================== LOAD COACHES WITH PAGINATION ====================
  
  /**
   * ✅ Load paginated coaches for display
   */
  loadCoaches(): void {
    if (!this.showModal) {
      this.isLoading = true;
    }

    this.clearPhotoUrlCache();

    console.log('📋 Loading coaches with pagination:', {
      page: this.currentPage,
      limit: this.itemsPerPage,
      status: this.filterStatus,
      search: this.searchQuery,
      sortBy: this.sortBy,
      order: this.sortOrder
    });

    this.coachService.getCoaches(
      this.currentPage,
      this.itemsPerPage,
      this.filterStatus,
      this.searchQuery,
      this.sortBy,
      this.sortOrder
    )
    .pipe(
      takeUntil(this.destroy$),
      finalize(() => {
        this.isLoading = false;
        this.isInitialLoad = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: (response) => {
        console.log('✅ Coaches response:', response);

        this.coaches = response.data || [];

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

        if (this.coaches.length === 0 && !this.searchQuery && this.filterStatus === 'Semua') {
          this.showGlobalToast('Belum ada data pelatih.', 'info');
        }
      },
      error: (error) => {
        console.error('❌ Error loading coaches:', error);
        this.coaches = [];
        this.showGlobalToast('Gagal memuat data pelatih.', 'error');
      }
    });
  }

  // ==================== STATISTICS (FROM allCoaches) ====================
  
  getTotalCoaches(): number {
    return this.allCoaches.length;
  }

  getActiveCoaches(): number {
    return this.allCoaches.filter(c => c.status === 'Aktif').length;
  }

  getInactiveCoaches(): number {
    return this.allCoaches.filter(c => c.status === 'Non-Aktif').length;
  }

  getOnLeaveCoaches(): number {
    return this.allCoaches.filter(c => c.status === 'Cuti').length;
  }

  // ==================== SEARCH & FILTER ====================
  
  onSearchChange(event: any): void {
    const value = event.target.value || '';
    this.searchSubject.next(value);
  }

  onFilterChange(event: any): void {
    this.filterStatus = event.target.value || 'Semua';
    this.currentPage = 1;
    this.loadCoaches();
  }

  onFilterStatus(status: string): void {
    console.log('🔍 Filter status:', status);
    this.filterStatus = status;
    this.currentPage = 1;
    this.loadCoaches();
  }

  // ==================== PAGINATION ====================
  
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
    this.loadCoaches();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  changeItemsPerPage(limit: number): void {
    console.log('📄 Changing items per page:', limit);
    this.itemsPerPage = limit;
    this.currentPage = 1;
    this.loadCoaches();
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
    this.loadCoaches();
  }

  // ==================== MODAL MANAGEMENT ====================
  
  openModal(coach?: Coach): void {
    this.isEditMode = !!coach;
    
    if (coach) {
      this.coachForm = { 
        ...coach,
        dateOfBirth: this.formatDateForInput(coach.dateOfBirth),
        joinDate: this.formatDateForInput(coach.joinDate)
      };
    } else {
      this.coachForm = this.initializeForm();
    }
    
    this.selectedFile = null;
    this.photoPreview = null;
    this.hideModalNotification();
    this.showModal = true;
    this.cdr.detectChanges();
  }

  closeModal(): void {
    this.showModal = false;
    this.hideModalNotification();
    this.coachForm = this.initializeForm();
    this.selectedFile = null;
    this.photoPreview = null;
    this.cdr.detectChanges();
  }

  viewDetails(coach: Coach): void {
    this.selectedCoach = coach;
    this.cdr.detectChanges();
  }

  closeDetails(): void {
    this.selectedCoach = null;
    this.cdr.detectChanges();
  }

  // ==================== PHOTO MANAGEMENT ====================
  
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    console.log('📁 File selected:', file.name, file.size, file.type);

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      this.showModalNotificationAlert('Format file tidak didukung. Gunakan JPEG, PNG, GIF, atau WEBP.', 'error');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.showModalNotificationAlert('Ukuran foto maksimal 5MB.', 'error');
      event.target.value = '';
      return;
    }

    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.photoPreview = e.target.result;
      console.log('✅ Preview created');
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  clearPhotoPreview(): void {
    this.photoPreview = null;
    this.selectedFile = null;
    this.cdr.detectChanges();
  }

  private clearPhotoUrlCache(): void {
    this.photoUrlCache.clear();
  }

  getPhotoUrl(photoPath: string | undefined): string {
    if (!photoPath || photoPath.trim() === '') {
      return 'assets/images/default-avatar.svg';
    }

    if (this.photoUrlCache.has(photoPath)) {
      return this.photoUrlCache.get(photoPath)!;
    }

    let url: string;

    if (photoPath.startsWith('http') || photoPath.startsWith('https') || photoPath.startsWith('data:')) {
      url = photoPath;
    } else if (photoPath.startsWith('/uploads') || photoPath.startsWith('uploads')) {
      const baseUrl = environment.apiUrl.replace('/api', '');
      const timestamp = new Date().getTime();
      url = `${baseUrl}${photoPath.startsWith('/') ? '' : '/'}${photoPath}?t=${timestamp}`;
    } else {
      url = 'assets/images/default-avatar.svg';
    }

    this.photoUrlCache.set(photoPath, url);
    return url;
  }

  onImageError(event: any): void {
    event.target.src = 'assets/images/default-avatar.svg';
    event.target.onerror = null;

    const src = event.target.dataset.originalSrc;
    if (src) {
      this.photoUrlCache.delete(src);
    }
  }

  // ==================== CRUD OPERATIONS ====================
  
  saveCoach(): void {
    this.hideModalNotification();

    if (!this.validateForm()) {
      this.showModalNotificationAlert('Mohon lengkapi semua field wajib!', 'warning');
      return;
    }

    this.isLoading = true;

    if (this.isEditMode && this.coachForm._id) {
      this.performUpdate();
    } else {
      this.performCreate();
    }
  }

  private performCreate(): void {
    this.coachService.createCoach(this.coachForm)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (createdCoach) => {
          console.log('✅ Coach created:', createdCoach);

          if (this.selectedFile && createdCoach._id) {
            this.uploadPhotoAfterSave(createdCoach._id, 'create');
          } else {
            this.finishSave('create');
          }
        },
        error: (error) => {
          console.error('❌ Error creating coach:', error);
          this.isLoading = false;
          this.showModalNotificationAlert(`Gagal tambah: ${error.message}`, 'error');
          this.cdr.detectChanges();
        }
      });
  }

  private performUpdate(): void {
    this.coachService.updateCoach(this.coachForm._id!, this.coachForm)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (updatedCoach) => {
          console.log('✅ Coach updated:', updatedCoach);

          if (this.selectedFile && updatedCoach._id) {
            this.uploadPhotoAfterSave(updatedCoach._id, 'update');
          } else {
            this.finishSave('update');
          }
        },
        error: (error) => {
          console.error('❌ Error updating coach:', error);
          this.isLoading = false;
          this.showModalNotificationAlert(`Gagal update: ${error.message}`, 'error');
          this.cdr.detectChanges();
        }
      });
  }

  private uploadPhotoAfterSave(coachId: string, action: 'create' | 'update'): void {
    if (!this.selectedFile) {
      this.finishSave(action);
      return;
    }

    console.log('📸 Uploading photo...');

    this.coachService.uploadPhoto(coachId, this.selectedFile)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          console.log('✅ Photo uploaded:', response.photo);
          this.finishSave(action);
        },
        error: (error) => {
          console.error('❌ Photo upload error:', error);
          this.showModalNotificationAlert('Data tersimpan, tapi foto gagal diupload', 'warning');
          this.finishSave(action);
        }
      });
  }

  private finishSave(action: 'create' | 'update'): void {
    this.isLoading = false;
    
    const message = action === 'create' 
      ? `Pelatih ${this.coachForm.fullName} berhasil ditambahkan!`
      : `Data pelatih ${this.coachForm.fullName} berhasil diupdate!`;

    this.showModalNotificationAlert(message, 'success');

    this.loadAllCoaches();
    this.loadCoaches();

    setTimeout(() => {
      this.closeModal();
      this.showGlobalToast(message, 'success');
    }, 1200);
  }

  deleteCoach(coach: Coach): void {
    Swal.fire({
      title: 'Hapus Pelatih?',
      html: `Yakin hapus pelatih <strong>${coach.fullName}</strong>?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: '🗑️ Ya, Hapus',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Batal',
      cancelButtonColor: '#6c757d',
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed && coach._id) {
        Swal.fire({
          title: 'Menghapus...',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });

        this.coachService.deleteCoach(coach._id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              this.loadAllCoaches();
              this.loadCoaches();
              
              Swal.fire({
                icon: 'success',
                title: 'Berhasil Dihapus!',
                text: `Pelatih ${coach.fullName} telah dihapus`,
                timer: 1500,
                showConfirmButton: false
              });
            },
            error: (error) => {
              Swal.fire({
                icon: 'error',
                title: 'Gagal Menghapus',
                text: error.message,
                confirmButtonColor: '#667eea'
              });
            }
          });
      }
    });
  }

  // ==================== NOTIFICATIONS ====================
  
  showGlobalToast(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success'): void {
    this.globalNotificationMessage = message;
    this.globalNotificationType = type;
    this.showGlobalNotification = true;
    this.cdr.detectChanges();

    setTimeout(() => {
      this.hideGlobalNotification();
    }, 5000);
  }

  hideGlobalNotification(): void {
    this.showGlobalNotification = false;
    this.cdr.detectChanges();
  }

  showModalNotificationAlert(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success'): void {
    this.modalNotificationMessage = message;
    this.modalNotificationType = type;
    this.showModalNotification = true;
    this.cdr.detectChanges();

    if (type === 'success') {
      setTimeout(() => {
        this.hideModalNotification();
      }, 3000);
    }
  }

  hideModalNotification(): void {
    this.showModalNotification = false;
    this.cdr.detectChanges();
  }

  // ==================== UTILITIES ====================
  
  private initializeForm(): Coach {
    return {
      coachId: this.generateCoachId(),
      fullName: '',
      email: '',
      phone: '',
      dateOfBirth: new Date(),
      gender: 'Laki-laki',
      address: '',
      photo: '',
      certification: [],
      experience: 0,
      status: 'Aktif',
      joinDate: new Date(),
      salary: undefined,
      emergencyContact: '',
      emergencyPhone: '',
      bio: '',
      achievements: [],
      rating: undefined,
      totalStudents: undefined
    };
  }

  private validateForm(): boolean {
    return !!(
      this.coachForm.fullName &&
      this.coachForm.phone &&
      this.coachForm.email &&
      this.coachForm.gender &&
      this.coachForm.address &&
      this.coachForm.emergencyContact &&
      this.coachForm.emergencyPhone
    );
  }

  private generateCoachId(): string {
    const prefix = 'CO';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}${timestamp}${random}`;
  }

  private formatDateForInput(date: Date | string | undefined): any {
    if (!date) return new Date().toISOString().split('T')[0];
    
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date().toISOString().split('T')[0];
    
    return d.toISOString().split('T')[0];
  }

  calculateAge(dateOfBirth: Date | string): number {
    if (!dateOfBirth) return 0;

    const today = new Date();
    const birthDate = typeof dateOfBirth === 'string'
      ? new Date(dateOfBirth)
      : dateOfBirth;

    if (isNaN(birthDate.getTime())) {
      return 0;
    }

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  trackByCoachId(index: number, coach: Coach): string {
    return coach._id || coach.coachId || index.toString();
  }
}
