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
} from "./chunk-V2PHJVWZ.mjs";

// src/app/services/student.service.ts
var StudentService = class _StudentService {
  http;
  apiUrl = `${environment.apiUrl}/students`;
  // ✅ Subject untuk trigger refresh
  refreshSubject = new BehaviorSubject(void 0);
  refresh$ = this.refreshSubject.asObservable();
  constructor(http) {
    this.http = http;
    console.log("\u{1F4DA} [STUDENT SERVICE] Initialized");
  }
  // ==================== GET STUDENTS WITH PAGINATION ====================
  /**
   * ✅ Get all students WITH pagination & training count
   */
  getStudents(page = 1, limit = 10, status = "Semua", search = "", sortBy = "createdAt", order = "desc") {
    let params = new HttpParams().set("page", page.toString()).set("limit", limit.toString()).set("sortBy", sortBy).set("order", order);
    if (status && status !== "Semua") {
      params = params.set("status", status);
    }
    if (search && search.trim()) {
      params = params.set("search", search.trim());
    }
    return this.http.get(this.apiUrl, { params }).pipe(tap((response) => {
      console.log("\u{1F4E1} Students response:", {
        count: response.data?.length || 0,
        pagination: response.pagination
      });
    }), catchError(this.handleError));
  }
  /**
   * ✅ Get single student by ID
   */
  getStudentById(id) {
    console.log("\u{1F464} [STUDENT SERVICE] Getting student:", id);
    return this.http.get(`${this.apiUrl}/${id}`).pipe(map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Student not found");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  // ==================== CREATE STUDENT ====================
  /**
   * ✅ Create student
   */
  createStudent(student) {
    console.log("\u{1F4DD} [STUDENT SERVICE] Creating student:", student.fullName);
    return this.http.post(this.apiUrl, student).pipe(tap((response) => {
      console.log("\u2705 Student created:", response.data);
      this.triggerRefresh();
    }), map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to create student");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  // ==================== UPDATE STUDENT ====================
  /**
   * ✅ Update student
   */
  updateStudent(id, student) {
    console.log("\u270F\uFE0F [STUDENT SERVICE] Updating student:", id);
    return this.http.put(`${this.apiUrl}/${id}`, student).pipe(tap((response) => {
      console.log("\u2705 Student updated:", response.data);
      this.triggerRefresh();
    }), map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to update student");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  // ==================== DELETE STUDENT ====================
  /**
   * ✅ Delete student
   */
  deleteStudent(id) {
    console.log("\u{1F5D1}\uFE0F [STUDENT SERVICE] Deleting student:", id);
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(tap(() => {
      console.log("\u2705 Student deleted");
      this.triggerRefresh();
    }), map(() => void 0), catchError(this.handleError));
  }
  // ==================== PHOTO MANAGEMENT ====================
  /**
   * ✅ Upload photo
   */
  uploadPhoto(studentId, file) {
    console.log("\u{1F4F8} [STUDENT SERVICE] Uploading photo for:", studentId);
    const formData = new FormData();
    formData.append("photo", file);
    return this.http.post(`${this.apiUrl}/${studentId}/photo`, formData).pipe(tap((response) => {
      console.log("\u2705 Photo uploaded");
      this.triggerRefresh();
    }), map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to upload photo");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * ✅ Delete photo
   */
  deletePhoto(studentId) {
    console.log("\u{1F5D1}\uFE0F [STUDENT SERVICE] Deleting photo for:", studentId);
    return this.http.delete(`${this.apiUrl}/${studentId}/photo`).pipe(tap((response) => {
      console.log("\u2705 Photo deleted");
      this.triggerRefresh();
    }), map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to delete photo");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  // ==================== SEARCH & FILTER ====================
  /**
   * ✅ Quick search students (max 20 results)
   */
  searchStudents(query) {
    if (!query || query.trim().length < 2) {
      return throwError(() => new Error("Search query must be at least 2 characters"));
    }
    console.log("\u{1F50D} [STUDENT SERVICE] Searching:", query);
    return this.http.get(`${this.apiUrl}/search`, {
      params: { q: query.trim() }
    }).pipe(map((response) => response.success && response.data ? response.data : []), catchError(this.handleError));
  }
  /**
   * ✅ Filter by status
   */
  filterByStatus(status) {
    console.log("\u{1F50D} [STUDENT SERVICE] Filtering by status:", status);
    return this.http.get(`${this.apiUrl}/filter`, {
      params: { status }
    }).pipe(map((response) => response.success && response.data ? response.data : []), catchError(this.handleError));
  }
  // ==================== STATISTICS ====================
  /**
   * ✅ Get student statistics
   */
  getStudentStats() {
    console.log("\u{1F4CA} [STUDENT SERVICE] Getting statistics");
    return this.http.get(`${this.apiUrl}/stats`).pipe(map((response) => response.success && response.data ? response.data : null), catchError(this.handleError));
  }
  // ==================== TRAINING COUNT ====================
  /**
   * ✅ Get training count bulan ini
   */
  getTrainingCountThisMonth(studentId) {
    console.log("\u{1F4CA} [STUDENT SERVICE] Getting training count:", studentId);
    return this.http.get(`${this.apiUrl}/${studentId}/training-count`).pipe(map((response) => {
      if (response.success && response.data) {
        return response.data.count || 0;
      }
      return 0;
    }), catchError(() => {
      console.warn("\u26A0\uFE0F Failed to get training count, returning 0");
      return throwError(() => new Error("Failed to get training count"));
    }));
  }
  /**
   * ✅ Reset training count
   */
  resetTrainingCount(studentId) {
    console.log("\u{1F504} [STUDENT SERVICE] Resetting training count:", studentId);
    return this.http.post(`${this.apiUrl}/${studentId}/reset-training-count`, {}).pipe(tap(() => {
      console.log("\u2705 Training count reset");
      this.triggerRefresh();
    }), map((response) => {
      if (!response.success) {
        throw new Error(response.message || "Failed to reset training count");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  // ==================== PAYMENTS ====================
  /**
   * ✅ Get payments by student ID
   */
  getPaymentsByStudentId(studentId) {
    console.log("\u{1F4B3} [STUDENT SERVICE] Getting payments:", studentId);
    return this.http.get(`${this.apiUrl}/${studentId}/payments`).pipe(map((response) => response.success && response.data ? response.data : []), catchError((error) => {
      console.error("\u274C Error getting payments:", error);
      return throwError(() => new Error("Failed to get payments"));
    }));
  }
  getAllStudentsSimple() {
    console.log("\u{1F4CB} [STUDENT SERVICE] Getting all students (simple list)");
    return this.getStudents(1, 1e3, "Aktif", "", "fullName", "asc").pipe(map((response) => response.data || []), tap((students) => {
      console.log(`\u2705 Loaded ${students.length} students (simple)`);
    }), catchError(this.handleError));
  }
  /**
   * ✅ Add payment (via Payment collection service)
   */
  addPaymentToCollection(data) {
    console.log("\u{1F4B3} [STUDENT SERVICE] Adding payment:", data);
    return this.http.post(`${environment.apiUrl}/payments`, data).pipe(tap(() => {
      console.log("\u2705 Payment added");
      this.triggerRefresh();
    }), map((response) => {
      if (!response.success) {
        throw new Error(response.message || "Failed to add payment");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * ✅ Delete payment
   */
  deletePaymentFromCollection(paymentId) {
    console.log("\u{1F5D1}\uFE0F [STUDENT SERVICE] Deleting payment:", paymentId);
    return this.http.delete(`${environment.apiUrl}/payments/${paymentId}`).pipe(tap(() => {
      console.log("\u2705 Payment deleted");
      this.triggerRefresh();
    }), map(() => void 0), catchError(this.handleError));
  }
  // ==================== WHATSAPP REMINDER ====================
  /**
   * ✅ Send payment reminder
   */
  sendPaymentReminder(studentId, data) {
    console.log("\u{1F4F1} [STUDENT SERVICE] Sending reminder:", studentId);
    return this.http.post(`${this.apiUrl}/${studentId}/send-reminder`, data).pipe(tap((response) => {
      console.log("\u2705 Reminder sent:", response);
    }), map((response) => {
      if (!response.success) {
        throw new Error(response.message || "Failed to send reminder");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  // ==================== HELPERS ====================
  /**
   * ✅ Trigger refresh untuk subscribers
   */
  triggerRefresh() {
    console.log("\u{1F504} [STUDENT SERVICE] Triggering refresh");
    this.refreshSubject.next();
  }
  /**
   * ✅ Handle HTTP errors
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
    console.error("\u274C [STUDENT SERVICE] Error:", errorMessage);
    return throwError(() => new Error(errorMessage));
  }
  static \u0275fac = function StudentService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StudentService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StudentService, factory: _StudentService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  StudentService
};
//# sourceMappingURL=chunk-6XUXPM4U.mjs.map
