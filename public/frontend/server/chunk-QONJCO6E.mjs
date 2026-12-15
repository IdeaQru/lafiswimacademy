import './polyfills.server.mjs';
import {
  environment
} from "./chunk-KQ3QWXIY.mjs";
import {
  BehaviorSubject,
  HttpClient,
  HttpParams,
  Injectable,
  catchError,
  map,
  setClassMetadata,
  tap,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-SXWFXYSN.mjs";

// src/app/services/coach.service.ts
var CoachService = class _CoachService {
  http;
  apiUrl = `${environment.apiUrl}/coaches`;
  // ✅ Refresh mechanism
  refreshSubject = new BehaviorSubject(void 0);
  refresh$ = this.refreshSubject.asObservable();
  constructor(http) {
    this.http = http;
    console.log("\u{1F393} [COACH SERVICE] Initialized");
  }
  /**
   * ✅ Get all coaches WITH pagination
   */
  getCoaches(page = 1, limit = 10, status = "Semua", search = "", sortBy = "createdAt", order = "desc") {
    console.log("\u{1F4CB} [COACH SERVICE] Getting coaches with pagination");
    let params = new HttpParams().set("page", page.toString()).set("limit", limit.toString()).set("sortBy", sortBy).set("order", order);
    if (status && status !== "Semua") {
      params = params.set("status", status);
    }
    if (search && search.trim()) {
      params = params.set("search", search.trim());
    }
    return this.http.get(this.apiUrl, { params }).pipe(tap((response) => {
      console.log("\u{1F4E1} Coaches response:", {
        count: response.data?.length || 0,
        pagination: response.pagination
      });
    }), catchError(this.handleError));
  }
  /**
   * ✅ Get ALL coaches WITHOUT pagination (for dropdowns/selects)
   */
  getAllCoachesSimple() {
    console.log("\u{1F4CB} [COACH SERVICE] Getting all coaches (simple list)");
    return this.http.get(`${this.apiUrl}/simple`).pipe(map((response) => {
      if (!response.success || !response.data) {
        return [];
      }
      console.log(`\u2705 Loaded ${response.data.length} coaches (simple)`);
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * ✅ Get single coach by ID
   */
  getCoachById(id) {
    console.log("\u{1F50D} [COACH SERVICE] Getting coach by ID:", id);
    return this.http.get(`${this.apiUrl}/${id}`).pipe(map((response) => {
      if (!response.success || !response.data) {
        throw new Error("Coach not found");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * ✅ Create new coach
   */
  createCoach(coach) {
    console.log("\u2795 [COACH SERVICE] Creating coach:", coach.fullName);
    return this.http.post(this.apiUrl, coach).pipe(map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to create coach");
      }
      console.log("\u2705 Coach created:", response.data.fullName);
      return response.data;
    }), tap(() => this.triggerRefresh()), catchError(this.handleError));
  }
  /**
   * ✅ Update coach
   */
  updateCoach(id, coach) {
    console.log("\u270F\uFE0F [COACH SERVICE] Updating coach:", id);
    return this.http.put(`${this.apiUrl}/${id}`, coach).pipe(map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to update coach");
      }
      console.log("\u2705 Coach updated:", response.data.fullName);
      return response.data;
    }), tap(() => this.triggerRefresh()), catchError(this.handleError));
  }
  /**
   * ✅ Delete coach
   */
  deleteCoach(id) {
    console.log("\u{1F5D1}\uFE0F [COACH SERVICE] Deleting coach:", id);
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(tap(() => {
      console.log("\u2705 Coach deleted");
      this.triggerRefresh();
    }), map(() => void 0), catchError(this.handleError));
  }
  /**
   * ✅ Upload coach photo
   */
  uploadPhoto(coachId, file) {
    console.log("\u{1F4F8} [COACH SERVICE] Uploading photo for coach:", coachId);
    const formData = new FormData();
    formData.append("photo", file);
    return this.http.post(`${this.apiUrl}/${coachId}/photo`, formData).pipe(map((response) => {
      if (!response.success) {
        throw new Error(response.message || "Failed to upload photo");
      }
      console.log("\u2705 Photo uploaded:", response.photo);
      return { photo: response.photo };
    }), tap(() => this.triggerRefresh()), catchError(this.handleError));
  }
  /**
   * ✅ Delete coach photo
   */
  deletePhoto(coachId) {
    console.log("\u{1F5D1}\uFE0F [COACH SERVICE] Deleting photo for coach:", coachId);
    return this.http.delete(`${this.apiUrl}/${coachId}/photo`).pipe(map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to delete photo");
      }
      console.log("\u2705 Photo deleted");
      return response.data;
    }), tap(() => this.triggerRefresh()), catchError(this.handleError));
  }
  /**
   * ✅ Get coach statistics
   */
  getCoachStats() {
    console.log("\u{1F4CA} [COACH SERVICE] Getting statistics");
    return this.http.get(`${this.apiUrl}/stats`).pipe(map((response) => {
      if (!response.success || !response.data) {
        throw new Error("Failed to get coach statistics");
      }
      console.log("\u2705 Stats retrieved");
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * ✅ Search coaches
   */
  searchCoaches(query) {
    console.log("\u{1F50D} [COACH SERVICE] Searching coaches:", query);
    const params = new HttpParams().set("q", query);
    return this.http.get(`${this.apiUrl}/search`, { params }).pipe(map((response) => {
      if (!response.success || !response.data) {
        return [];
      }
      console.log(`\u2705 Found ${response.data.length} coaches`);
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * ✅ Filter coaches by status
   */
  filterByStatus(status) {
    console.log("\u{1F50D} [COACH SERVICE] Filtering by status:", status);
    const params = new HttpParams().set("status", status);
    return this.http.get(`${this.apiUrl}/filter`, { params }).pipe(map((response) => {
      if (!response.success || !response.data) {
        return [];
      }
      console.log(`\u2705 Found ${response.data.length} coaches`);
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * ✅ Trigger refresh for all subscribers
   */
  triggerRefresh() {
    console.log("\u{1F504} [COACH SERVICE] Triggering refresh");
    this.refreshSubject.next();
  }
  /**
   * ✅ Error handler
   */
  handleError(error) {
    let errorMessage = "An error occurred";
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      console.error("\u274C Backend error:", {
        status: error.status,
        statusText: error.statusText,
        body: error.error
      });
      if (error.status === 0) {
        errorMessage = "Unable to connect to server. Please check if the backend is running.";
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else if (error.error?.error) {
        errorMessage = error.error.error;
      } else {
        errorMessage = `Server Error: ${error.status} - ${error.statusText}`;
      }
    }
    console.error("\u274C [COACH SERVICE] Error:", errorMessage);
    return throwError(() => new Error(errorMessage));
  }
  static \u0275fac = function CoachService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CoachService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CoachService, factory: _CoachService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CoachService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  CoachService
};
//# sourceMappingURL=chunk-QONJCO6E.mjs.map
