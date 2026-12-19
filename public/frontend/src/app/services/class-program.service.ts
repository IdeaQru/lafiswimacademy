// frontend/src/app/services/class-program.service.ts

import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, shareReplay, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
  ClassCategory,
  ClassProgram,
  ClassProgramResponse,
  ClassToggleField
} from '../models/class-program.model';

@Injectable({
  providedIn: 'root'
})
export class ClassProgramService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/classes`;

  // ==================== REACTIVE CACHE ====================
  private _publicClasses = signal<ClassProgram[]>([]);
  private _loaded = signal<boolean>(false);
  private _loading = signal<boolean>(false);
  private _inflight$?: Observable<ClassProgram[]>;

  readonly publicClasses = this._publicClasses.asReadonly();
  readonly isLoaded = this._loaded.asReadonly();
  readonly isLoading = this._loading.asReadonly();

  /** Kelas yang tampil di Home Profile & Footer */
  readonly homeClasses = computed(() =>
    this._publicClasses()
      .filter(c => c.isActive && c.showOnHome)
      .map(c => ({
        ...c,
        categories: (c.categories || []).filter(cat => cat.isActive !== false)
      }))
  );

  /** Kelas yang bisa dipilih pada Form Pendaftaran publik */
  readonly registrationClasses = computed(() =>
    this._publicClasses()
      .filter(c => c.isActive && c.showOnRegistration && !c.comingSoon)
      .map(c => ({
        ...c,
        categories: (c.categories || []).filter(cat => cat.isActive !== false)
      }))
  );

  /** Semua kelas aktif untuk dropdown admin (Siswa / Jadwal) */
  readonly activeClasses = computed(() =>
    this._publicClasses()
      .filter(c => c.isActive)
      .map(c => ({
        ...c,
        categories: (c.categories || []).filter(cat => cat.isActive !== false)
      }))
  );

  /** Daftar unik semua nama sub-kategori aktif */
  readonly allActiveCategoryNames = computed(() => {
    const names = new Set<string>();
    this._publicClasses().forEach(cls => {
      if (!cls.isActive) return;
      (cls.categories || []).forEach(cat => {
        if (cat.isActive !== false && cat.name) {
          names.add(cat.name);
        }
      });
    });
    return Array.from(names);
  });

  // ==================== PUBLIC API ====================

  /**
   * Load daftar kelas aktif dari backend.
   * Menggunakan cache agar tidak memicu request berulang di banyak komponen.
   */
  loadPublicClasses(forceRefresh = false): Observable<ClassProgram[]> {
    if (this._loaded() && !forceRefresh) {
      return of(this._publicClasses());
    }

    if (this._inflight$ && !forceRefresh) {
      return this._inflight$;
    }

    this._loading.set(true);
    this._inflight$ = this.http
      .get<ClassProgramResponse<ClassProgram[]>>(`${this.apiUrl}?context=all`)
      .pipe(
        map(res => (res?.success && Array.isArray(res.data) ? res.data : [])),
        tap(list => {
          this._publicClasses.set(list);
          this._loaded.set(true);
          this._loading.set(false);
          this._inflight$ = undefined;
        }),
        catchError(err => {
          console.error('❌ Gagal memuat konfigurasi kelas:', err);
          this._loading.set(false);
          this._inflight$ = undefined;
          return of(this._publicClasses());
        }),
        shareReplay(1)
      );

    return this._inflight$;
  }

  /** Paksa refresh cache publik (dipanggil setelah admin mengubah konfigurasi) */
  refreshPublicCache(): void {
    this._loaded.set(false);
    this.loadPublicClasses(true).subscribe();
  }

  // ==================== HELPERS ====================

  findByCode(code: string): ClassProgram | undefined {
    return this._publicClasses().find(c => c.code === code);
  }

  findByName(name: string): ClassProgram | undefined {
    return this._publicClasses().find(c => c.name === name);
  }

  getActiveCategoriesByCode(code: string): ClassCategory[] {
    const cls = this.findByCode(code);
    if (!cls) return [];
    return (cls.categories || []).filter(cat => cat.isActive !== false);
  }

  getScheduleModeByCode(code: string): 'private' | 'semiPrivate' | 'group' {
    const cls = this.findByCode(code);
    if (cls?.scheduleMode) return cls.scheduleMode;
    const lower = (code || '').toLowerCase();
    if (lower.includes('semi')) return 'semiPrivate';
    if (lower.includes('group')) return 'group';
    return 'private';
  }

  // ==================== ADMIN API ====================

  getAdminClasses(): Observable<ClassProgram[]> {
    return this.http
      .get<ClassProgramResponse<ClassProgram[]>>(`${this.apiUrl}/admin`)
      .pipe(map(res => (res?.success && Array.isArray(res.data) ? res.data : [])));
  }

  createClass(payload: Partial<ClassProgram>): Observable<ClassProgramResponse<ClassProgram>> {
    return this.http
      .post<ClassProgramResponse<ClassProgram>>(this.apiUrl, payload)
      .pipe(tap(() => this.refreshPublicCache()));
  }

  updateClass(id: string, payload: Partial<ClassProgram>): Observable<ClassProgramResponse<ClassProgram>> {
    return this.http
      .put<ClassProgramResponse<ClassProgram>>(`${this.apiUrl}/${id}`, payload)
      .pipe(tap(() => this.refreshPublicCache()));
  }

  toggleClassField(
    id: string,
    field: ClassToggleField,
    value?: boolean
  ): Observable<ClassProgramResponse<ClassProgram>> {
    return this.http
      .patch<ClassProgramResponse<ClassProgram>>(`${this.apiUrl}/${id}/toggle`, { field, value })
      .pipe(tap(() => this.refreshPublicCache()));
  }

  toggleCategory(
    classId: string,
    categoryId: string,
    isActive?: boolean
  ): Observable<ClassProgramResponse<ClassProgram>> {
    return this.http
      .patch<ClassProgramResponse<ClassProgram>>(
        `${this.apiUrl}/${classId}/categories/${categoryId}/toggle`,
        { isActive }
      )
      .pipe(tap(() => this.refreshPublicCache()));
  }

  deleteClass(id: string): Observable<ClassProgramResponse<null>> {
    return this.http
      .delete<ClassProgramResponse<null>>(`${this.apiUrl}/${id}`)
      .pipe(tap(() => this.refreshPublicCache()));
  }
}
