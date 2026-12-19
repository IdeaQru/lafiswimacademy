import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { News } from '../models/news.model';

// Response interfaces
export interface NewsResponse {
  success: boolean;
  data: News[];
  message?: string;
}

export interface SingleNewsResponse {
  success: boolean;
  data: News;
  message?: string;
}

export interface UploadResponse {
  success: boolean;
  coverImage: string;
  data?: {
    coverImage: string;
  };
  message?: string;
}

export interface DeleteResponse {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private readonly apiUrl = `${environment.apiUrl}/news`;
  private cacheSubject = new BehaviorSubject<boolean>(false);
  
  cache$ = this.cacheSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Get all news
   * Mengambil semua berita dari backend
   */
 getAllNews(): Observable<News[]> {
  return this.http.get<NewsResponse>(this.apiUrl).pipe(
    tap(response => {
      console.log('🔍 Raw Response:', response);
      console.log('🔍 Total data:', response?.data?.length || 'unknown');
    }),
    map(response => {
      if (response && response.data) {
        console.log('✅ Mapped data count:', response.data.length);
        return response.data;
      }
      return response as any as News[];
    }),
    catchError(this.handleError)
  );
}
getAllNewsSimple(): Observable<News[]> {
  return this.http.get<{ success: boolean; data: News[]; total: number }>(`${this.apiUrl}/simple`)
    .pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
}


  /**
   * Get news by ID
   * Mengambil berita berdasarkan ID
   */
  getNewsById(id: string): Observable<News> {
    return this.http.get<SingleNewsResponse>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (response && response.data) {
          return response.data;
        }
        return response as any as News;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get news by slug
   * Mengambil berita berdasarkan slug untuk public view
   */
  getNewsBySlug(slug: string): Observable<News> {
    return this.http.get<SingleNewsResponse>(`${this.apiUrl}/slug/${slug}`).pipe(
      map(response => {
        if (response && response.data) {
          return response.data;
        }
        return response as any as News;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Create new news
   * Membuat berita baru
   */
  createNews(news: News): Observable<News> {
    return this.http.post<SingleNewsResponse>(this.apiUrl, news).pipe(
      map(response => {
        if (response && response.data) {
          return response.data;
        }
        return response as any as News;
      }),
      tap(() => this.refreshCache()),
      catchError(this.handleError)
    );
  }

  /**
   * Update existing news
   * Update berita yang sudah ada
   */
  updateNews(id: string, news: News): Observable<News> {
    return this.http.put<SingleNewsResponse>(`${this.apiUrl}/${id}`, news).pipe(
      map(response => {
        if (response && response.data) {
          return response.data;
        }
        return response as any as News;
      }),
      tap(() => this.refreshCache()),
      catchError(this.handleError)
    );
  }

  /**
   * Delete news
   * Hapus berita
   */
  deleteNews(id: string): Observable<DeleteResponse> {
    return this.http.delete<DeleteResponse>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.refreshCache()),
      catchError(this.handleError)
    );
  }

  /**
   * Upload cover image
   * Upload gambar cover untuk berita
   */
  uploadCoverImage(newsId: string, file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('coverImage', file);
    
    return this.http.post<UploadResponse>(
      `${this.apiUrl}/${newsId}/upload-cover`, 
      formData
    ).pipe(
      tap(() => this.refreshCache()),
      catchError(this.handleError)
    );
  }

  /**
   * Increment news views
   * Tambah view count berita
   */
  incrementViews(newsId: string): Observable<News> {
    return this.http.patch<SingleNewsResponse>(
      `${this.apiUrl}/${newsId}/views`, 
      {}
    ).pipe(
      map(response => {
        if (response && response.data) {
          return response.data;
        }
        return response as any as News;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get featured news
   * Ambil berita yang featured
   */
  getFeaturedNews(): Observable<News[]> {
    return this.http.get<NewsResponse>(`${this.apiUrl}/featured`).pipe(
      map(response => {
        if (response && response.data) {
          return response.data;
        }
        return response as any as News[];
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get published news only
   * Ambil berita yang sudah published
   */
  getPublishedNews(): Observable<News[]> {
    return this.http.get<NewsResponse>(`${this.apiUrl}/published`).pipe(
      map(response => {
        if (response && response.data) {
          return response.data;
        }
        return response as any as News[];
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get news by category
   * Ambil berita berdasarkan kategori
   */
  getNewsByCategory(category: string): Observable<News[]> {
    return this.http.get<NewsResponse>(`${this.apiUrl}/category/${category}`).pipe(
      map(response => {
        if (response && response.data) {
          return response.data;
        }
        return response as any as News[];
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Refresh cache
   * Trigger refresh untuk component yang subscribe
   */
  refreshCache(): void {
    this.cacheSubject.next(true);
  }

  /**
   * Error handler
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Terjadi kesalahan';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.status === 0) {
        errorMessage = 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
      } else if (error.status === 404) {
        errorMessage = 'Data tidak ditemukan.';
      } else if (error.status === 400) {
        errorMessage = error.error?.message || 'Data tidak valid.';
      } else if (error.status === 500) {
        errorMessage = 'Terjadi kesalahan pada server.';
      } else {
        errorMessage = error.error?.message || `Error Code: ${error.status}`;
      }
    }

    console.error('❌ HTTP Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
