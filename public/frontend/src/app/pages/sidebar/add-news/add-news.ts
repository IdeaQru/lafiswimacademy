import { Component, OnInit, OnDestroy, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NewsService } from '../../../services/news.service';
import { News } from '../../../models/news.model';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged, finalize } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-news',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-news.html',
  styleUrls: ['./add-news.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AddNews implements OnInit, OnDestroy {
  // Data
  newsList: News[] = [];
  filteredNews: News[] = [];
  selectedNews: News | null = null;

  // UI States
  isLoading = false;
  isInitialLoad = true;
  showModal = false;
  isEditMode = false;
  searchQuery = '';
  filterStatus = 'Semua';
  filterCategory = 'Semua';

  // Notifications
  showGlobalNotification = false;
  globalNotificationMessage = '';
  globalNotificationType: 'success' | 'error' | 'info' | 'warning' = 'success';

  showModalNotification = false;
  modalNotificationMessage = '';
  modalNotificationType: 'success' | 'error' | 'info' | 'warning' = 'success';

  // Image upload
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  // Pagination (lokal)
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;

  // Form
  newsForm: News = this.initializeForm();

  // Categories
  readonly categories = ['Berita', 'Pengumuman', 'Event', 'Artikel', 'Tips'];

  // File constraint
  private readonly MAX_FILE_SIZE = 5 * 1024 * 1024;
  private readonly ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

  // RxJS
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(
    private newsService: NewsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.setupSearchDebounce();
    this.loadNews();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.searchSubject.complete();
  }

  // ===== INPUT DEBOUNCE / SEARCH =====
  private setupSearchDebounce(): void {
    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(query => {
        this.searchQuery = query;
        this.currentPage = 1;
        this.applyFilters();
      });
  }

  // ===== IMAGE UPLOAD =====
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (!this.ALLOWED_IMAGE_TYPES.includes(file.type)) {
      this.showModalNotificationAlert('Format file tidak didukung. Gunakan JPEG, PNG, GIF, atau WEBP.', 'error');
      input.value = '';
      return;
    }
    if (file.size > this.MAX_FILE_SIZE) {
      this.showModalNotificationAlert('Ukuran file terlalu besar. Maksimal 5MB.', 'error');
      input.value = '';
      return;
    }
    this.selectedFile = file;
    this.createImagePreview(file);
  }
  private createImagePreview(file: File): void {
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
      this.imagePreview = e.target?.result as string;
      this.cdr.markForCheck();
    };
    reader.onerror = () => {
      this.showModalNotificationAlert('Gagal membaca file gambar', 'error');
    };
    reader.readAsDataURL(file);
  }
  getCoverImageUrl(imagePath?: string): string {
    if (!imagePath) return 'assets/images/default-news.jpg';
    if (imagePath.startsWith('http') || imagePath.startsWith('data:')) return imagePath;
    const baseUrl = environment.apiUrl.replace('/api', '');
    const timestamp = Date.now();
    return `${baseUrl}${imagePath}?t=${timestamp}`;
  }
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/images/default-news.jpg';
  }
  clearImagePreview(): void {
    this.imagePreview = null;
    this.selectedFile = null;
    this.cdr.markForCheck();
  }

  // ===== DATA LOADING (PASTIKAN UNTUK ADMIN DASHBOARD GUNAKAN getAllNewsSimple) =====
  loadNews(): void {
    if (!this.showModal) this.isLoading = true;
    this.newsService.getAllNewsSimple()
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.isInitialLoad = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (news: News[]) => {
          this.newsList = Array.isArray(news) ? news : [];
          this.applyFilters();
          if (this.newsList.length === 0) {
            this.showGlobalToast('Belum ada berita.', 'info');
          }
        },
        error: (error) => {
          this.newsList = [];
          this.filteredNews = [];
          this.showGlobalToast('Gagal memuat data berita.', 'error');
        }
      });
  }

  // ===== FILTERING =====
  filterByStatus(status: string): News[] {
    if (!Array.isArray(this.newsList)) return [];
    if (status === 'Semua') return this.newsList;
    return this.newsList.filter(news => news.status === status);
  }
  filterByCategory(category: string): News[] {
    if (!Array.isArray(this.newsList)) return [];
    if (category === 'Semua') return this.newsList;
    return this.newsList.filter(news => news.category === category);
  }
  applyFilters(): void {
    if (!Array.isArray(this.newsList)) {
      this.filteredNews = [];
      this.totalPages = 0;
      this.cdr.markForCheck();
      return;
    }
    let filtered = [...this.newsList];
    // Search
    if (this.searchQuery?.trim()) {
      const query = this.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(news =>
        news.title?.toLowerCase().includes(query) ||
        news.newsId?.toLowerCase().includes(query) ||
        news.excerpt?.toLowerCase().includes(query) ||
        news.author?.toLowerCase().includes(query)
      );
    }
    if (this.filterStatus && this.filterStatus !== 'Semua') {
      filtered = filtered.filter(news => news.status === this.filterStatus);
    }
    if (this.filterCategory && this.filterCategory !== 'Semua') {
      filtered = filtered.filter(news => news.category === this.filterCategory);
    }
    this.filteredNews = filtered;
    this.totalPages = Math.ceil(filtered.length / this.itemsPerPage) || 1;
    if (this.currentPage > this.totalPages) this.currentPage = 1;
    this.cdr.markForCheck();
  }
  onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchSubject.next(input.value || '');
  }
  onFilterChange(): void {
    this.currentPage = 1;
    this.applyFilters();
  }

  // ===== PAGINATION (LOKAL, ALL DATA) =====
  getPaginatedNews(): News[] {
    if (!Array.isArray(this.filteredNews)) { return []; }
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredNews.slice(startIndex, endIndex);
  }
  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.cdr.markForCheck();
    }
  }
  trackByNewsId(index: number, news: News): string {
    return news._id || news.newsId || index.toString();
  }

  // ===== MODAL MANAGEMENT =====
  openModal(news?: News): void {
    this.isEditMode = !!news;
    if (news) {
      this.newsForm = {
        ...news,
        publishDate: this.formatDateForInput(news.publishDate)
      };
      this.imagePreview = null;
    } else {
      this.newsForm = this.initializeForm();
      this.imagePreview = null;
    }
    this.selectedFile = null;
    this.hideModalNotification();
    this.showModal = true;
    this.cdr.markForCheck();
  }
  closeModal(): void {
    this.showModal = false;
    this.hideModalNotification();
    this.newsForm = this.initializeForm();
    this.selectedFile = null;
    this.imagePreview = null;
    this.cdr.markForCheck();
  }
  viewDetails(news: News): void {
    this.selectedNews = news;
    this.cdr.markForCheck();
  }
  closeDetails(): void {
    this.selectedNews = null;
    this.cdr.markForCheck();
  }

  // ===== CRUD =====
  saveNews(): void {
    this.hideModalNotification();
    if (!this.validateForm()) {
      this.showModalNotificationAlert('Mohon lengkapi semua field wajib!', 'warning');
      return;
    }
    this.newsForm.slug = this.generateSlug(this.newsForm.title);
    this.isLoading = true;
    this.cdr.markForCheck();
    if (this.isEditMode && this.newsForm._id) {
      this.updateNews();
    } else {
      this.createNews();
    }
  }
  private createNews(): void {
    this.newsService.createNews(this.newsForm)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (createdNews) => {
          if (this.selectedFile && createdNews._id) {
            this.uploadImageAfterSave(createdNews._id, 'create');
          } else {
            this.finishSave('create');
          }
        },
        error: (error) => {
          this.showModalNotificationAlert(`Gagal menambah berita: ${error?.error?.message || error.message}`,'error');
        }
      });
  }
  private updateNews(): void {
    if (!this.newsForm._id) return;
    this.newsService.updateNews(this.newsForm._id, this.newsForm)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (updatedNews) => {
          if (this.selectedFile && updatedNews._id) {
            this.uploadImageAfterSave(updatedNews._id, 'update');
          } else {
            this.finishSave('update');
          }
        },
        error: (error) => {
          this.showModalNotificationAlert(`Gagal update berita: ${error?.error?.message || error.message}`,'error');
        }
      });
  }
  private uploadImageAfterSave(newsId: string, action: 'create' | 'update'): void {
    if (!this.selectedFile) {
      this.finishSave(action);
      return;
    }
    this.newsService.uploadCoverImage(newsId, this.selectedFile)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.newsForm.coverImage = response?.coverImage || response?.data?.coverImage;
          this.finishSave(action);
        },
        error: (error) => {
          this.showModalNotificationAlert('Data tersimpan, namun gambar gagal diupload','warning');
          this.finishSave(action);
        }
      });
  }
  private finishSave(action: 'create' | 'update'): void {
    const message = action === 'create' 
      ? `Berita "${this.newsForm.title}" berhasil ditambahkan!`
      : `Berita "${this.newsForm.title}" berhasil diupdate!`;
    this.showModalNotificationAlert(message, 'success');
    this.newsService.refreshCache();
    this.loadNews();
    setTimeout(() => {
      this.closeModal();
      this.showGlobalToast(message, 'success');
    }, 1200);
  }
  deleteNews(news: News): void {
    Swal.fire({
      title: 'Hapus Berita?',
      html: `Yakin hapus berita <strong>${news.title}</strong>?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: '🗑️ Ya, Hapus',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Batal',
      cancelButtonColor: '#6c757d',
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed && news._id) {
        this.performDelete(news);
      }
    });
  }
  private performDelete(news: News): void {
    if (!news._id) return;
    Swal.fire({
      title: 'Menghapus...',
      allowOutsideClick: false,
      didOpen: () => { Swal.showLoading(); }
    });
    this.newsService.deleteNews(news._id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.loadNews();
          Swal.fire({
            icon: 'success',
            title: 'Berhasil Dihapus!',
            text: `Berita "${news.title}" telah dihapus`,
            timer: 1500,
            showConfirmButton: false
          });
        },
        error: (error) => {
          Swal.fire({
            icon: 'error',
            title: 'Gagal Menghapus',
            text: error?.error?.message || error.message || 'Terjadi kesalahan',
            confirmButtonColor: '#667eea'
          });
        }
      });
  }

  // ===== NOTIFICATION =====
  showGlobalToast(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success'): void {
    this.globalNotificationMessage = message;
    this.globalNotificationType = type;
    this.showGlobalNotification = true;
    this.cdr.markForCheck();
    setTimeout(() => {
      this.hideGlobalNotification();
    }, 5000);
  }
  hideGlobalNotification(): void {
    this.showGlobalNotification = false;
    this.cdr.markForCheck();
  }
  showModalNotificationAlert(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success'): void {
    this.modalNotificationMessage = message;
    this.modalNotificationType = type;
    this.showModalNotification = true;
    this.cdr.markForCheck();
    if (type === 'success') {
      setTimeout(() => { this.hideModalNotification(); }, 3000);
    }
  }
  hideModalNotification(): void {
    this.showModalNotification = false;
    this.cdr.markForCheck();
  }

  // ===== UTILITIES =====
  private initializeForm(): News {
    return {
      newsId: this.generateNewsId(),
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      coverImage: '',
      author: 'Admin',
      category: 'Berita',
      tags: [],
      status: 'Draft',
      publishDate: new Date().toISOString().split('T')[0],
      views: 0,
      featured: false,
      metaDescription: '',
      metaKeywords: []
    };
  }
  private validateForm(): boolean {
    return !!(
      this.newsForm.title?.trim() &&
      this.newsForm.excerpt?.trim() &&
      this.newsForm.content?.trim() &&
      this.newsForm.author?.trim() &&
      this.newsForm.category &&
      this.newsForm.publishDate
    );
  }
  private generateNewsId(): string {
    const prefix = 'NEWS';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}${timestamp}${random}`;
  }
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
  private formatDateForInput(date: Date | string | undefined): string {
    if (!date) return new Date().toISOString().split('T')[0];
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date().toISOString().split('T')[0];
    return d.toISOString().split('T')[0];
  }
  formatDate(date: Date | string | undefined): string {
    if (!date) return '-';
    const d = new Date(date);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
  truncateText(text: string, maxLength: number): string {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  }
}
