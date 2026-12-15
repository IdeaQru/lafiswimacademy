import './polyfills.server.mjs';
import {
  environment
} from "./chunk-KQ3QWXIY.mjs";
import {
  HttpClient,
  Injectable,
  catchError,
  computed,
  inject,
  map,
  of,
  setClassMetadata,
  shareReplay,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-SXWFXYSN.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/services/class-program.service.ts
var ClassProgramService = class _ClassProgramService {
  http = inject(HttpClient);
  apiUrl = `${environment.apiUrl}/classes`;
  // ==================== REACTIVE CACHE ====================
  _publicClasses = signal([], ...ngDevMode ? [{ debugName: "_publicClasses" }] : []);
  _loaded = signal(false, ...ngDevMode ? [{ debugName: "_loaded" }] : []);
  _loading = signal(false, ...ngDevMode ? [{ debugName: "_loading" }] : []);
  _inflight$;
  publicClasses = this._publicClasses.asReadonly();
  isLoaded = this._loaded.asReadonly();
  isLoading = this._loading.asReadonly();
  /** Kelas yang tampil di Home Profile & Footer */
  homeClasses = computed(() => this._publicClasses().filter((c) => c.isActive && c.showOnHome).map((c) => __spreadProps(__spreadValues({}, c), {
    categories: (c.categories || []).filter((cat) => cat.isActive !== false)
  })), ...ngDevMode ? [{ debugName: "homeClasses" }] : []);
  /** Kelas yang bisa dipilih pada Form Pendaftaran publik */
  registrationClasses = computed(() => this._publicClasses().filter((c) => c.isActive && c.showOnRegistration && !c.comingSoon).map((c) => __spreadProps(__spreadValues({}, c), {
    categories: (c.categories || []).filter((cat) => cat.isActive !== false)
  })), ...ngDevMode ? [{ debugName: "registrationClasses" }] : []);
  /** Semua kelas aktif untuk dropdown admin (Siswa / Jadwal) */
  activeClasses = computed(() => this._publicClasses().filter((c) => c.isActive).map((c) => __spreadProps(__spreadValues({}, c), {
    categories: (c.categories || []).filter((cat) => cat.isActive !== false)
  })), ...ngDevMode ? [{ debugName: "activeClasses" }] : []);
  /** Daftar unik semua nama sub-kategori aktif */
  allActiveCategoryNames = computed(() => {
    const names = /* @__PURE__ */ new Set();
    this._publicClasses().forEach((cls) => {
      if (!cls.isActive)
        return;
      (cls.categories || []).forEach((cat) => {
        if (cat.isActive !== false && cat.name) {
          names.add(cat.name);
        }
      });
    });
    return Array.from(names);
  }, ...ngDevMode ? [{ debugName: "allActiveCategoryNames" }] : []);
  // ==================== PUBLIC API ====================
  /**
   * Load daftar kelas aktif dari backend.
   * Menggunakan cache agar tidak memicu request berulang di banyak komponen.
   */
  loadPublicClasses(forceRefresh = false) {
    if (this._loaded() && !forceRefresh) {
      return of(this._publicClasses());
    }
    if (this._inflight$ && !forceRefresh) {
      return this._inflight$;
    }
    this._loading.set(true);
    this._inflight$ = this.http.get(`${this.apiUrl}?context=all`).pipe(map((res) => res?.success && Array.isArray(res.data) ? res.data : []), tap((list) => {
      this._publicClasses.set(list);
      this._loaded.set(true);
      this._loading.set(false);
      this._inflight$ = void 0;
    }), catchError((err) => {
      console.error("\u274C Gagal memuat konfigurasi kelas:", err);
      this._loading.set(false);
      this._inflight$ = void 0;
      return of(this._publicClasses());
    }), shareReplay(1));
    return this._inflight$;
  }
  /** Paksa refresh cache publik (dipanggil setelah admin mengubah konfigurasi) */
  refreshPublicCache() {
    this._loaded.set(false);
    this.loadPublicClasses(true).subscribe();
  }
  // ==================== HELPERS ====================
  findByCode(code) {
    return this._publicClasses().find((c) => c.code === code);
  }
  findByName(name) {
    return this._publicClasses().find((c) => c.name === name);
  }
  getActiveCategoriesByCode(code) {
    const cls = this.findByCode(code);
    if (!cls)
      return [];
    return (cls.categories || []).filter((cat) => cat.isActive !== false);
  }
  getScheduleModeByCode(code) {
    const cls = this.findByCode(code);
    if (cls?.scheduleMode)
      return cls.scheduleMode;
    const lower = (code || "").toLowerCase();
    if (lower.includes("semi"))
      return "semiPrivate";
    if (lower.includes("group"))
      return "group";
    return "private";
  }
  // ==================== ADMIN API ====================
  getAdminClasses() {
    return this.http.get(`${this.apiUrl}/admin`).pipe(map((res) => res?.success && Array.isArray(res.data) ? res.data : []));
  }
  createClass(payload) {
    return this.http.post(this.apiUrl, payload).pipe(tap(() => this.refreshPublicCache()));
  }
  updateClass(id, payload) {
    return this.http.put(`${this.apiUrl}/${id}`, payload).pipe(tap(() => this.refreshPublicCache()));
  }
  toggleClassField(id, field, value) {
    return this.http.patch(`${this.apiUrl}/${id}/toggle`, { field, value }).pipe(tap(() => this.refreshPublicCache()));
  }
  toggleCategory(classId, categoryId, isActive) {
    return this.http.patch(`${this.apiUrl}/${classId}/categories/${categoryId}/toggle`, { isActive }).pipe(tap(() => this.refreshPublicCache()));
  }
  deleteClass(id) {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(tap(() => this.refreshPublicCache()));
  }
  static \u0275fac = function ClassProgramService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClassProgramService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ClassProgramService, factory: _ClassProgramService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClassProgramService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ClassProgramService
};
//# sourceMappingURL=chunk-URQVVS2E.mjs.map
