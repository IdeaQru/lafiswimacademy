import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../../environments/environment';
import { News } from '../../../models/news.model';
import { NewsService } from '../../../services/news.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news.html',
  styleUrl: './news.scss'
})
export class NewsComponent implements OnInit, OnDestroy {
  newsList = signal<News[]>([]);
  featuredNews = signal<News[]>([]);
  selectedNews = signal<News | null>(null);
  isLoading = signal(true);
  showModal = signal(false);

  // Pagination (frontend only, all data in newsList)
  currentPage = signal(1);
  itemsPerPage = 6;

  // Filter
  selectedCategory = signal('Semua');
  categories = ['Semua', 'Berita', 'Pengumuman', 'Event', 'Artikel', 'Tips'];

  private destroy$ = new Subject<void>();

  constructor(private newsService: NewsService) {}

  ngOnInit(): void {
    this.loadAllNews();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadAllNews(): void {
    this.isLoading.set(true);
    // =======  GUNAKAN endpoint getAllNewsSimple() untuk non-paged fetch!
    this.newsService.getAllNewsSimple()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (news) => {
          // Optionally filter by "Published" status only
          const publishedNews = news.filter(n => n.status === 'Published');
          // Sort by publishDate desc
          const sortedNews = publishedNews.sort((a, b) =>
            new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
          );
          this.newsList.set(sortedNews);

          // Ambil max 3 unggulan (featured)
          const featured = sortedNews.filter(n => n.featured).slice(0, 3);
          this.featuredNews.set(featured);

          this.isLoading.set(false);
        },
        error: (error: any) => {
          console.error('❌ Error loading news:', error);
          this.isLoading.set(false);
          this.newsList.set([]);
          this.featuredNews.set([]);
        }
      });
  }

  // UI/Template helpers

  getParagraphs(content: string): string[] {
    if (!content) return [];
    return content.split(/\n\n+/).map(p => p.trim()).filter(p => p.length > 0);
  }

  getFilteredNews(): News[] {
    const category = this.selectedCategory();
    const allNews = this.newsList();
    if (category === 'Semua') return allNews;
    return allNews.filter(news => news.category === category);
  }

  getPaginatedNews(): News[] {
    const filtered = this.getFilteredNews();
    const startIndex = (this.currentPage() - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return filtered.slice(startIndex, endIndex);
  }

  getTotalPages(): number {
    const filtered = this.getFilteredNews();
    return Math.ceil(filtered.length / this.itemsPerPage);
  }

  changePage(page: number): void {
    const totalPages = this.getTotalPages();
    if (page >= 1 && page <= totalPages) {
      this.currentPage.set(page);
      // **JIKA DISESUAIKAN:** 
      // Nonaktifkan auto scroll agar user experience di section homepage lancar.
    }
  }

  filterByCategory(category: string): void {
    this.selectedCategory.set(category);
    this.currentPage.set(1);
  }

  getCoverImageUrl(imagePath: string | undefined): string {
    if (!imagePath) return '/assets/images/default-news.jpg';
    if (imagePath.startsWith('http') || imagePath.startsWith('data:')) return imagePath;
    const baseUrl = environment.apiUrl.replace('/api', '');
    return `${baseUrl}${imagePath}`;
  }

  openNewsDetail(news: News): void {
    this.selectedNews.set(news);
    this.showModal.set(true);
    document.body.style.overflow = 'hidden';
    // Optional: increment view only if needed
    if (news._id) {
      this.newsService.incrementViews(news._id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (updatedNews) => {
            // Update views only
            const list = this.newsList();
            const idx = list.findIndex(n => n._id === news._id);
            if (idx !== -1) {
              list[idx] = updatedNews;
              this.newsList.set([...list]);
            }
          }
        });
    }
  }

  closeModal(): void {
    this.showModal.set(false);
    this.selectedNews.set(null);
    document.body.style.overflow = '';
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleDateString('id-ID', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  truncateText(text: string, maxLength: number): string {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  }

  getReadingTime(content: string): string {
    if (!content) return '1 min';
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min`;
  }

  getCategoryClass(category: string): string {
    const classes: { [key: string]: string } = {
      'Berita': 'category-berita',
      'Pengumuman': 'category-pengumuman',
      'Event': 'category-event',
      'Artikel': 'category-artikel',
      'Tips': 'category-tips'
    };
    return classes[category] || 'category-berita';
  }

  getPageNumbers(): number[] {
    const totalPages = this.getTotalPages();
    const currentPage = this.currentPage();
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    const pages: number[] = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }

  trackByNewsId(index: number, news: News): string {
    return news._id || index.toString();
  }
}
