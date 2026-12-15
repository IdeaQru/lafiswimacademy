import './polyfills.server.mjs';
import {
  environment
} from "./chunk-KQ3QWXIY.mjs";
import {
  BehaviorSubject,
  HttpClient,
  Injectable,
  catchError,
  map,
  setClassMetadata,
  tap,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-V2PHJVWZ.mjs";

// src/app/services/news.service.ts
var NewsService = class _NewsService {
  http;
  apiUrl = `${environment.apiUrl}/news`;
  cacheSubject = new BehaviorSubject(false);
  cache$ = this.cacheSubject.asObservable();
  constructor(http) {
    this.http = http;
  }
  /**
   * Get all news
   * Mengambil semua berita dari backend
   */
  getAllNews() {
    return this.http.get(this.apiUrl).pipe(tap((response) => {
      console.log("\u{1F50D} Raw Response:", response);
      console.log("\u{1F50D} Total data:", response?.data?.length || "unknown");
    }), map((response) => {
      if (response && response.data) {
        console.log("\u2705 Mapped data count:", response.data.length);
        return response.data;
      }
      return response;
    }), catchError(this.handleError));
  }
  getAllNewsSimple() {
    return this.http.get(`${this.apiUrl}/simple`).pipe(map((response) => response.data), catchError(this.handleError));
  }
  /**
   * Get news by ID
   * Mengambil berita berdasarkan ID
   */
  getNewsById(id) {
    return this.http.get(`${this.apiUrl}/${id}`).pipe(map((response) => {
      if (response && response.data) {
        return response.data;
      }
      return response;
    }), catchError(this.handleError));
  }
  /**
   * Get news by slug
   * Mengambil berita berdasarkan slug untuk public view
   */
  getNewsBySlug(slug) {
    return this.http.get(`${this.apiUrl}/slug/${slug}`).pipe(map((response) => {
      if (response && response.data) {
        return response.data;
      }
      return response;
    }), catchError(this.handleError));
  }
  /**
   * Create new news
   * Membuat berita baru
   */
  createNews(news) {
    return this.http.post(this.apiUrl, news).pipe(map((response) => {
      if (response && response.data) {
        return response.data;
      }
      return response;
    }), tap(() => this.refreshCache()), catchError(this.handleError));
  }
  /**
   * Update existing news
   * Update berita yang sudah ada
   */
  updateNews(id, news) {
    return this.http.put(`${this.apiUrl}/${id}`, news).pipe(map((response) => {
      if (response && response.data) {
        return response.data;
      }
      return response;
    }), tap(() => this.refreshCache()), catchError(this.handleError));
  }
  /**
   * Delete news
   * Hapus berita
   */
  deleteNews(id) {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(tap(() => this.refreshCache()), catchError(this.handleError));
  }
  /**
   * Upload cover image
   * Upload gambar cover untuk berita
   */
  uploadCoverImage(newsId, file) {
    const formData = new FormData();
    formData.append("coverImage", file);
    return this.http.post(`${this.apiUrl}/${newsId}/upload-cover`, formData).pipe(tap(() => this.refreshCache()), catchError(this.handleError));
  }
  /**
   * Increment news views
   * Tambah view count berita
   */
  incrementViews(newsId) {
    return this.http.patch(`${this.apiUrl}/${newsId}/views`, {}).pipe(map((response) => {
      if (response && response.data) {
        return response.data;
      }
      return response;
    }), catchError(this.handleError));
  }
  /**
   * Get featured news
   * Ambil berita yang featured
   */
  getFeaturedNews() {
    return this.http.get(`${this.apiUrl}/featured`).pipe(map((response) => {
      if (response && response.data) {
        return response.data;
      }
      return response;
    }), catchError(this.handleError));
  }
  /**
   * Get published news only
   * Ambil berita yang sudah published
   */
  getPublishedNews() {
    return this.http.get(`${this.apiUrl}/published`).pipe(map((response) => {
      if (response && response.data) {
        return response.data;
      }
      return response;
    }), catchError(this.handleError));
  }
  /**
   * Get news by category
   * Ambil berita berdasarkan kategori
   */
  getNewsByCategory(category) {
    return this.http.get(`${this.apiUrl}/category/${category}`).pipe(map((response) => {
      if (response && response.data) {
        return response.data;
      }
      return response;
    }), catchError(this.handleError));
  }
  /**
   * Refresh cache
   * Trigger refresh untuk component yang subscribe
   */
  refreshCache() {
    this.cacheSubject.next(true);
  }
  /**
   * Error handler
   * Handle HTTP errors
   */
  handleError(error) {
    let errorMessage = "Terjadi kesalahan";
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 0) {
        errorMessage = "Tidak dapat terhubung ke server. Periksa koneksi internet Anda.";
      } else if (error.status === 404) {
        errorMessage = "Data tidak ditemukan.";
      } else if (error.status === 400) {
        errorMessage = error.error?.message || "Data tidak valid.";
      } else if (error.status === 500) {
        errorMessage = "Terjadi kesalahan pada server.";
      } else {
        errorMessage = error.error?.message || `Error Code: ${error.status}`;
      }
    }
    console.error("\u274C HTTP Error:", error);
    return throwError(() => new Error(errorMessage));
  }
  static \u0275fac = function NewsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NewsService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NewsService, factory: _NewsService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NewsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  NewsService
};
//# sourceMappingURL=chunk-PEWVZCVL.mjs.map
