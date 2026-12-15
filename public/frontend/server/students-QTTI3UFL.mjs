import './polyfills.server.mjs';
import {
  StudentService
} from "./chunk-TSJJPPGY.mjs";
import {
  ClassProgramService
} from "./chunk-URQVVS2E.mjs";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-FNHUZCY4.mjs";
import {
  environment
} from "./chunk-KQ3QWXIY.mjs";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DatePipe,
  DecimalPipe,
  HttpClient,
  Injectable,
  NgClass,
  NgForOf,
  NgIf,
  Subject,
  catchError,
  debounceTime,
  distinctUntilChanged,
  finalize,
  map,
  setClassMetadata,
  takeUntil,
  tap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵinterpolate,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction3,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SXWFXYSN.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/services/payment.service.ts
var PaymentService = class _PaymentService {
  http;
  apiUrl = `${environment.apiUrl}/payments`;
  constructor(http) {
    this.http = http;
  }
  // ==================== GET PAYMENTS ====================
  /**
   * ✅ Get all payments
   */
  getAllPayments(query) {
    console.log("\u{1F4E5} Getting all payments with query:", query);
    return this.http.get(`${this.apiUrl}`, { params: query }).pipe(tap((response) => console.log("\u2705 Payments loaded:", response.data?.length)), map((response) => response.success && response.data ? response.data : []), catchError(this.handleError));
  }
  /**
   * ✅ Get payments by student ID
   */
  getPaymentsByStudentId(studentId) {
    console.log("\u{1F4B3} Getting payments for student:", studentId);
    return this.http.get(`${this.apiUrl}?studentId=${studentId}`).pipe(tap((response) => {
      console.log("\u2705 Student payments loaded:", response.data?.length);
    }), map((response) => {
      if (!response.success || !response.data) {
        return [];
      }
      return response.data.sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime());
    }), catchError((error) => {
      console.error("\u274C Error getting student payments:", error);
      return throwError(() => new Error("Failed to get student payments"));
    }));
  }
  /**
   * ✅ Get payments for month
   */
  getPaymentsByMonth(year, month) {
    console.log(`\u{1F4C5} Getting payments for ${year}-${month}`);
    return this.http.get(`${this.apiUrl}`, {
      params: {
        year: year.toString(),
        month: month.toString()
      }
    }).pipe(map((response) => response.success && response.data ? response.data : []), catchError(this.handleError));
  }
  // ==================== GET STATISTICS ====================
  /**
   * ✅ Get payment statistics
   */
  getPaymentStats() {
    console.log("\u{1F4CA} Getting payment statistics");
    return this.http.get(`${this.apiUrl}/stats`).pipe(tap((response) => console.log("\u2705 Stats loaded:", response.data)), map((response) => {
      if (!response.success || !response.data) {
        throw new Error("Failed to get payment stats");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  /**
   * ✅ Get monthly revenue
   */
  getMonthlyRevenue(year, month) {
    console.log(`\u{1F4B0} Getting revenue for ${year}-${month}`);
    return this.http.get(`${this.apiUrl}/revenue/${year}/${month}`).pipe(tap((response) => console.log("\u2705 Revenue loaded:", response.data)), map((response) => {
      if (!response.success || !response.data) {
        throw new Error("Failed to get monthly revenue");
      }
      return response.data;
    }), catchError(this.handleError));
  }
  // ==================== CREATE PAYMENT ====================
  /**
   * ✅ Add new payment
   */
  addPayment(paymentData) {
    console.log("\u{1F4B3} Adding new payment:", paymentData);
    return this.http.post(`${this.apiUrl}`, paymentData).pipe(tap((response) => console.log("\u2705 PaymentRecord added:", response.data)), map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to add payment");
      }
      return response.data;
    }), catchError((error) => {
      console.error("\u274C Error adding payment:", error);
      return this.handleError(error);
    }));
  }
  /**
   * ✅ Create payment (alias untuk addPayment)
   */
  createPayment(paymentData) {
    return this.addPayment(paymentData);
  }
  // ==================== UPDATE PAYMENT ====================
  /**
   * ✅ Update payment
   */
  updatePayment(paymentId, paymentData) {
    console.log("\u270F\uFE0F Updating payment:", paymentId);
    return this.http.put(`${this.apiUrl}/${paymentId}`, paymentData).pipe(tap((response) => console.log("\u2705 PaymentRecord updated:", response.data)), map((response) => {
      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to update payment");
      }
      return response.data;
    }), catchError((error) => {
      console.error("\u274C Error updating payment:", error);
      return this.handleError(error);
    }));
  }
  // ==================== DELETE PAYMENT ====================
  /**
   * ✅ Delete payment
   */
  deletePayment(paymentId) {
    console.log("\u{1F5D1}\uFE0F Deleting payment:", paymentId);
    return this.http.delete(`${this.apiUrl}/${paymentId}`).pipe(tap(() => console.log("\u2705 PaymentRecord deleted")), map(() => void 0), catchError((error) => {
      console.error("\u274C Error deleting payment:", error);
      return this.handleError(error);
    }));
  }
  // ==================== ERROR HANDLING ====================
  /**
   * ✅ Handle HTTP errors
   */
  handleError(error) {
    let errorMessage = "An error occurred";
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      console.error(`Backend returned code ${error.status}`);
      console.error(`Body:`, error.error);
      if (error.status === 0) {
        errorMessage = "Unable to connect to server. Please check if the backend is running.";
      } else if (error.error && error.error.message) {
        errorMessage = error.error.message;
      } else if (error.error && error.error.error) {
        errorMessage = error.error.error;
      } else {
        errorMessage = `Server Error: ${error.status} - ${error.statusText}`;
      }
    }
    console.error("\u274C HTTP Error:", errorMessage);
    return throwError(() => new Error(errorMessage));
  }
  static \u0275fac = function PaymentService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaymentService, factory: _PaymentService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaymentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/pages/sidebar/students/students.ts
var _c0 = (a0, a1, a2) => ({ "badge-success": a0, "badge-warning": a1, "badge-danger": a2 });
function Students_option_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prog_r1 = ctx.$implicit;
    \u0275\u0275property("value", prog_r1.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(prog_r1.label);
  }
}
function Students_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "div", 31);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat data siswa...");
    \u0275\u0275elementEnd()();
  }
}
function Students_div_60_tr_22_img_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 59);
    \u0275\u0275listener("click", function Students_div_60_tr_22_img_5_Template_img_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const student_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.viewDetails(student_r4));
    })("error", function Students_div_60_tr_22_img_5_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.onImageError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const student_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275property("alt", \u0275\u0275interpolate(student_r4.fullName))("src", ctx_r4.getPhotoUrl(student_r4.photo), \u0275\u0275sanitizeUrl);
  }
}
function Students_div_60_tr_22_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275text(1, "\u{1F464}");
    \u0275\u0275elementEnd();
  }
}
function Students_div_60_tr_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 44)(1, "td", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 36)(4, "div", 45);
    \u0275\u0275template(5, Students_div_60_tr_22_img_5_Template, 1, 3, "img", 46)(6, Students_div_60_tr_22_ng_template_6_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 37)(9, "span", 47);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 38)(12, "code", 48);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 39)(15, "span", 49);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 40)(18, "div", 50)(19, "span", 51);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 52);
    \u0275\u0275text(22, "sesi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "td", 41)(24, "span", 53);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "td", 42)(27, "div", 54)(28, "button", 55);
    \u0275\u0275listener("click", function Students_div_60_tr_22_Template_button_click_28_listener() {
      const student_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.viewDetails(student_r4));
    });
    \u0275\u0275text(29, " \u{1F441}\uFE0F ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 56);
    \u0275\u0275listener("click", function Students_div_60_tr_22_Template_button_click_30_listener() {
      const student_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.viewPaymentHistory(student_r4));
    });
    \u0275\u0275text(31, " \u{1F4B3} ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 57);
    \u0275\u0275listener("click", function Students_div_60_tr_22_Template_button_click_32_listener() {
      const student_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.openModal(student_r4));
    });
    \u0275\u0275text(33, " \u270F\uFE0F ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 58);
    \u0275\u0275listener("click", function Students_div_60_tr_22_Template_button_click_34_listener() {
      const student_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.deleteStudent(student_r4));
    });
    \u0275\u0275text(35, " \u{1F5D1}\uFE0F ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const student_r4 = ctx.$implicit;
    const i_r6 = ctx.index;
    const noPhotoTable_r7 = \u0275\u0275reference(7);
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r4.currentPage - 1) * ctx_r4.itemsPerPage + i_r6 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", student_r4.photo)("ngIfElse", noPhotoTable_r7);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(student_r4.fullName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(student_r4.studentId);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r4.getPaymentStatusBadgeClass(student_r4.paymentStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", student_r4.paymentStatus, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r4.getTrainingCount(student_r4._id || student_r4.studentId));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", student_r4.sessions, " Sesi ");
  }
}
function Students_div_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "table", 34)(3, "thead")(4, "tr")(5, "th", 35);
    \u0275\u0275text(6, "No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 36);
    \u0275\u0275text(8, "Foto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 37);
    \u0275\u0275text(10, "Nama Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 38);
    \u0275\u0275text(12, "ID Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 39);
    \u0275\u0275text(14, "Status Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 40);
    \u0275\u0275text(16, "Latihan (Bulan Ini)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 41);
    \u0275\u0275text(18, " Kuota Sesi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 42);
    \u0275\u0275text(20, "Aksi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "tbody");
    \u0275\u0275template(22, Students_div_60_tr_22_Template, 36, 9, "tr", 43);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(22);
    \u0275\u0275property("ngForOf", ctx_r4.getPaginatedStudents())("ngForTrackBy", ctx_r4.trackByStudentId);
  }
}
function Students_div_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 62);
    \u0275\u0275text(2, "\u{1F4ED}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Tidak ada siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Mulai dengan menambahkan siswa baru");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 5);
    \u0275\u0275listener("click", function Students_div_61_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.openModal());
    });
    \u0275\u0275text(8, "\u2795 Tambah Siswa");
    \u0275\u0275elementEnd()();
  }
}
function Students_div_62_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 67);
    \u0275\u0275listener("click", function Students_div_62_button_4_Template_button_click_0_listener() {
      const page_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.changePage(page_r11));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r11 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", page_r11 === ctx_r4.currentPage);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", page_r11, " ");
  }
}
function Students_div_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63)(1, "button", 64);
    \u0275\u0275listener("click", function Students_div_62_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.changePage(ctx_r4.currentPage - 1));
    });
    \u0275\u0275text(2, " \u2190 Sebelumnya ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 65);
    \u0275\u0275template(4, Students_div_62_button_4_Template, 2, 3, "button", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 64);
    \u0275\u0275listener("click", function Students_div_62_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.changePage(ctx_r4.currentPage + 1));
    });
    \u0275\u0275text(6, " Selanjutnya \u2192 ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r4.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r4.getPageNumbers());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r4.currentPage === ctx_r4.totalPages);
  }
}
function Students_div_63_img_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 119);
    \u0275\u0275listener("error", function Students_div_63_img_11_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.onImageError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275property("alt", \u0275\u0275interpolate(ctx_r4.studentForm.fullName || "Foto Siswa"))("src", ctx_r4.photoPreview || ctx_r4.getPhotoUrl(ctx_r4.studentForm.photo || void 0), \u0275\u0275sanitizeUrl);
  }
}
function Students_div_63_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 120)(1, "span", 121);
    \u0275\u0275text(2, "\u{1F4F7}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Tambah Foto Siswa");
    \u0275\u0275elementEnd()();
  }
}
function Students_div_63_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 122);
    \u0275\u0275listener("click", function Students_div_63_button_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.clearPhotoPreview());
    });
    \u0275\u0275text(1, " \u{1F5D1}\uFE0F Hapus Foto ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r4.isLoading);
  }
}
function Students_div_63_small_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Umur: ", ctx_r4.calculateAge(ctx_r4.studentForm.dateOfBirth), " tahun ");
  }
}
function Students_div_63_option_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prog_r15 = ctx.$implicit;
    \u0275\u0275property("value", prog_r15.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prog_r15.label, " ");
  }
}
function Students_div_63_option_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r16 = ctx.$implicit;
    \u0275\u0275property("value", cat_r16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r16, " ");
  }
}
function Students_div_63_option_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r17 = ctx.$implicit;
    \u0275\u0275property("value", day_r17);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", day_r17, " ");
  }
}
function Students_div_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275listener("click", function Students_div_63_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 69);
    \u0275\u0275listener("click", function Students_div_63_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 70)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 71);
    \u0275\u0275listener("click", function Students_div_63_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeModal());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 72)(8, "div", 73)(9, "div", 74)(10, "div", 75);
    \u0275\u0275template(11, Students_div_63_img_11_Template, 1, 3, "img", 76)(12, Students_div_63_div_12_Template, 5, 0, "div", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 78)(14, "label", 79)(15, "span");
    \u0275\u0275text(16, "\u{1F4E4} Pilih Foto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 80);
    \u0275\u0275listener("change", function Students_div_63_Template_input_change_17_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onPhotoSelected($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, Students_div_63_button_18_Template, 2, 1, "button", 81);
    \u0275\u0275elementStart(19, "p", 82);
    \u0275\u0275text(20, "\u{1F4A1} Format: JPG, PNG, WebP | Max: 5MB (Auto Compress)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "form", 83)(22, "div", 84)(23, "div", 85)(24, "label");
    \u0275\u0275text(25, "Nama Lengkap *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "input", 86);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.fullName, $event) || (ctx_r4.studentForm.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 85)(28, "label", 87);
    \u0275\u0275text(29, "Nama Panggilan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "input", 88);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_input_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.shortName, $event) || (ctx_r4.studentForm.shortName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 85)(32, "label");
    \u0275\u0275text(33, "Tanggal Lahir *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "input", 89);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_input_ngModelChange_34_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.dateOfBirth, $event) || (ctx_r4.studentForm.dateOfBirth = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(35, Students_div_63_small_35_Template, 2, 1, "small", 90);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 84)(37, "div", 85)(38, "label");
    \u0275\u0275text(39, "Jenis Kelamin *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "select", 91);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_select_ngModelChange_40_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.gender, $event) || (ctx_r4.studentForm.gender = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(41, "option", 92);
    \u0275\u0275text(42, "Laki-laki");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "option", 93);
    \u0275\u0275text(44, "Perempuan");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "div", 85)(46, "label");
    \u0275\u0275text(47, "No. Telepon/WhatsApp *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 94);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_input_ngModelChange_48_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.phone, $event) || (ctx_r4.studentForm.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 84)(50, "div", 85)(51, "label");
    \u0275\u0275text(52, "Nama Orang Tua/Wali *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "input", 95);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_input_ngModelChange_53_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.parentName, $event) || (ctx_r4.studentForm.parentName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 85)(55, "label");
    \u0275\u0275text(56, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "input", 96);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_input_ngModelChange_57_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.email, $event) || (ctx_r4.studentForm.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(58, "div", 97)(59, "label");
    \u0275\u0275text(60, "Alamat Lengkap *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "textarea", 98);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_textarea_ngModelChange_61_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.address, $event) || (ctx_r4.studentForm.address = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 84)(63, "div", 85)(64, "label");
    \u0275\u0275text(65, "Tipe Program *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "select", 99);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_select_ngModelChange_66_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.programType, $event) || (ctx_r4.studentForm.programType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function Students_div_63_Template_select_change_66_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onProgramTypeChange());
    });
    \u0275\u0275template(67, Students_div_63_option_67_Template, 2, 2, "option", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 85)(69, "label");
    \u0275\u0275text(70, "Kategori Program *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "select", 100);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_select_ngModelChange_71_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.programCategory, $event) || (ctx_r4.studentForm.programCategory = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(72, Students_div_63_option_72_Template, 2, 2, "option", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(73, "div", 84)(74, "div", 85)(75, "label");
    \u0275\u0275text(76, "Hari Latihan *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "select", 101);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_select_ngModelChange_77_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.trainingDay, $event) || (ctx_r4.studentForm.trainingDay = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(78, Students_div_63_option_78_Template, 2, 2, "option", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(79, "div", 85)(80, "label");
    \u0275\u0275text(81, "Lokasi Kolam *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "input", 102);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_input_ngModelChange_82_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.poolLocation, $event) || (ctx_r4.studentForm.poolLocation = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(83, "div", 84)(84, "div", 85)(85, "label");
    \u0275\u0275text(86, "\u{1F3CA} Jumlah Sesi Latihan/Bulan *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "input", 103);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_input_ngModelChange_87_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.sessions, $event) || (ctx_r4.studentForm.sessions = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "small", 104);
    \u0275\u0275text(89, " \u2705 Masukkan jumlah sesi yang direncanakan per bulan (min: 1, max: 100) ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(90, "div", 85)(91, "label");
    \u0275\u0275text(92, "Status Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "select", 105);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_select_ngModelChange_93_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.paymentStatus, $event) || (ctx_r4.studentForm.paymentStatus = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(94, "option", 19);
    \u0275\u0275text(95, "\u2705 Lunas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "option", 20);
    \u0275\u0275text(97, "\u23F3 Cicilan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "option", 21);
    \u0275\u0275text(99, "\u274C Belum Bayar");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(100, "div", 85)(101, "label");
    \u0275\u0275text(102, "Dapatkan Info Dari");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "select", 106);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_select_ngModelChange_103_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.knownFrom, $event) || (ctx_r4.studentForm.knownFrom = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(104, "option", 107);
    \u0275\u0275text(105, "\u{1F4F1} Instagram");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "option", 108);
    \u0275\u0275text(107, "\u{1F3B5} TikTok");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "option", 109);
    \u0275\u0275text(109, "f Facebook");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "option", 110);
    \u0275\u0275text(111, "\u{1F4AC} WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(112, "option", 111);
    \u0275\u0275text(113, "\u{1F465} Teman/Keluarga");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(114, "option", 112);
    \u0275\u0275text(115, "\u{1F50D} Google");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "option", 113);
    \u0275\u0275text(117, "Lainnya");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(118, "div", 84)(119, "div", 85)(120, "label");
    \u0275\u0275text(121, "Kondisi Kesehatan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(122, "textarea", 114);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_textarea_ngModelChange_122_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.healthCondition, $event) || (ctx_r4.studentForm.healthCondition = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(123, "div", 85)(124, "label");
    \u0275\u0275text(125, "Alergi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(126, "textarea", 115);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_63_Template_textarea_ngModelChange_126_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.studentForm.allergies, $event) || (ctx_r4.studentForm.allergies = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(127, "div", 116)(128, "button", 117);
    \u0275\u0275listener("click", function Students_div_63_Template_button_click_128_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeModal());
    });
    \u0275\u0275text(129, "Batal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(130, "button", 118);
    \u0275\u0275listener("click", function Students_div_63_Template_button_click_130_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.saveStudent());
    });
    \u0275\u0275text(131);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r4.isEditMode ? "\u270F\uFE0F Edit Siswa" : "\u2728 Tambah Siswa Baru");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r4.photoPreview || ctx_r4.studentForm.photo);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r4.photoPreview && !ctx_r4.studentForm.photo);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r4.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.photoPreview || ctx_r4.studentForm.photo);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.fullName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.shortName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.dateOfBirth);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.studentForm.dateOfBirth);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.gender);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.phone);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.parentName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.email);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.address);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.programType);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r4.getProgramTypesForForm());
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.programCategory);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r4.getCategoriesForForm());
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.trainingDay);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r4.trainingDays);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.poolLocation);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.sessions);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.paymentStatus);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.knownFrom);
    \u0275\u0275advance(19);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.healthCondition);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.studentForm.allergies);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r4.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r4.isLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.isLoading ? "\u23F3 Menyimpan..." : "\u2713 Simpan", " ");
  }
}
function Students_div_64_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 136)(1, "div", 137)(2, "img", 138);
    \u0275\u0275listener("error", function Students_div_64_div_8_Template_img_error_2_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.onImageError($event));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("alt", \u0275\u0275interpolate(ctx_r4.selectedStudent.fullName))("src", ctx_r4.getPhotoUrl(ctx_r4.selectedStudent.photo), \u0275\u0275sanitizeUrl);
  }
}
function Students_div_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275listener("click", function Students_div_64_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeDetails());
    });
    \u0275\u0275elementStart(1, "div", 123);
    \u0275\u0275listener("click", function Students_div_64_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r18);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 70)(3, "h2");
    \u0275\u0275text(4, "\u{1F4CB} Detail Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 71);
    \u0275\u0275listener("click", function Students_div_64_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeDetails());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 124);
    \u0275\u0275template(8, Students_div_64_div_8_Template, 3, 3, "div", 125);
    \u0275\u0275elementStart(9, "div", 126)(10, "div", 127)(11, "span", 128);
    \u0275\u0275text(12, "Nama");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 129);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 127)(16, "span", 128);
    \u0275\u0275text(17, "ID Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 129);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 127)(21, "span", 128);
    \u0275\u0275text(22, "Jenis Kelamin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 129);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 127)(26, "span", 128);
    \u0275\u0275text(27, "Umur");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 129);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 127)(31, "span", 128);
    \u0275\u0275text(32, "Telepon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "span", 129);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 127)(36, "span", 128);
    \u0275\u0275text(37, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "span", 129);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 127)(41, "span", 128);
    \u0275\u0275text(42, "Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span", 129);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 127)(46, "span", 128);
    \u0275\u0275text(47, "Hari Latihan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 129);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 127)(51, "span", 128);
    \u0275\u0275text(52, "Jumlah Latihan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 129);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "div", 127)(56, "span", 128);
    \u0275\u0275text(57, "Status Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "span", 130);
    \u0275\u0275text(59);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "div", 127)(61, "span", 128);
    \u0275\u0275text(62, "Latihan Bulan Ini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "span", 131);
    \u0275\u0275text(64);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(65, "div", 116)(66, "button", 132);
    \u0275\u0275listener("click", function Students_div_64_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeDetails());
    });
    \u0275\u0275text(67, "Tutup");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "button", 133);
    \u0275\u0275listener("click", function Students_div_64_Template_button_click_68_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r4 = \u0275\u0275nextContext();
      ctx_r4.viewPaymentHistory(ctx_r4.selectedStudent);
      return \u0275\u0275resetView(ctx_r4.closeDetails());
    });
    \u0275\u0275text(69, " \u{1F4B3} Riwayat Pembayaran ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "button", 134);
    \u0275\u0275listener("click", function Students_div_64_Template_button_click_70_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r4 = \u0275\u0275nextContext();
      ctx_r4.openResetCounterModal(ctx_r4.selectedStudent);
      return \u0275\u0275resetView(ctx_r4.closeDetails());
    });
    \u0275\u0275text(71, " \u{1F504} Reset Latihan ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "button", 135);
    \u0275\u0275listener("click", function Students_div_64_Template_button_click_72_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r4 = \u0275\u0275nextContext();
      ctx_r4.openModal(ctx_r4.selectedStudent);
      return \u0275\u0275resetView(ctx_r4.closeDetails());
    });
    \u0275\u0275text(73, "\u270F\uFE0F Edit");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", ctx_r4.selectedStudent == null ? null : ctx_r4.selectedStudent.photo);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r4.selectedStudent.fullName);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r4.selectedStudent.studentId);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r4.selectedStudent.gender);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r4.calculateAge(ctx_r4.selectedStudent.dateOfBirth), " tahun");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r4.selectedStudent.phone);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r4.selectedStudent.email || "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r4.selectedStudent.programCategory);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r4.selectedStudent.trainingDay);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r4.selectedStudent.sessions);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r4.getPaymentStatusBadgeClass(ctx_r4.selectedStudent.paymentStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.selectedStudent.paymentStatus, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r4.getTrainingCount(ctx_r4.selectedStudent._id || ctx_r4.selectedStudent.studentId), " sesi");
  }
}
function Students_div_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275listener("click", function Students_div_65_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeResetCounterModal());
    });
    \u0275\u0275elementStart(1, "div", 139);
    \u0275\u0275listener("click", function Students_div_65_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r20);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 70)(3, "h2");
    \u0275\u0275text(4, "\u{1F504} Reset Jumlah Latihan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 71);
    \u0275\u0275listener("click", function Students_div_65_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeResetCounterModal());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 72)(8, "div", 140)(9, "div", 141)(10, "h3");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 142);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 143)(15, "div", 144)(16, "span", 145);
    \u0275\u0275text(17, "\u{1F3CA}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 146)(19, "span", 147);
    \u0275\u0275text(20, "Jumlah Latihan Bulan Ini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 148);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(23, "div", 149)(24, "h4");
    \u0275\u0275text(25, "\u26A0\uFE0F Perhatian!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p");
    \u0275\u0275text(27, " Ketika Anda mereset, jumlah latihan untuk bulan ini akan dikosongkan dan direset ke 0. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p")(29, "strong");
    \u0275\u0275text(30, "Tindakan ini tidak dapat dibatalkan.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 150)(32, "label", 151)(33, "input", 152);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_65_Template_input_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.resetCounterForm.confirmReset, $event) || (ctx_r4.resetCounterForm.confirmReset = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35, "Saya setuju untuk mereset jumlah latihan siswa ini");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(36, "div", 116)(37, "button", 117);
    \u0275\u0275listener("click", function Students_div_65_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeResetCounterModal());
    });
    \u0275\u0275text(38, " Batal ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "button", 153);
    \u0275\u0275listener("click", function Students_div_65_Template_button_click_39_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.resetTrainingCount());
    });
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r4.resetCounterForm.studentName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r4.resetCounterForm.studentId);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r4.resetCounterForm.currentCount);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.resetCounterForm.confirmReset);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r4.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r4.isLoading || !ctx_r4.resetCounterForm.confirmReset);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.isLoading ? "\u23F3 Mereset..." : "\u{1F504} Reset Sekarang", " ");
  }
}
function Students_div_66_span_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2795 Tambah Pembayaran");
    \u0275\u0275elementEnd();
  }
}
function Students_div_66_span_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u23F3 Menyimpan...");
    \u0275\u0275elementEnd();
  }
}
function Students_div_66_div_91_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 199)(1, "td", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 194)(4, "span", 200);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td", 195)(8, "span", 201);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 196)(11, "span", 202);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "td", 197)(15, "span", 203);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td", 42)(18, "button", 204);
    \u0275\u0275listener("click", function Students_div_66_div_91_tr_17_Template_button_click_18_listener() {
      const payment_r23 = \u0275\u0275restoreView(_r22).$implicit;
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.deletePayment(payment_r23._id));
    });
    \u0275\u0275text(19, " \u{1F5D1}\uFE0F ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const payment_r23 = ctx.$implicit;
    const i_r24 = ctx.index;
    const ctx_r4 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r24 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 7, payment_r23.paymentDate, "dd/MM/yyyy"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", ctx_r4.getPaymentMethodIcon(payment_r23.paymentMethod), " ", payment_r23.paymentMethod, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Rp ", \u0275\u0275pipeBind2(13, 10, payment_r23.amount, "0.0-0"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(payment_r23.notes || "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r4.isLoading);
  }
}
function Students_div_66_div_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 192)(1, "table", 193)(2, "thead")(3, "tr")(4, "th", 35);
    \u0275\u0275text(5, "No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 194);
    \u0275\u0275text(7, "Tanggal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 195);
    \u0275\u0275text(9, "Metode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 196);
    \u0275\u0275text(11, "Jumlah");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 197);
    \u0275\u0275text(13, "Catatan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 42);
    \u0275\u0275text(15, "Aksi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275template(17, Students_div_66_div_91_tr_17_Template, 20, 13, "tr", 198);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(17);
    \u0275\u0275property("ngForOf", ctx_r4.selectedPaymentStudent.paymentHistory);
  }
}
function Students_div_66_ng_template_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 205)(1, "div", 62);
    \u0275\u0275text(2, "\u{1F4ED}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Belum ada riwayat pembayaran");
    \u0275\u0275elementEnd()();
  }
}
function Students_div_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275listener("click", function Students_div_66_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closePaymentHistory());
    });
    \u0275\u0275elementStart(1, "div", 154);
    \u0275\u0275listener("click", function Students_div_66_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r21);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 70)(3, "div", 155)(4, "h2");
    \u0275\u0275text(5, "\u{1F4B3} Riwayat Pembayaran & Latihan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 156)(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 142);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "button", 71);
    \u0275\u0275listener("click", function Students_div_66_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closePaymentHistory());
    });
    \u0275\u0275text(12, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 157)(14, "div", 158)(15, "div", 159)(16, "span", 160);
    \u0275\u0275text(17, "\u{1F4C5}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 161)(19, "span", 162);
    \u0275\u0275text(20, "Pembayaran Terakhir");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 163);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 159)(24, "span", 160);
    \u0275\u0275text(25, "\u{1F3CA}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 161)(27, "span", 162);
    \u0275\u0275text(28, "Latihan Bulan Ini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 163);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 159)(32, "span", 160);
    \u0275\u0275text(33, "\u{1F4B0}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 161)(35, "span", 162);
    \u0275\u0275text(36, "Status Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 164);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 159)(40, "span", 160);
    \u0275\u0275text(41, "\u{1F4F1}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 161)(43, "span", 162);
    \u0275\u0275text(44, "Kontak");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "span", 163);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(47, "div", 165)(48, "button", 166);
    \u0275\u0275listener("click", function Students_div_66_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.sendWhatsAppReminder(ctx_r4.selectedPaymentStudent));
    });
    \u0275\u0275text(49, " \u{1F4AC} Kirim Pengingat WhatsApp ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "button", 167);
    \u0275\u0275listener("click", function Students_div_66_Template_button_click_50_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.copyReminderMessage(ctx_r4.selectedPaymentStudent));
    });
    \u0275\u0275text(51, " \u{1F4CB} Copy Pesan ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 168)(53, "div", 169)(54, "h3");
    \u0275\u0275text(55, "\u2795 Tambah Pembayaran Baru");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 170)(57, "div", 84)(58, "div", 85)(59, "label", 171);
    \u0275\u0275text(60, "Tanggal Pembayaran *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "input", 172);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_66_Template_input_ngModelChange_61_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.paymentForm.paymentDate, $event) || (ctx_r4.paymentForm.paymentDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(62, "div", 85)(63, "label", 173);
    \u0275\u0275text(64, "Jumlah (Rp) *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "input", 174);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_66_Template_input_ngModelChange_65_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.paymentForm.amount, $event) || (ctx_r4.paymentForm.amount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(66, "div", 84)(67, "div", 85)(68, "label", 175);
    \u0275\u0275text(69, "Metode Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "select", 176);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_66_Template_select_ngModelChange_70_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.paymentForm.paymentMethod, $event) || (ctx_r4.paymentForm.paymentMethod = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(71, "option", 177);
    \u0275\u0275text(72, "\u{1F3E6} Transfer Bank");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "option", 178);
    \u0275\u0275text(74, "\u{1F4B5} Tunai");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "option", 179);
    \u0275\u0275text(76, "\u{1F4F1} E-Wallet");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(77, "div", 85)(78, "label", 180);
    \u0275\u0275text(79, "Catatan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "input", 181);
    \u0275\u0275twoWayListener("ngModelChange", function Students_div_66_Template_input_ngModelChange_80_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.paymentForm.notes, $event) || (ctx_r4.paymentForm.notes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(81, "div", 182)(82, "button", 118);
    \u0275\u0275listener("click", function Students_div_66_Template_button_click_82_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.addPayment());
    });
    \u0275\u0275template(83, Students_div_66_span_83_Template, 2, 0, "span", 90)(84, Students_div_66_span_84_Template, 2, 0, "span", 90);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(85, "div", 183)(86, "div", 169)(87, "h3");
    \u0275\u0275text(88, "\u{1F4CB} Riwayat Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "span", 184);
    \u0275\u0275text(90);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(91, Students_div_66_div_91_Template, 18, 1, "div", 185)(92, Students_div_66_ng_template_92_Template, 5, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "div", 186)(95, "div", 187)(96, "div", 188)(97, "span", 189);
    \u0275\u0275text(98, "Total Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "span", 190);
    \u0275\u0275text(100);
    \u0275\u0275pipe(101, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(102, "div", 188)(103, "span", 189);
    \u0275\u0275text(104, "Status Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "span", 191);
    \u0275\u0275text(106);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "div", 188)(108, "span", 189);
    \u0275\u0275text(109, "Jumlah Transaksi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "span", 190);
    \u0275\u0275text(111);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(112, "div", 116)(113, "button", 132);
    \u0275\u0275listener("click", function Students_div_66_Template_button_click_113_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closePaymentHistory());
    });
    \u0275\u0275text(114, "Tutup");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noPaymentHistory_r25 = \u0275\u0275reference(93);
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r4.selectedPaymentStudent.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r4.selectedPaymentStudent.studentId, ")");
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1(" ", ctx_r4.selectedPaymentStudent.paymentHistory && ctx_r4.selectedPaymentStudent.paymentHistory.length > 0 ? ctx_r4.formatDate(ctx_r4.selectedPaymentStudent.paymentHistory[0].paymentDate) : "Belum ada pembayaran", " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("", ctx_r4.getTrainingCount(ctx_r4.selectedPaymentStudent._id), " kali");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(25, _c0, ctx_r4.selectedPaymentStudent.paymentStatus === "Lunas", ctx_r4.selectedPaymentStudent.paymentStatus === "Cicilan", ctx_r4.selectedPaymentStudent.paymentStatus === "Belum Bayar"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.selectedPaymentStudent.paymentStatus, " ");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r4.selectedPaymentStudent.phone);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r4.isLoading || !ctx_r4.selectedPaymentStudent.phone);
    \u0275\u0275advance(13);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.paymentForm.paymentDate);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.paymentForm.amount);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.paymentForm.paymentMethod);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.paymentForm.notes);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r4.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r4.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.isLoading);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", (ctx_r4.selectedPaymentStudent.paymentHistory == null ? null : ctx_r4.selectedPaymentStudent.paymentHistory.length) || 0, " transaksi");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.selectedPaymentStudent.paymentHistory && ctx_r4.selectedPaymentStudent.paymentHistory.length > 0)("ngIfElse", noPaymentHistory_r25);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("Rp ", \u0275\u0275pipeBind2(101, 22, ctx_r4.getTotalPayment(ctx_r4.selectedPaymentStudent.paymentHistory), "0.0-0"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", "badge-" + ctx_r4.getPaymentStatusBadgeClass(ctx_r4.selectedPaymentStudent.paymentStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.selectedPaymentStudent.paymentStatus, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", (ctx_r4.selectedPaymentStudent.paymentHistory == null ? null : ctx_r4.selectedPaymentStudent.paymentHistory.length) || 0, " transaksi");
  }
}
function Students_div_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 206)(1, "span", 207);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", "notification-" + ctx_r4.notificationType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r4.notificationMessage);
  }
}
var Students = class _Students {
  studentService;
  paymentService;
  classProgramService;
  http;
  cdr;
  // ==================== STUDENT DATA ====================
  students = [];
  filteredStudents = [];
  selectedStudent = null;
  selectedPaymentStudent = null;
  trainingCounts = /* @__PURE__ */ new Map();
  // ✅ ALL STUDENTS (for stats calculation)
  allStudents = [];
  // ==================== PAGINATION (FROM BACKEND) ====================
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;
  totalItems = 0;
  hasNextPage = false;
  hasPrevPage = false;
  // ==================== FILTERS ====================
  searchQuery = "";
  filterPaymentStatus = "Semua";
  filterProgram = "Semua";
  filterStatus = "Aktif";
  sortBy = "createdAt";
  sortOrder = "desc";
  // ==================== PHOTO UPLOAD ====================
  selectedFile = null;
  photoPreview = null;
  photoUrlCache = /* @__PURE__ */ new Map();
  // ==================== PROGRAM OPTIONS (DINAMIS DARI ClassProgramService) ====================
  programTypes = [
    { value: "private", label: "\u{1F9D1} Private Training - 1 Siswa" },
    { value: "semiPrivate", label: "\u{1F465} Semi Private Training - 2-3 Siswa" },
    { value: "group", label: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466} Group Class - 4-5 Siswa" }
  ];
  programCategories = {
    private: ["Aquatike", "Preschool", "Beginner", "Teen & Adult", "Therapy"],
    semiPrivate: ["Aquatike", "Preschool", "Beginner", "Teen & Adult"],
    group: ["Beginner", "Teen & Adult"]
  };
  trainingDays = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu", "Fleksibel"];
  // ==================== UI STATES ====================
  isLoading = false;
  showModal = false;
  showPaymentModal = false;
  showResetCounterModal = false;
  isEditMode = false;
  // ==================== FORM ====================
  studentForm = this.initializeForm();
  // ==================== PAYMENT FORM ====================
  paymentForm = {
    paymentDate: "",
    amount: null,
    paymentMethod: "Transfer",
    notes: ""
  };
  // ==================== RESET COUNTER FORM ====================
  resetCounterForm = {
    studentId: "",
    studentName: "",
    currentCount: 0,
    confirmReset: false
  };
  // ==================== NOTIFICATIONS ====================
  showNotification = false;
  notificationMessage = "";
  notificationType = "success";
  // ==================== PAYMENT STATUS ====================
  paymentStatuses = ["Semua", "Lunas", "Belum Bayar", "Cicilan"];
  // ==================== UTILS ====================
  Math = Math;
  // ==================== SEARCH DEBOUNCE ====================
  searchSubject = new Subject();
  destroy$ = new Subject();
  constructor(studentService, paymentService, classProgramService, http, cdr) {
    this.studentService = studentService;
    this.paymentService = paymentService;
    this.classProgramService = classProgramService;
    this.http = http;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.setupSearchDebounce();
    this.loadClassPrograms();
    this.loadAllStudents();
    this.loadStudents();
    this.studentService.refresh$.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.loadAllStudents();
      this.loadStudents();
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.photoUrlCache.clear();
  }
  // ==================== SETUP SEARCH DEBOUNCE ====================
  setupSearchDebounce() {
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$)).subscribe((query) => {
      this.searchQuery = query;
      this.currentPage = 1;
      this.loadStudents();
    });
  }
  // ==================== LOAD ALL STUDENTS (FOR STATS) ====================
  loadAllStudents() {
    this.studentService.getAllStudentsSimple().pipe(takeUntil(this.destroy$)).subscribe({
      next: (students) => {
        this.allStudents = students;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error("\u274C Error loading all students:", error);
        this.allStudents = [];
        this.cdr.markForCheck();
      }
    });
  }
  // ==================== LOAD STUDENTS WITH PAGINATION ====================
  loadStudents() {
    this.isLoading = true;
    this.clearPhotoUrlCache();
    this.studentService.getStudents(this.currentPage, this.itemsPerPage, this.filterStatus, this.searchQuery, this.sortBy, this.sortOrder).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: (response) => {
        console.log("\u2705 Students response:", response);
        this.students = response.data || [];
        this.filteredStudents = this.students;
        if (response.pagination) {
          this.currentPage = response.pagination.currentPage;
          this.totalPages = response.pagination.totalPages;
          this.totalItems = response.pagination.totalItems;
          this.hasNextPage = response.pagination.hasNextPage;
          this.hasPrevPage = response.pagination.hasPrevPage;
          console.log("\u{1F4C4} Pagination:", {
            currentPage: this.currentPage,
            totalPages: this.totalPages,
            totalItems: this.totalItems
          });
        }
        this.loadTrainingCounts();
      },
      error: (error) => {
        console.error("\u274C Error loading students:", error);
        this.students = [];
        this.filteredStudents = [];
        this.showToast("Gagal memuat data siswa: " + error.message, "error");
      }
    });
  }
  // ==================== LOAD TRAINING COUNTS ====================
  loadTrainingCounts() {
    console.log("\u{1F4CA} Loading training counts...");
    this.trainingCounts.clear();
    this.students.forEach((student) => {
      if (student._id) {
        this.loadTrainingCountForStudent(student._id);
      }
    });
  }
  loadTrainingCountForStudent(studentId) {
    this.http.get(`${environment.apiUrl}/evaluations/progress/${studentId}`).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          const monthCount = response.data.totalCount || 0;
          this.trainingCounts.set(studentId, monthCount);
          this.cdr.markForCheck();
        }
      },
      error: (error) => {
        console.error(`\u274C Error getting training count for ${studentId}:`, error);
        this.trainingCounts.set(studentId, 0);
        this.cdr.markForCheck();
      }
    });
  }
  getTrainingCount(studentId) {
    return this.trainingCounts.get(studentId) || 0;
  }
  // ==================== SEARCH & FILTER ====================
  onSearch(query) {
    this.searchSubject.next(query);
  }
  onFilterStatus(status) {
    console.log("\u{1F50D} Filter status:", status);
    this.filterStatus = status;
    this.currentPage = 1;
    this.loadStudents();
  }
  onFilterChange() {
    console.log("\u{1F50D} Filter changed");
    this.currentPage = 1;
    this.loadStudents();
  }
  // ==================== PAGINATION ====================
  getPaginatedStudents() {
    return this.filteredStudents;
  }
  getPageNumbers() {
    const pages = [];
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
  changePage(page) {
    if (page < 1 || page > this.totalPages)
      return;
    console.log("\u{1F4C4} Changing page to:", page);
    this.currentPage = page;
    this.loadStudents();
  }
  changeItemsPerPage(limit) {
    console.log("\u{1F4C4} Changing items per page:", limit);
    this.itemsPerPage = limit;
    this.currentPage = 1;
    this.loadStudents();
  }
  // ==================== SORT ====================
  onSort(field) {
    if (this.sortBy === field) {
      this.sortOrder = this.sortOrder === "asc" ? "desc" : "asc";
    } else {
      this.sortBy = field;
      this.sortOrder = "asc";
    }
    console.log("\u{1F504} Sorting:", { field, order: this.sortOrder });
    this.loadStudents();
  }
  // ==================== STATISTICS (FROM allStudents) ====================
  getTotalStudents() {
    return this.allStudents.length;
  }
  getActiveStudents() {
    return this.allStudents.filter((s) => s.status === "Aktif").length;
  }
  getInactiveStudents() {
    return this.allStudents.filter((s) => s.status === "Non-Aktif").length;
  }
  getOnLeaveStudents() {
    return this.allStudents.filter((s) => s.status === "Cuti").length;
  }
  countPaymentStatus(status) {
    return this.allStudents.filter((s) => s.paymentStatus === status).length;
  }
  getPaymentStatusBadgeClass(status) {
    const classes = {
      "Lunas": "badge-success",
      "Belum Bayar": "badge-danger",
      "Cicilan": "badge-warning"
    };
    return classes[status || ""] || "badge-secondary";
  }
  // ==================== MODAL MANAGEMENT ====================
  openModal(student) {
    this.isEditMode = !!student;
    if (student) {
      this.studentForm = __spreadProps(__spreadValues({}, student), {
        shortName: student.shortName || ""
      });
      if (this.studentForm.dateOfBirth) {
        const dob = new Date(this.studentForm.dateOfBirth);
        const year = dob.getFullYear();
        const month = String(dob.getMonth() + 1).padStart(2, "0");
        const day = String(dob.getDate()).padStart(2, "0");
        this.studentForm.dateOfBirth = `${year}-${month}-${day}`;
      }
    } else {
      this.studentForm = this.initializeForm();
    }
    this.selectedFile = null;
    this.photoPreview = null;
    this.showModal = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.showModal = false;
    this.studentForm = this.initializeForm();
    this.selectedFile = null;
    this.photoPreview = null;
    this.cdr.markForCheck();
  }
  viewDetails(student) {
    this.selectedStudent = student;
    this.cdr.markForCheck();
  }
  closeDetails() {
    this.selectedStudent = null;
    this.cdr.markForCheck();
  }
  // ==================== PROGRAM MANAGEMENT ====================
  loadClassPrograms() {
    this.classProgramService.loadPublicClasses().pipe(takeUntil(this.destroy$)).subscribe((classes) => {
      const active = (classes || []).filter((c) => c.isActive);
      if (active.length === 0)
        return;
      this.programTypes = active.map((cls) => ({
        value: cls.code,
        label: `${cls.icon || "\u{1F3CA}"} ${cls.name}${cls.categoryLabel ? " - " + cls.categoryLabel : ""}`
      }));
      const catMap = {};
      active.forEach((cls) => {
        catMap[cls.code] = (cls.categories || []).filter((cat) => cat.isActive !== false).map((cat) => cat.name);
      });
      this.programCategories = catMap;
      this.cdr.markForCheck();
    });
  }
  /** Daftar tipe program untuk dropdown form (termasuk nilai lama siswa saat edit jika kelasnya sudah di-OFF) */
  getProgramTypesForForm() {
    const list = [...this.programTypes];
    const current = this.studentForm?.programType;
    if (current && !list.some((p) => p.value === current)) {
      list.push({ value: current, label: `\u{1F4C2} ${current} (Nonaktif)` });
    }
    return list;
  }
  /** Daftar kategori untuk program terpilih (termasuk kategori lama siswa saat edit jika sudah di-OFF) */
  getCategoriesForForm() {
    const currentType = this.studentForm?.programType;
    const list = [...this.programCategories[currentType] || []];
    const currentCat = this.studentForm?.programCategory;
    if (currentCat && !list.includes(currentCat)) {
      list.push(currentCat);
    }
    return list;
  }
  onProgramTypeChange() {
    const programType = this.studentForm.programType;
    const categories = this.programCategories[programType];
    if (categories && categories.length > 0) {
      this.studentForm.programCategory = categories[0];
    } else {
      this.studentForm.programCategory = "";
    }
    this.cdr.markForCheck();
  }
  // ==================== CRUD OPERATIONS ====================
  saveStudent() {
    if (!this.validateForm()) {
      this.showToast("Mohon lengkapi semua field wajib!", "warning");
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
  performCreate() {
    this.studentService.createStudent(this.studentForm).pipe(takeUntil(this.destroy$)).subscribe({
      next: (createdStudent) => {
        if (this.selectedFile && createdStudent._id) {
          this.uploadPhotoForNewStudent(createdStudent._id);
        } else {
          this.isLoading = false;
          this.showToast(`${this.studentForm.fullName} berhasil ditambahkan!`, "success");
          this.loadAllStudents();
          this.loadStudents();
          setTimeout(() => this.closeModal(), 500);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.showToast(`Gagal menambahkan: ${error.message}`, "error");
      }
    });
  }
  performUpdateOnly() {
    this.studentService.updateStudent(this.studentForm._id, this.studentForm).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.isLoading = false;
        this.showToast(`${this.studentForm.fullName} berhasil diupdate!`, "success");
        this.loadAllStudents();
        this.loadStudents();
        setTimeout(() => this.closeModal(), 500);
      },
      error: (error) => {
        this.isLoading = false;
        this.showToast(`Gagal mengupdate: ${error.message}`, "error");
      }
    });
  }
  uploadPhotoSync(studentId, callback) {
    if (!this.selectedFile) {
      callback();
      return;
    }
    this.studentService.uploadPhoto(studentId, this.selectedFile).pipe(takeUntil(this.destroy$)).subscribe({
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
  uploadPhotoForNewStudent(studentId) {
    if (!this.selectedFile) {
      this.isLoading = false;
      this.showToast(`${this.studentForm.fullName} berhasil ditambahkan!`, "success");
      this.loadAllStudents();
      this.loadStudents();
      setTimeout(() => this.closeModal(), 500);
      return;
    }
    this.studentService.uploadPhoto(studentId, this.selectedFile).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.isLoading = false;
        this.selectedFile = null;
        this.photoPreview = null;
        this.showToast(`${this.studentForm.fullName} berhasil ditambahkan dengan foto!`, "success");
        this.loadAllStudents();
        this.loadStudents();
        setTimeout(() => this.closeModal(), 500);
      },
      error: () => {
        this.isLoading = false;
        this.showToast(`${this.studentForm.fullName} ditambahkan, tapi foto gagal upload`, "warning");
        this.loadAllStudents();
        this.loadStudents();
        setTimeout(() => this.closeModal(), 500);
      }
    });
  }
  deleteStudent(student) {
    if (!confirm(`Hapus siswa ${student.fullName}?`)) {
      return;
    }
    if (!student._id)
      return;
    this.studentService.deleteStudent(student._id).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.loadAllStudents();
        this.loadStudents();
        this.showToast(`${student.fullName} berhasil dihapus!`, "success");
      },
      error: (error) => {
        this.showToast(`Gagal menghapus: ${error.message}`, "error");
      }
    });
  }
  // ==================== PAYMENT HISTORY ====================
  viewPaymentHistory(student) {
    console.log("\u{1F4B3} Opening payment history for:", student.fullName);
    this.isLoading = true;
    this.selectedPaymentStudent = __spreadValues({}, student);
    this.showPaymentModal = true;
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    this.paymentForm = {
      paymentDate: today,
      amount: null,
      paymentMethod: "Transfer",
      notes: ""
    };
    this.paymentService.getPaymentsByStudentId(student._id).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: (payments) => {
        if (this.selectedPaymentStudent) {
          this.selectedPaymentStudent.paymentHistory = payments;
        }
      },
      error: () => {
        if (this.selectedPaymentStudent) {
          this.selectedPaymentStudent.paymentHistory = [];
        }
        this.showToast("Gagal memuat riwayat pembayaran", "error");
      }
    });
  }
  closePaymentHistory() {
    this.showPaymentModal = false;
    this.selectedPaymentStudent = null;
    this.resetPaymentForm();
    this.cdr.markForCheck();
  }
  resetPaymentForm() {
    this.paymentForm = {
      paymentDate: "",
      amount: null,
      paymentMethod: "Transfer",
      notes: ""
    };
  }
  // ==================== PAYMENT OPERATIONS ====================
  addPayment() {
    if (!this.paymentForm.paymentDate) {
      this.showToast("Tanggal pembayaran harus diisi", "warning");
      return;
    }
    if (!this.paymentForm.amount || this.paymentForm.amount <= 0) {
      this.showToast("Jumlah pembayaran harus lebih dari 0", "warning");
      return;
    }
    if (!this.selectedPaymentStudent?._id) {
      this.showToast("Data siswa tidak valid", "error");
      return;
    }
    this.isLoading = true;
    const paymentData = {
      studentId: this.selectedPaymentStudent._id,
      amount: this.paymentForm.amount,
      paymentDate: this.paymentForm.paymentDate,
      method: this.paymentForm.paymentMethod === "E-Wallet" ? "E-Wallet" : this.paymentForm.paymentMethod === "Tunai" ? "Cash" : "Transfer",
      notes: this.paymentForm.notes || ""
    };
    this.paymentService.addPayment(paymentData).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: () => {
        this.showToast("Pembayaran berhasil dicatat", "success");
        this.reloadPaymentHistory();
        const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        this.paymentForm = {
          paymentDate: today,
          amount: null,
          paymentMethod: "Transfer",
          notes: ""
        };
      },
      error: (error) => {
        this.showToast(`Gagal mencatat pembayaran: ${error.message}`, "error");
      }
    });
  }
  reloadPaymentHistory() {
    if (!this.selectedPaymentStudent?._id)
      return;
    this.paymentService.getPaymentsByStudentId(this.selectedPaymentStudent._id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (payments) => {
        if (this.selectedPaymentStudent) {
          this.selectedPaymentStudent.paymentHistory = payments;
          this.cdr.markForCheck();
        }
      }
    });
  }
  deletePayment(paymentId) {
    if (!paymentId) {
      this.showToast("ID pembayaran tidak valid", "error");
      return;
    }
    if (!confirm("Apakah Anda yakin ingin menghapus pembayaran ini?")) {
      return;
    }
    this.isLoading = true;
    this.paymentService.deletePayment(paymentId).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: () => {
        this.showToast("Pembayaran berhasil dihapus", "success");
        this.reloadPaymentHistory();
      },
      error: (error) => {
        this.showToast(`Gagal menghapus pembayaran: ${error.message}`, "error");
      }
    });
  }
  getTotalPayment(paymentHistory) {
    if (!paymentHistory || paymentHistory.length === 0) {
      return 0;
    }
    return paymentHistory.reduce((total, payment) => total + (payment.amount || 0), 0);
  }
  getPaymentMethodIcon(method) {
    const icons = {
      "Transfer": "\u{1F3E6}",
      "Tunai": "\u{1F4B5}",
      "Cash": "\u{1F4B5}",
      "E-Wallet": "\u{1F4F1}"
    };
    return icons[method] || "\u{1F4B3}";
  }
  // ==================== RESET COUNTER ====================
  openResetCounterModal(student) {
    const currentCount = this.getTrainingCount(student._id);
    this.resetCounterForm = {
      studentId: student._id || "",
      studentName: student.fullName,
      currentCount,
      confirmReset: false
    };
    this.showResetCounterModal = true;
    this.cdr.markForCheck();
  }
  closeResetCounterModal() {
    this.showResetCounterModal = false;
    this.resetCounterForm = {
      studentId: "",
      studentName: "",
      currentCount: 0,
      confirmReset: false
    };
    this.cdr.markForCheck();
  }
  resetTrainingCount() {
    if (!this.resetCounterForm.confirmReset) {
      this.showToast("Mohon centang konfirmasi terlebih dahulu", "warning");
      return;
    }
    if (!this.resetCounterForm.studentId) {
      this.showToast("Data siswa tidak valid", "error");
      return;
    }
    if (!confirm(`Apakah Anda yakin ingin mereset jumlah latihan untuk ${this.resetCounterForm.studentName}?`)) {
      return;
    }
    this.isLoading = true;
    this.http.post(`${environment.apiUrl}/evaluations/reset/${this.resetCounterForm.studentId}`, {}).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: (response) => {
        this.showToast(`\u2705 Jumlah latihan untuk ${this.resetCounterForm.studentName} berhasil direset! (${response.data.deletedCount} training dihapus)`, "success");
        this.resetCounterForm.confirmReset = false;
        this.closeResetCounterModal();
        setTimeout(() => this.loadStudents(), 500);
      },
      error: (error) => {
        const errorMsg = error.error?.message || error.message || "Unknown error";
        this.showToast(`\u274C Gagal mereset: ${errorMsg}`, "error");
      }
    });
  }
  // ==================== PHOTO MANAGEMENT ====================
  clearPhotoUrlCache() {
    this.photoUrlCache.clear();
  }
  onPhotoSelected(event) {
    const file = event.target.files?.[0];
    if (!file)
      return;
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      this.showToast("Format foto harus JPG, PNG, atau WebP", "error");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.showToast("Ukuran foto maksimal 5MB", "error");
      event.target.value = "";
      return;
    }
    this.compressImage(file, (compressedFile) => {
      this.selectedFile = compressedFile;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.photoPreview = e.target.result;
        this.cdr.markForCheck();
      };
      reader.readAsDataURL(compressedFile);
    });
  }
  clearPhotoPreview() {
    this.photoPreview = null;
    this.selectedFile = null;
    this.cdr.markForCheck();
  }
  compressImage(file, callback) {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
        const MAX_WIDTH = 1200, MAX_HEIGHT = 1200;
        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round(height * MAX_WIDTH / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round(width * MAX_HEIGHT / height);
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => {
          if (!blob)
            return;
          const compressedFile = new File([blob], file.name, {
            type: file.type,
            lastModified: Date.now()
          });
          callback(compressedFile);
        }, file.type, 0.7);
      };
    };
  }
  getPhotoUrl(photoPath) {
    if (!photoPath || photoPath.trim() === "") {
      return "assets/images/avatar.png";
    }
    if (this.photoUrlCache.has(photoPath)) {
      return this.photoUrlCache.get(photoPath);
    }
    let url;
    if (photoPath.startsWith("http") || photoPath.startsWith("https") || photoPath.startsWith("data:")) {
      url = photoPath;
    } else if (photoPath.startsWith("/uploads") || photoPath.startsWith("uploads")) {
      const baseUrl = environment.apiUrl.replace("/api", "");
      url = `${baseUrl}${photoPath.startsWith("/") ? "" : "/"}${photoPath}`;
    } else {
      url = "assets/images/avatar.png";
    }
    this.photoUrlCache.set(photoPath, url);
    return url;
  }
  onImageError(event) {
    event.target.src = "assets/images/avatar.png";
    event.target.onerror = null;
    const src = event.target.dataset.originalSrc;
    if (src) {
      this.photoUrlCache.delete(src);
    }
  }
  deletePhoto(student) {
    if (!confirm("Hapus foto siswa ini?"))
      return;
    if (!student._id) {
      this.showToast("ID siswa tidak valid", "error");
      return;
    }
    this.isLoading = true;
    this.studentService.deletePhoto(student._id).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.isLoading = false;
        if (this.studentForm._id === student._id) {
          this.studentForm.photo = void 0;
          this.photoPreview = null;
        }
        this.loadStudents();
        this.showToast("\u2705 Foto berhasil dihapus!", "success");
      },
      error: (error) => {
        this.isLoading = false;
        this.showToast(`Gagal hapus foto: ${error.message}`, "error");
      }
    });
  }
  // ==================== WHATSAPP REMINDER ====================
  sendWhatsAppReminder(student) {
    if (!student.phone) {
      this.showToast("Nomor telepon siswa tidak tersedia", "error");
      return;
    }
    this.paymentService.getPaymentsByStudentId(student._id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (payments) => {
        const lastPayment = payments && payments.length > 0 ? payments[0] : null;
        const lastPaymentDate = lastPayment ? this.formatDate(lastPayment.paymentDate) : "Belum ada pembayaran";
        const trainingCount = this.getTrainingCount(student._id);
        const message = this.buildReminderMessage(student, lastPaymentDate, trainingCount);
        this.isLoading = true;
        const reminderData = {
          phone: student.phone,
          message,
          studentName: student.fullName,
          lastPaymentDate,
          trainingCount
        };
        this.studentService.sendPaymentReminder(student._id, reminderData).pipe(takeUntil(this.destroy$)).subscribe({
          next: () => {
            this.isLoading = false;
            this.showToast(`\u{1F4F1} Pengingat berhasil dikirim ke ${student.phone}`, "success");
          },
          error: (error) => {
            this.isLoading = false;
            this.showToast(`Gagal mengirim pengingat: ${error.message}`, "error");
          }
        });
      }
    });
  }
  buildReminderMessage(student, lastPaymentDate, trainingCount) {
    const currentMonth = (/* @__PURE__ */ new Date()).toLocaleString("id-ID", { month: "long", year: "numeric" });
    return `Halo ${student.fullName} \u{1F44B}

Ini adalah pengingat dari Lafi Swimming Academy:

\u{1F4C5} *Informasi Pembayaran*
\u251C Pembayaran terakhir: ${lastPaymentDate}
\u251C Status: ${student.paymentStatus}
\u2514 Mohon segera lakukan pembayaran jika belum

\u{1F3CA} *Informasi Latihan (${currentMonth})*
\u251C Total latihan: ${trainingCount} kali
\u2514 Terus semangat belajar! \u{1F4AA}

\u{1F4B0} *Biaya Program*
\u251C Tipe: ${this.classProgramService.findByCode(student.programType)?.name || student.programType}
\u2514 Kategori: ${student.programCategory}

Mohon segera lakukan pembayaran untuk melanjutkan program latihan.

Hubungi kami jika ada pertanyaan.

Terima kasih! \u{1F64F}`.trim();
  }
  copyReminderMessage(student) {
    this.paymentService.getPaymentsByStudentId(student._id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (payments) => {
        const lastPayment = payments && payments.length > 0 ? payments[0] : null;
        const lastPaymentDate = lastPayment ? this.formatDate(lastPayment.paymentDate) : "Belum ada pembayaran";
        const trainingCount = this.getTrainingCount(student._id);
        const message = this.buildReminderMessage(student, lastPaymentDate, trainingCount);
        navigator.clipboard.writeText(message).then(() => {
          this.showToast("Pesan berhasil dicopy ke clipboard", "success");
        }).catch(() => {
          this.showToast("Gagal copy pesan", "error");
        });
      }
    });
  }
  // ==================== FORM UTILITIES ====================
  initializeForm() {
    const now = /* @__PURE__ */ new Date();
    return {
      studentId: this.generateStudentId(),
      fullName: "",
      shortName: "",
      // ✅ Tambahkan ini
      dateOfBirth: /* @__PURE__ */ new Date(),
      gender: "Laki-laki",
      parentName: "",
      phone: "",
      email: "",
      address: "",
      programType: "private",
      programCategory: "Beginner",
      poolLocation: "",
      sessions: 4,
      trainingDay: "Senin",
      healthCondition: "",
      allergies: "",
      knownFrom: "Lainnya",
      paymentStatus: "Belum Bayar",
      registrationDate: now.toISOString(),
      trainingHistory: [],
      paymentHistory: []
    };
  }
  generateStudentId() {
    const prefix = "LS";
    const date = /* @__PURE__ */ new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const random = Math.floor(Math.random() * 1e4).toString().padStart(4, "0");
    return `${prefix}${year}${month}${random}`;
  }
  validateForm() {
    return !!(this.studentForm.fullName && this.studentForm.parentName && this.studentForm.phone && this.studentForm.address && this.studentForm.programType && this.studentForm.programCategory && this.studentForm.trainingDay && this.studentForm.poolLocation);
  }
  calculateAge(dateOfBirth) {
    if (!dateOfBirth)
      return 0;
    const today = /* @__PURE__ */ new Date();
    const birthDate = typeof dateOfBirth === "string" ? new Date(dateOfBirth) : dateOfBirth;
    if (isNaN(birthDate.getTime()))
      return 0;
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || monthDiff === 0 && today.getDate() < birthDate.getDate()) {
      age--;
    }
    return age;
  }
  formatDate(date) {
    if (!date)
      return "-";
    const d = new Date(date);
    if (isNaN(d.getTime()))
      return "-";
    return d.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }
  // ==================== NOTIFICATIONS ====================
  showToast(message, type = "success") {
    this.notificationMessage = message;
    this.notificationType = type;
    this.showNotification = true;
    this.cdr.markForCheck();
    setTimeout(() => {
      this.showNotification = false;
      this.cdr.markForCheck();
    }, 4e3);
  }
  // ==================== TRACKBY OPTIMIZATION ====================
  trackByStudentId(index, student) {
    return student._id || student.studentId || index.toString();
  }
  trackByPaymentId(index, payment) {
    return payment._id || index.toString();
  }
  trackByTrainingSessionId(index, session) {
    return session.trainingDate || index.toString();
  }
  static \u0275fac = function Students_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Students)(\u0275\u0275directiveInject(StudentService), \u0275\u0275directiveInject(PaymentService), \u0275\u0275directiveInject(ClassProgramService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Students, selectors: [["app-students"]], decls: 68, vars: 17, consts: [["noPhotoTable", ""], ["noPaymentHistory", ""], [1, "students-container"], [1, "page-header"], [1, "header-left"], [1, "btn-add", 3, "click"], [1, "stats-grid"], [1, "stat-card", "active"], [1, "stat-icon"], [1, "stat-info"], [1, "stat-card", "paid"], [1, "stat-card", "pending"], [1, "stat-card", "partial"], [1, "filter-section"], [1, "search-box"], ["type", "text", "placeholder", "\u{1F50D} Cari nama atau ID siswa...", 1, "search-input", 3, "ngModelChange", "input", "ngModel"], [1, "filter-group"], [1, "filter-select", 3, "ngModelChange", "change", "ngModel"], ["value", "Semua"], ["value", "Lunas"], ["value", "Cicilan"], ["value", "Belum Bayar"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "loading-state", 4, "ngIf"], ["class", "table-section", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], ["class", "pagination-section", 4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], ["class", "notification", 3, "ngClass", 4, "ngIf"], [3, "value"], [1, "loading-state"], [1, "spinner"], [1, "table-section"], [1, "table-wrapper"], [1, "students-table"], [1, "col-no"], [1, "col-photo"], [1, "col-name"], [1, "col-id"], [1, "col-payment"], [1, "col-training"], [1, "col-sessions"], [1, "col-action"], ["class", "table-row", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "table-row"], [1, "photo-thumbnail"], ["class", "photo-img", "loading", "lazy", 3, "src", "alt", "click", "error", 4, "ngIf", "ngIfElse"], [1, "student-name"], [1, "id-badge"], [1, "badge", 3, "ngClass"], [1, "training-display"], [1, "training-number"], [1, "training-label"], [1, "sessions-badge"], [1, "action-buttons"], ["title", "Lihat Detail", 1, "btn-icon", "btn-view", 3, "click"], ["title", "Riwayat Pembayaran", 1, "btn-icon", "btn-payment-history", 3, "click"], ["title", "Edit", 1, "btn-icon", "btn-edit", 3, "click"], ["title", "Hapus", 1, "btn-icon", "btn-delete", 3, "click"], ["loading", "lazy", 1, "photo-img", 3, "click", "error", "src", "alt"], [1, "photo-placeholder-mini"], [1, "empty-state"], [1, "empty-icon"], [1, "pagination-section"], [1, "page-btn", 3, "click", "disabled"], [1, "page-numbers"], ["class", "page-num", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "page-num", 3, "click"], [1, "modal-overlay", 3, "click"], [1, "modal-content", "modal-large", 3, "click"], [1, "modal-header"], [1, "btn-close", 3, "click"], [1, "modal-body"], [1, "photo-upload-container"], [1, "photo-preview"], [1, "preview-image-wrapper"], ["class", "preview-image", 3, "src", "alt", "error", 4, "ngIf"], ["class", "preview-placeholder", 4, "ngIf"], [1, "upload-controls"], [1, "btn-upload"], ["type", "file", "accept", "image/*", 2, "display", "none", 3, "change", "disabled"], ["type", "button", "class", "btn-remove", 3, "disabled", "click", 4, "ngIf"], [1, "upload-hint"], [1, "student-form"], [1, "form-row"], [1, "form-group"], ["type", "text", "name", "fullName", "placeholder", "Masukkan nama lengkap", 1, "form-input", 3, "ngModelChange", "ngModel"], ["for", "shortName"], ["type", "text", "id", "shortName", "name", "shortName", "placeholder", "Masukkan nama panggilan", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "dateOfBirth", 1, "form-input", 3, "ngModelChange", "ngModel"], [4, "ngIf"], ["name", "gender", 1, "form-input", 3, "ngModelChange", "ngModel"], ["value", "Laki-laki"], ["value", "Perempuan"], ["type", "tel", "name", "phone", "placeholder", "08xxxxxxxxxx", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "parentName", "placeholder", "Nama orang tua", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "email", "placeholder", "email@example.com", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-group", "full-width"], ["name", "address", "placeholder", "Jalan, Kelurahan, Kecamatan, Kota", "rows", "3", 1, "form-textarea", 3, "ngModelChange", "ngModel"], ["name", "programType", 1, "form-input", 3, "ngModelChange", "change", "ngModel"], ["name", "programCategory", 1, "form-input", 3, "ngModelChange", "ngModel"], ["name", "trainingDay", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "poolLocation", "placeholder", "Contoh: Jl. Raya Lidah Kulon No.309", 1, "form-input", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "sessions", "min", "1", "max", "100", "placeholder", "Contoh: 4, 8, 12", "required", "", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "help-text"], ["name", "paymentStatus", 1, "form-input", 3, "ngModelChange", "ngModel"], ["name", "knownFrom", 1, "form-input", 3, "ngModelChange", "ngModel"], ["value", "Instagram"], ["value", "TikTok"], ["value", "Facebook"], ["value", "WhatsApp"], ["value", "Teman/Keluarga"], ["value", "Google"], ["value", "Lainnya"], ["name", "healthCondition", "placeholder", "Masukkan kondisi kesehatan (opsional)", "rows", "2", 1, "form-textarea", 3, "ngModelChange", "ngModel"], ["name", "allergies", "placeholder", "Masukkan alergi (opsional)", "rows", "2", 1, "form-textarea", 3, "ngModelChange", "ngModel"], [1, "modal-footer"], [1, "btn-cancel", 3, "click", "disabled"], [1, "btn-save", 3, "click", "disabled"], [1, "preview-image", 3, "error", "src", "alt"], [1, "preview-placeholder"], [1, "placeholder-icon"], ["type", "button", 1, "btn-remove", 3, "click", "disabled"], [1, "modal-content", "modal-details", 3, "click"], [1, "modal-body", "details-body"], ["class", "student-photo-section", 4, "ngIf"], [1, "detail-grid"], [1, "detail-item"], [1, "detail-label"], [1, "detail-value"], [1, "detail-value", "badge", 3, "ngClass"], [1, "detail-value", "training-count"], [1, "btn-cancel", 3, "click"], ["title", "Lihat Pembayaran", 1, "btn-secondary", 3, "click"], ["title", "Reset Jumlah Latihan", 1, "btn-warning", 3, "click"], [1, "btn-edit", 3, "click"], [1, "student-photo-section"], [1, "student-photo-display"], ["loading", "lazy", 1, "detail-photo", 3, "error", "src", "alt"], [1, "modal-content", "modal-reset-counter", 3, "click"], [1, "reset-counter-info"], [1, "info-section"], [1, "student-id"], [1, "current-count-display"], [1, "count-card"], [1, "count-icon"], [1, "count-content"], [1, "count-label"], [1, "count-value"], [1, "warning-box"], [1, "confirmation-section"], [1, "checkbox-label"], ["type", "checkbox", 1, "checkbox-input", 3, "ngModelChange", "ngModel"], [1, "btn-danger", 3, "click", "disabled"], [1, "modal-content", "modal-payment-history", 3, "click"], [1, "payment-header-content"], [1, "payment-student-info"], [1, "modal-body", "payment-body"], [1, "quick-info-cards"], [1, "info-card"], [1, "info-icon"], [1, "info-content"], [1, "info-label"], [1, "info-value"], [1, "info-value", "badge", 3, "ngClass"], [1, "reminder-actions"], ["type", "button", "title", "Kirim pengingat ke WhatsApp gateway", 1, "btn", "btn-whatsapp", 3, "click", "disabled"], ["type", "button", "title", "Copy pesan ke clipboard", 1, "btn", "btn-secondary", 3, "click"], [1, "payment-section", "add-payment-section"], [1, "section-header"], [1, "payment-form"], ["for", "paymentDate"], ["id", "paymentDate", "type", "date", "name", "paymentDate", 1, "form-input", 3, "ngModelChange", "ngModel"], ["for", "amount"], ["id", "amount", "type", "number", "name", "amount", "placeholder", "0", "min", "0", 1, "form-input", 3, "ngModelChange", "ngModel"], ["for", "paymentMethod"], ["id", "paymentMethod", "name", "paymentMethod", 1, "form-input", 3, "ngModelChange", "ngModel"], ["value", "Transfer"], ["value", "Tunai"], ["value", "E-Wallet"], ["for", "notes"], ["id", "notes", "type", "text", "name", "notes", "placeholder", "Catatan tambahan (opsional)", 1, "form-input", 3, "ngModelChange", "ngModel"], [1, "form-actions"], [1, "payment-section", "history-section"], [1, "record-count"], ["class", "payment-history-table", 4, "ngIf", "ngIfElse"], [1, "payment-section", "summary-section"], [1, "summary-grid"], [1, "summary-item"], [1, "summary-label"], [1, "summary-value"], [1, "summary-value", 3, "ngClass"], [1, "payment-history-table"], [1, "payment-table"], [1, "col-date"], [1, "col-method"], [1, "col-amount"], [1, "col-notes"], ["class", "payment-row", 4, "ngFor", "ngForOf"], [1, "payment-row"], [1, "date-badge"], [1, "method-badge"], [1, "amount-badge"], [1, "notes-text"], ["title", "Hapus pembayaran", 1, "btn-icon", "btn-delete-payment", 3, "click", "disabled"], [1, "empty-state-payment"], [1, "notification", 3, "ngClass"], [1, "notification-message"]], template: function Students_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "h1");
      \u0275\u0275text(4, "\u{1F465} Data Siswa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Kelola data siswa Lafi Swimming Academy");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "button", 5);
      \u0275\u0275listener("click", function Students_Template_button_click_7_listener() {
        return ctx.openModal();
      });
      \u0275\u0275text(8, " \u2795 Tambah Siswa Baru ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7)(11, "div", 8);
      \u0275\u0275text(12, "\u2705");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 9)(14, "h3");
      \u0275\u0275text(15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "p");
      \u0275\u0275text(17, "Total Siswa");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(18, "div", 10)(19, "div", 8);
      \u0275\u0275text(20, "\u{1F4B0}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 9)(22, "h3");
      \u0275\u0275text(23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "p");
      \u0275\u0275text(25, "Pembayaran Lunas");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(26, "div", 11)(27, "div", 8);
      \u0275\u0275text(28, "\u23F3");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div", 9)(30, "h3");
      \u0275\u0275text(31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "p");
      \u0275\u0275text(33, "Belum Bayar");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(34, "div", 12)(35, "div", 8);
      \u0275\u0275text(36, "\u{1F4CA}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 9)(38, "h3");
      \u0275\u0275text(39);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "p");
      \u0275\u0275text(41, "Cicilan");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(42, "div", 13)(43, "div", 14)(44, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function Students_Template_input_ngModelChange_44_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
        return $event;
      });
      \u0275\u0275listener("input", function Students_Template_input_input_44_listener($event) {
        return ctx.onSearch($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "div", 16)(46, "select", 17);
      \u0275\u0275twoWayListener("ngModelChange", function Students_Template_select_ngModelChange_46_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filterPaymentStatus, $event) || (ctx.filterPaymentStatus = $event);
        return $event;
      });
      \u0275\u0275listener("change", function Students_Template_select_change_46_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(47, "option", 18);
      \u0275\u0275text(48, "\u{1F4B0} Semua Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "option", 19);
      \u0275\u0275text(50, "\u2705 Lunas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "option", 20);
      \u0275\u0275text(52, "\u23F3 Cicilan");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "option", 21);
      \u0275\u0275text(54, "\u274C Belum Bayar");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "select", 17);
      \u0275\u0275twoWayListener("ngModelChange", function Students_Template_select_ngModelChange_55_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filterProgram, $event) || (ctx.filterProgram = $event);
        return $event;
      });
      \u0275\u0275listener("change", function Students_Template_select_change_55_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(56, "option", 18);
      \u0275\u0275text(57, "\u{1F3CA} Semua Program");
      \u0275\u0275elementEnd();
      \u0275\u0275template(58, Students_option_58_Template, 2, 2, "option", 22);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(59, Students_div_59_Template, 4, 0, "div", 23)(60, Students_div_60_Template, 23, 2, "div", 24)(61, Students_div_61_Template, 9, 0, "div", 25)(62, Students_div_62_Template, 7, 3, "div", 26)(63, Students_div_63_Template, 132, 29, "div", 27)(64, Students_div_64_Template, 74, 13, "div", 27)(65, Students_div_65_Template, 41, 7, "div", 27)(66, Students_div_66_Template, 115, 29, "div", 27)(67, Students_div_67_Template, 3, 2, "div", 28);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(15);
      \u0275\u0275textInterpolate(ctx.getTotalStudents());
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.countPaymentStatus("Lunas"));
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.countPaymentStatus("Belum Bayar"));
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.countPaymentStatus("Cicilan"));
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterPaymentStatus);
      \u0275\u0275advance(9);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterProgram);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.programTypes);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.filteredStudents.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.filteredStudents.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.totalPages > 1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedStudent);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showResetCounterModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showPaymentModal && ctx.selectedPaymentStudent);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showNotification);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinValidator, MaxValidator, NgModel, NgForm, DecimalPipe, DatePipe], styles: [`

.students-container[_ngcontent-%COMP%] {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  background: #f5f7fa;
  min-height: 100vh;
}
.students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}
.students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {
  font-size: 2rem;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0 0 0.5rem 0;
  font-weight: 700;
}
.students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: #666;
  margin: 0;
  font-size: 0.95rem;
}
.students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .btn-add[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  border: none;
  padding: 0.875rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}
.students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .btn-add[_ngcontent-%COMP%]:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}
.students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .btn-add[_ngcontent-%COMP%]:active {
  transform: translateY(0);
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%] {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {
  font-size: 2.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 2rem;
  margin: 0 0 0.25rem 0;
  font-weight: 700;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.active[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.active[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.paid[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #4facfe 0%,
      #00f2fe 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.paid[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  color: #00f2fe;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.pending[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.pending[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  color: #f5576c;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.partial[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #fa709a 0%,
      #fee140 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.partial[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  color: #fa709a;
}
.students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}
.students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 300px;
}
.students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  transition: all 0.3s ease;
}
.students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]::placeholder {
  color: #bbb;
}
.students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {
  display: flex;
  gap: 1rem;
}
.students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%] {
  padding: 0.875rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #333;
}
.students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container[_ngcontent-%COMP%]   .loading-state[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.students-container[_ngcontent-%COMP%]   .loading-state[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 1s linear infinite;
}
.students-container[_ngcontent-%COMP%]   .loading-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin-top: 1rem;
  color: #666;
  font-weight: 500;
}
@keyframes _ngcontent-%COMP%_spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.students-container[_ngcontent-%COMP%]   .table-section[_ngcontent-%COMP%] {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 2rem;
}
.students-container[_ngcontent-%COMP%]   .table-section[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%] {
  overflow-x: auto;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%] {
  width: 100%;
  border-collapse: collapse;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.col-no[_ngcontent-%COMP%] {
  width: 50px;
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.col-photo[_ngcontent-%COMP%] {
  width: 70px;
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.col-action[_ngcontent-%COMP%] {
  width: 150px;
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.2s ease;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {
  background: #f8f9ff;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
  padding: 1rem;
  font-size: 0.95rem;
  color: #333;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.col-no[_ngcontent-%COMP%] {
  text-align: center;
  color: #999;
  font-weight: 600;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.col-photo[_ngcontent-%COMP%] {
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.col-training[_ngcontent-%COMP%] {
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.col-action[_ngcontent-%COMP%] {
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .photo-thumbnail[_ngcontent-%COMP%] {
  width: 50px;
  height: 50px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid rgba(102, 126, 234, 0.2);
  flex-shrink: 0;
}
.students-container[_ngcontent-%COMP%]   .photo-thumbnail[_ngcontent-%COMP%]   .photo-img[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}
.students-container[_ngcontent-%COMP%]   .photo-thumbnail[_ngcontent-%COMP%]   .photo-placeholder-mini[_ngcontent-%COMP%] {
  font-size: 24px;
  color: white;
  line-height: 1;
}
.students-container[_ngcontent-%COMP%]   .photo-thumbnail[_ngcontent-%COMP%]:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  border-color: rgba(102, 126, 234, 0.6);
}
.students-container[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
}
.students-container[_ngcontent-%COMP%]   .badge.badge-success[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #4facfe 0%,
      #00f2fe 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .badge.badge-danger[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .badge.badge-warning[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #fa709a 0%,
      #fee140 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .badge.badge-secondary[_ngcontent-%COMP%] {
  background: #e0e0e0;
  color: #333;
}
.students-container[_ngcontent-%COMP%]   .id-badge[_ngcontent-%COMP%] {
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-family: "Courier New", monospace;
  font-weight: 600;
}
.students-container[_ngcontent-%COMP%]   .student-name[_ngcontent-%COMP%] {
  font-weight: 600;
  color: #333;
}
.students-container[_ngcontent-%COMP%]   .training-display[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .training-display[_ngcontent-%COMP%]   .training-number[_ngcontent-%COMP%] {
  font-weight: 700;
  font-size: 16px;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.students-container[_ngcontent-%COMP%]   .training-display[_ngcontent-%COMP%]   .training-label[_ngcontent-%COMP%] {
  font-size: 12px;
  color: #999;
}
.students-container[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%] {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  flex-wrap: wrap;
}
.students-container[_ngcontent-%COMP%]   .btn-icon[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.students-container[_ngcontent-%COMP%]   .btn-icon.btn-view[_ngcontent-%COMP%] {
  background: #e3f2fd;
  color: #1976d2;
}
.students-container[_ngcontent-%COMP%]   .btn-icon.btn-view[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #1976d2;
  color: white;
  transform: scale(1.1);
}
.students-container[_ngcontent-%COMP%]   .btn-icon.btn-payment-history[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.1254901961) 0%,
      rgba(118, 75, 162, 0.1254901961) 100%);
  color: #667eea;
}
.students-container[_ngcontent-%COMP%]   .btn-icon.btn-payment-history[_ngcontent-%COMP%]:hover:not(:disabled) {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  transform: scale(1.1);
}
.students-container[_ngcontent-%COMP%]   .btn-icon.btn-edit[_ngcontent-%COMP%] {
  background: #fff3e0;
  color: #f57c00;
}
.students-container[_ngcontent-%COMP%]   .btn-icon.btn-edit[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #f57c00;
  color: white;
  transform: scale(1.1);
}
.students-container[_ngcontent-%COMP%]   .btn-icon.btn-delete[_ngcontent-%COMP%] {
  background: #ffebee;
  color: #c62828;
}
.students-container[_ngcontent-%COMP%]   .btn-icon.btn-delete[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #c62828;
  color: white;
  transform: scale(1.1);
}
.students-container[_ngcontent-%COMP%]   .btn-icon[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.students-container[_ngcontent-%COMP%]   .pagination-section[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}
.students-container[_ngcontent-%COMP%]   .pagination-section[_ngcontent-%COMP%]   .page-btn[_ngcontent-%COMP%] {
  padding: 0.75rem 1.25rem;
  border: 2px solid #667eea;
  background: white;
  color: #667eea;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}
.students-container[_ngcontent-%COMP%]   .pagination-section[_ngcontent-%COMP%]   .page-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
}
.students-container[_ngcontent-%COMP%]   .pagination-section[_ngcontent-%COMP%]   .page-btn[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.students-container[_ngcontent-%COMP%]   .pagination-section[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%] {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.students-container[_ngcontent-%COMP%]   .pagination-section[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .page-num[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
}
.students-container[_ngcontent-%COMP%]   .pagination-section[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .page-num[_ngcontent-%COMP%]:hover {
  border-color: #667eea;
  color: #667eea;
}
.students-container[_ngcontent-%COMP%]   .pagination-section[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .page-num.active[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  border-color: transparent;
}
.students-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.students-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {
  font-size: 5rem;
  margin-bottom: 1rem;
}
.students-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  color: #333;
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
}
.students-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: #666;
  margin-bottom: 2rem;
  font-size: 1rem;
}
.students-container[_ngcontent-%COMP%]   .empty-state-payment[_ngcontent-%COMP%] {
  text-align: center;
  padding: 2rem;
  background: #f8f9ff;
  border-radius: 12px;
}
.students-container[_ngcontent-%COMP%]   .empty-state-payment[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {
  font-size: 3rem;
  margin-bottom: 1rem;
}
.students-container[_ngcontent-%COMP%]   .empty-state-payment[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: #666;
  margin: 0;
}
.students-container[_ngcontent-%COMP%]   .modal-overlay[_ngcontent-%COMP%] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
  overflow-y: auto;
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
  animation: _ngcontent-%COMP%_fadeIn 0.3s ease-out;
}
@keyframes _ngcontent-%COMP%_fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.students-container[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {
  background: white;
  border-radius: 16px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  animation: _ngcontent-%COMP%_slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes _ngcontent-%COMP%_slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
.students-container[_ngcontent-%COMP%]   .modal-content.modal-large[_ngcontent-%COMP%] {
  max-width: 900px;
}
.students-container[_ngcontent-%COMP%]   .modal-content.modal-details[_ngcontent-%COMP%] {
  max-width: 700px;
}
.students-container[_ngcontent-%COMP%]   .modal-content.modal-payment-history[_ngcontent-%COMP%] {
  max-width: 950px;
  max-height: 95vh;
}
.students-container[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 8px;
}
.students-container[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}
.students-container[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  border-radius: 10px;
}
.students-container[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {
  background:
    linear-gradient(
      135deg,
      #764ba2 0%,
      #667eea 100%);
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  border-radius: 16px 16px 0 0;
  flex-shrink: 0;
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .payment-header-content[_ngcontent-%COMP%] {
  flex: 1;
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .payment-header-content[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin: 0 0 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .payment-header-content[_ngcontent-%COMP%]   .payment-student-info[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 14px;
  opacity: 0.95;
  font-weight: 500;
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .payment-header-content[_ngcontent-%COMP%]   .payment-student-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  font-weight: 700;
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .payment-header-content[_ngcontent-%COMP%]   .payment-student-info[_ngcontent-%COMP%]   .student-id[_ngcontent-%COMP%] {
  margin-left: 0.5rem;
  opacity: 0.8;
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg);
}
.students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:active {
  transform: rotate(90deg) scale(0.95);
}
.students-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {
  padding: 2rem;
  flex: 1;
  overflow-y: auto;
}
.students-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 8px;
}
.students-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-track {
  background: transparent;
}
.students-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  border-radius: 10px;
}
.students-container[_ngcontent-%COMP%]   .details-body[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}
.students-container[_ngcontent-%COMP%]   .payment-body[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%] {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  padding: 2rem;
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.062745098) 0%,
      rgba(118, 75, 162, 0.062745098) 100%);
  border-radius: 12px;
  margin-bottom: 2rem;
  border: 2px solid rgba(102, 126, 234, 0.2);
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%] {
  flex-shrink: 0;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image-wrapper[_ngcontent-%COMP%] {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image-wrapper[_ngcontent-%COMP%]   .preview-image[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image-wrapper[_ngcontent-%COMP%]   .preview-image[_ngcontent-%COMP%]:hover {
  transform: scale(1.05);
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image-wrapper[_ngcontent-%COMP%]   .preview-placeholder[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-align: center;
  width: 100%;
  height: 100%;
  color: white;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image-wrapper[_ngcontent-%COMP%]   .preview-placeholder[_ngcontent-%COMP%]   .placeholder-icon[_ngcontent-%COMP%] {
  font-size: 48px;
  line-height: 1;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image-wrapper[_ngcontent-%COMP%]   .preview-placeholder[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 11px;
  opacity: 0.9;
  font-weight: 500;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%] {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%] {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  width: fit-content;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%]:disabled, 
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%]:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
  color: white;
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%]:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(249, 147, 251, 0.4);
}
.students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .upload-hint[_ngcontent-%COMP%] {
  font-size: 0.85rem;
  color: #666;
  margin: 0;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 6px;
  border-left: 4px solid #667eea;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%] {
  padding: 0.875rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
  background: white;
  color: #333;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]::placeholder, 
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%]::placeholder {
  color: #bbb;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]:focus, 
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]:disabled, 
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%]:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
  opacity: 0.7;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%] {
  resize: vertical;
  min-height: 80px;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {
  font-size: 12px;
  color: #999;
  margin-top: 0.25rem;
}
.students-container[_ngcontent-%COMP%]   .student-form[_ngcontent-%COMP%]   .form-group.full-width[_ngcontent-%COMP%] {
  grid-column: 1/-1;
}
.students-container[_ngcontent-%COMP%]   .student-photo-section[_ngcontent-%COMP%] {
  text-align: center;
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.062745098) 0%,
      rgba(118, 75, 162, 0.062745098) 100%);
  border-radius: 12px;
}
.students-container[_ngcontent-%COMP%]   .student-photo-display[_ngcontent-%COMP%] {
  width: 150px;
  height: 150px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}
.students-container[_ngcontent-%COMP%]   .student-photo-display[_ngcontent-%COMP%]   .detail-photo[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.students-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}
.students-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .detail-label[_ngcontent-%COMP%] {
  font-size: 12px;
  color: #999;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.students-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .detail-value[_ngcontent-%COMP%] {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}
.students-container[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .detail-value.badge[_ngcontent-%COMP%] {
  display: inline-block;
  width: fit-content;
}
.students-container[_ngcontent-%COMP%]   .quick-info-cards[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
.students-container[_ngcontent-%COMP%]   .quick-info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.0823529412) 0%,
      rgba(118, 75, 162, 0.0823529412) 100%);
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #667eea;
  display: flex;
  gap: 1rem;
}
.students-container[_ngcontent-%COMP%]   .quick-info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   .info-icon[_ngcontent-%COMP%] {
  font-size: 24px;
  min-width: 32px;
}
.students-container[_ngcontent-%COMP%]   .quick-info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
}
.students-container[_ngcontent-%COMP%]   .quick-info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%]   .info-label[_ngcontent-%COMP%] {
  font-size: 12px;
  color: #999;
  font-weight: 600;
  text-transform: uppercase;
}
.students-container[_ngcontent-%COMP%]   .quick-info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%]   .info-value[_ngcontent-%COMP%] {
  font-size: 14px;
  color: #333;
  font-weight: 600;
}
.students-container[_ngcontent-%COMP%]   .reminder-actions[_ngcontent-%COMP%] {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}
.students-container[_ngcontent-%COMP%]   .reminder-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 150px;
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .reminder-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}
.students-container[_ngcontent-%COMP%]   .reminder-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.students-container[_ngcontent-%COMP%]   .reminder-actions[_ngcontent-%COMP%]   .btn.btn-whatsapp[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #25d366 0%,
      rgba(37, 211, 102, 0.8666666667) 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
}
.students-container[_ngcontent-%COMP%]   .reminder-actions[_ngcontent-%COMP%]   .btn.btn-secondary[_ngcontent-%COMP%] {
  background: #e0e0e0;
  color: #666;
}
.students-container[_ngcontent-%COMP%]   .reminder-actions[_ngcontent-%COMP%]   .btn.btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #d0d0d0;
}
.students-container[_ngcontent-%COMP%]   .payment-section[_ngcontent-%COMP%] {
  padding: 1.5rem;
  background: white;
  border-radius: 12px;
  border: 2px solid #f0f0f0;
}
.students-container[_ngcontent-%COMP%]   .payment-section.add-payment-section[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(79, 172, 254, 0.0823529412) 0%,
      rgba(0, 242, 254, 0.0823529412) 100%);
  border: 2px solid rgba(79, 172, 254, 0.3) !important;
}
.students-container[_ngcontent-%COMP%]   .payment-section.history-section[_ngcontent-%COMP%] {
  background: white;
}
.students-container[_ngcontent-%COMP%]   .payment-section.summary-section[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.062745098) 0%,
      rgba(118, 75, 162, 0.062745098) 100%);
  border: 2px solid rgba(102, 126, 234, 0.2) !important;
}
.students-container[_ngcontent-%COMP%]   .payment-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}
.students-container[_ngcontent-%COMP%]   .payment-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 16px;
  color: #333;
  font-weight: 600;
}
.students-container[_ngcontent-%COMP%]   .payment-section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .record-count[_ngcontent-%COMP%] {
  font-size: 12px;
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.1254901961) 0%,
      rgba(118, 75, 162, 0.1254901961) 100%);
  color: #667eea;
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 600;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%] {
  padding: 0.875rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
  background: white;
  color: #333;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]::placeholder, 
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%]::placeholder {
  color: #bbb;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]:focus, 
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%]:disabled, 
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%]:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
  opacity: 0.7;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%] {
  resize: vertical;
  min-height: 60px;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%] {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1.5rem;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #4facfe 0%,
      #00f2fe 100%);
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]:active:not(:disabled) {
  transform: translateY(0);
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {
  background: #e0e0e0;
  color: #666;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #d0d0d0;
}
.students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.students-container[_ngcontent-%COMP%]   .form-input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator, 
.students-container[_ngcontent-%COMP%]   .form-input[type=time][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator, 
.students-container[_ngcontent-%COMP%]   .form-input[type=number][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator {
  cursor: pointer;
  filter: invert(0.5);
  transition: all 0.2s ease;
}
.students-container[_ngcontent-%COMP%]   .form-input[type=date][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator:hover, 
.students-container[_ngcontent-%COMP%]   .form-input[type=time][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator:hover, 
.students-container[_ngcontent-%COMP%]   .form-input[type=number][_ngcontent-%COMP%]::-webkit-calendar-picker-indicator:hover {
  filter: invert(0.7);
}
.students-container[_ngcontent-%COMP%]   .form-input[type=date][_ngcontent-%COMP%]::-webkit-outer-spin-button, 
.students-container[_ngcontent-%COMP%]   .form-input[type=date][_ngcontent-%COMP%]::-webkit-inner-spin-button, 
.students-container[_ngcontent-%COMP%]   .form-input[type=time][_ngcontent-%COMP%]::-webkit-outer-spin-button, 
.students-container[_ngcontent-%COMP%]   .form-input[type=time][_ngcontent-%COMP%]::-webkit-inner-spin-button, 
.students-container[_ngcontent-%COMP%]   .form-input[type=number][_ngcontent-%COMP%]::-webkit-outer-spin-button, 
.students-container[_ngcontent-%COMP%]   .form-input[type=number][_ngcontent-%COMP%]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.students-container[_ngcontent-%COMP%]   .form-input[type=date][type=number][_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   .form-input[type=time][type=number][_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   .form-input[type=number][type=number][_ngcontent-%COMP%] {
  -moz-appearance: textfield;
}
.students-container[_ngcontent-%COMP%]   .form-input[type=select][_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   select.form-input[_ngcontent-%COMP%] {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.875rem center;
  background-size: 1.2em;
  padding-right: 2.5rem;
  cursor: pointer;
}
.students-container[_ngcontent-%COMP%]   .form-input[type=select][_ngcontent-%COMP%]:focus, 
.students-container[_ngcontent-%COMP%]   select.form-input[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container[_ngcontent-%COMP%]   .form-input[type=select][_ngcontent-%COMP%]   option[_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   select.form-input[_ngcontent-%COMP%]   option[_ngcontent-%COMP%] {
  color: #333;
  background: white;
  padding: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .form-input[type=select][_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:checked, 
.students-container[_ngcontent-%COMP%]   select.form-input[_ngcontent-%COMP%]   option[_ngcontent-%COMP%]:checked {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
}
@media (max-width: 768px) {
  .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%] {
    flex-direction: column;
    gap: 0.75rem;
  }
  .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%], 
   .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {
    width: 100%;
  }
}
@media (max-width: 480px) {
  .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
    font-size: 12px;
  }
  .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-input[_ngcontent-%COMP%], 
   .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .form-textarea[_ngcontent-%COMP%] {
    padding: 0.75rem;
    font-size: 14px;
  }
  .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%] {
    flex-direction: column;
  }
  .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%], 
   .students-container[_ngcontent-%COMP%]   .payment-form[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {
    width: 100%;
    padding: 10px 16px;
    font-size: 0.9rem;
  }
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%] {
  overflow-x: auto;
  border-radius: 8px;
  margin-bottom: 1rem;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%] {
  width: 100%;
  border-collapse: collapse;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.0823529412) 0%,
      rgba(118, 75, 162, 0.0823529412) 100%);
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {
  padding: 0.75rem;
  text-align: left;
  font-weight: 600;
  color: #333;
  font-size: 12px;
  border-bottom: 2px solid #667eea;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.col-no[_ngcontent-%COMP%] {
  width: 40px;
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.col-action[_ngcontent-%COMP%] {
  width: 50px;
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.2s ease;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.031372549) 0%,
      rgba(118, 75, 162, 0.031372549) 100%);
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {
  border-bottom: none;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
  padding: 0.75rem;
  font-size: 13px;
  color: #333;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.col-no[_ngcontent-%COMP%] {
  text-align: center;
  color: #999;
  font-weight: 600;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.col-action[_ngcontent-%COMP%] {
  text-align: center;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .date-badge[_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .method-badge[_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .amount-badge[_ngcontent-%COMP%] {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .date-badge[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(79, 172, 254, 0.1254901961) 0%,
      rgba(0, 242, 254, 0.1254901961) 100%);
  color: #00a8cc;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .method-badge[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.1254901961) 0%,
      rgba(118, 75, 162, 0.1254901961) 100%);
  color: #667eea;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .amount-badge[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(79, 172, 254, 0.1254901961) 0%,
      rgba(0, 242, 254, 0.1254901961) 100%);
  color: #00a8cc;
}
.students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%]   .payment-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .notes-text[_ngcontent-%COMP%] {
  color: #666;
  font-size: 12px;
}
.students-container[_ngcontent-%COMP%]   .btn-delete-payment[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      rgba(240, 147, 251, 0.1254901961) 0%,
      rgba(245, 87, 108, 0.1254901961) 100%);
  color: #f5576c;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 600;
}
.students-container[_ngcontent-%COMP%]   .btn-delete-payment[_ngcontent-%COMP%]:hover:not(:disabled) {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
  color: white;
  transform: scale(1.05);
}
.students-container[_ngcontent-%COMP%]   .btn-delete-payment[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.students-container[_ngcontent-%COMP%]   .summary-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}
.students-container[_ngcontent-%COMP%]   .summary-grid[_ngcontent-%COMP%]   .summary-item[_ngcontent-%COMP%] {
  text-align: center;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  border: 1px solid rgba(102, 126, 234, 0.1);
}
.students-container[_ngcontent-%COMP%]   .summary-grid[_ngcontent-%COMP%]   .summary-item[_ngcontent-%COMP%]   .summary-label[_ngcontent-%COMP%] {
  display: block;
  font-size: 12px;
  color: #999;
  font-weight: 600;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
}
.students-container[_ngcontent-%COMP%]   .summary-grid[_ngcontent-%COMP%]   .summary-item[_ngcontent-%COMP%]   .summary-value[_ngcontent-%COMP%] {
  display: block;
  font-size: 18px;
  color: #333;
  font-weight: 700;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1.5rem 2rem;
  border-top: 2px solid #f0f0f0;
  background: #fafafa;
  border-radius: 0 0 16px 16px;
  flex-shrink: 0;
}
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  padding: 0.875rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-cancel[_ngcontent-%COMP%] {
  background: #f0f0f0;
  color: #666;
}
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-cancel[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #e0e0e0;
  transform: translateY(-2px);
}
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-save[_ngcontent-%COMP%], 
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-edit[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-save[_ngcontent-%COMP%]:hover:not(:disabled), 
.students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-edit[_ngcontent-%COMP%]:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}
.students-container[_ngcontent-%COMP%]   .notification[_ngcontent-%COMP%] {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  animation: _ngcontent-%COMP%_slideInNotification 0.3s ease-out;
  z-index: 2000;
  max-width: 400px;
}
.students-container[_ngcontent-%COMP%]   .notification[_ngcontent-%COMP%]   .notification-message[_ngcontent-%COMP%] {
  font-size: 14px;
  color: white;
  font-weight: 500;
}
.students-container[_ngcontent-%COMP%]   .notification.notification-success[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #4facfe 0%,
      #00f2fe 100%);
}
.students-container[_ngcontent-%COMP%]   .notification.notification-error[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
}
.students-container[_ngcontent-%COMP%]   .notification.notification-warning[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #fa709a 0%,
      #fee140 100%);
}
.students-container[_ngcontent-%COMP%]   .notification.notification-info[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
}
@keyframes _ngcontent-%COMP%_slideInNotification {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
@media (max-width: 768px) {
  .students-container[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  .students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .btn-add[_ngcontent-%COMP%] {
    width: 100%;
    justify-content: center;
  }
  .students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%] {
    flex-direction: column;
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {
    width: 100%;
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {
    width: 100%;
    flex-direction: column;
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%] {
    width: 100%;
  }
  .students-container[_ngcontent-%COMP%]   .modal-overlay[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .students-container[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {
    max-width: 95vw;
    max-height: 95vh;
  }
  .students-container[_ngcontent-%COMP%]   .modal-content.modal-large[_ngcontent-%COMP%] {
    max-width: 95vw;
  }
  .students-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {
    padding: 1.5rem;
  }
  .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%] {
    flex-direction: column;
    text-align: center;
  }
  .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image-wrapper[_ngcontent-%COMP%] {
    margin: 0 auto;
  }
  .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%] {
    align-items: center;
    width: 100%;
  }
  .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%], 
   .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%] {
    width: 100%;
    justify-content: center;
  }
  .students-container[_ngcontent-%COMP%]   .details-body[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .students-container[_ngcontent-%COMP%]   .quick-info-cards[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .students-container[_ngcontent-%COMP%]   .reminder-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {
    width: 100%;
  }
  .students-container[_ngcontent-%COMP%]   .summary-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .students-container[_ngcontent-%COMP%]   .payment-history-table[_ngcontent-%COMP%] {
    margin: -1.5rem -1.5rem 1rem;
  }
  .students-container[_ngcontent-%COMP%]   .notification[_ngcontent-%COMP%] {
    right: 10px;
    left: 10px;
    max-width: none;
    bottom: 10px;
  }
}
@media (max-width: 480px) {
  .students-container[_ngcontent-%COMP%] {
    padding: 0.5rem;
  }
  .students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {
    font-size: 1.5rem;
  }
  .students-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .btn-add[_ngcontent-%COMP%] {
    width: 100%;
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }
  .students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {
    font-size: 2rem;
    width: 50px;
    height: 50px;
  }
  .students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
    font-size: 1.5rem;
  }
  .students-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
    font-size: 0.8rem;
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%] {
    gap: 0.5rem;
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {
    min-width: auto;
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {
    padding: 0.75rem 0.875rem;
    font-size: 14px;
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {
    gap: 0.5rem;
  }
  .students-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   .filter-select[_ngcontent-%COMP%] {
    padding: 0.75rem 0.875rem;
    font-size: 13px;
  }
  .students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%] {
    font-size: 11px;
  }
  .students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], 
   .students-container[_ngcontent-%COMP%]   .students-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
    padding: 0.5rem !important;
  }
  .students-container[_ngcontent-%COMP%]   .photo-thumbnail[_ngcontent-%COMP%] {
    width: 40px;
    height: 40px;
  }
  .students-container[_ngcontent-%COMP%]   .photo-thumbnail[_ngcontent-%COMP%]   .photo-placeholder-mini[_ngcontent-%COMP%] {
    font-size: 18px;
  }
  .students-container[_ngcontent-%COMP%]   .btn-icon[_ngcontent-%COMP%] {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }
  .students-container[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {
    border-radius: 12px;
  }
  .students-container[_ngcontent-%COMP%]   .modal-content.modal-details[_ngcontent-%COMP%] {
    max-width: 100%;
  }
  .students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {
    padding: 1rem 1.5rem;
  }
  .students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
    font-size: 1.2rem;
  }
  .students-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {
    width: 36px;
    height: 36px;
    font-size: 1.2rem;
  }
  .students-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%] {
    padding: 1rem;
    gap: 1rem;
  }
  .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image-wrapper[_ngcontent-%COMP%] {
    width: 120px;
    height: 120px;
  }
  .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%], 
   .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%] {
    font-size: 0.9rem;
    padding: 0.65rem 1.25rem;
  }
  .students-container[_ngcontent-%COMP%]   .photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .upload-hint[_ngcontent-%COMP%] {
    font-size: 0.75rem;
  }
  .students-container[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {
    grid-template-columns: 1fr !important;
    gap: 0.75rem !important;
  }
  .students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {
    padding: 1rem 1.5rem;
    gap: 0.75rem;
  }
  .students-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }
  .students-container[_ngcontent-%COMP%]   .summary-grid[_ngcontent-%COMP%] {
    gap: 0.75rem;
  }
  .students-container[_ngcontent-%COMP%]   .summary-grid[_ngcontent-%COMP%]   .summary-item[_ngcontent-%COMP%] {
    padding: 0.75rem;
  }
  .students-container[_ngcontent-%COMP%]   .summary-grid[_ngcontent-%COMP%]   .summary-item[_ngcontent-%COMP%]   .summary-value[_ngcontent-%COMP%] {
    font-size: 16px;
  }
}
/*# sourceMappingURL=students.css.map */`], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Students, [{
    type: Component,
    args: [{ selector: "app-students", standalone: true, imports: [CommonModule, FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="students-container">\r
  <!-- Page Header -->\r
  <div class="page-header">\r
    <div class="header-left">\r
      <h1>\u{1F465} Data Siswa</h1>\r
      <p>Kelola data siswa Lafi Swimming Academy</p>\r
    </div>\r
    <button class="btn-add" (click)="openModal()">\r
      \u2795 Tambah Siswa Baru\r
    </button>\r
  </div>\r
\r
  <!-- Statistics Cards -->\r
  <div class="stats-grid">\r
    <div class="stat-card active">\r
      <div class="stat-icon">\u2705</div>\r
      <div class="stat-info">\r
        <!-- \u2705 FIXED: Gunakan getTotalStudents() bukan students.length -->\r
        <h3>{{ getTotalStudents() }}</h3>\r
        <p>Total Siswa</p>\r
      </div>\r
    </div>\r
    <div class="stat-card paid">\r
      <div class="stat-icon">\u{1F4B0}</div>\r
      <div class="stat-info">\r
        <!-- \u2705 CORRECT: sudah gunakan countPaymentStatus() -->\r
        <h3>{{ countPaymentStatus('Lunas') }}</h3>\r
        <p>Pembayaran Lunas</p>\r
      </div>\r
    </div>\r
    <div class="stat-card pending">\r
      <div class="stat-icon">\u23F3</div>\r
      <div class="stat-info">\r
        <h3>{{ countPaymentStatus('Belum Bayar') }}</h3>\r
        <p>Belum Bayar</p>\r
      </div>\r
    </div>\r
    <div class="stat-card partial">\r
      <div class="stat-icon">\u{1F4CA}</div>\r
      <div class="stat-info">\r
        <h3>{{ countPaymentStatus('Cicilan') }}</h3>\r
        <p>Cicilan</p>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Search & Filter -->\r
  <div class="filter-section">\r
    <div class="search-box">\r
      <input type="text" placeholder="\u{1F50D} Cari nama atau ID siswa..." [(ngModel)]="searchQuery"\r
        (input)="onSearch($event.target.value)" class="search-input">\r
    </div>\r
\r
    <div class="filter-group">\r
      <select [(ngModel)]="filterPaymentStatus" (change)="onFilterChange()" class="filter-select">\r
        <option value="Semua">\u{1F4B0} Semua Status</option>\r
        <option value="Lunas">\u2705 Lunas</option>\r
        <option value="Cicilan">\u23F3 Cicilan</option>\r
        <option value="Belum Bayar">\u274C Belum Bayar</option>\r
      </select>\r
\r
      <select [(ngModel)]="filterProgram" (change)="onFilterChange()" class="filter-select">\r
        <option value="Semua">\u{1F3CA} Semua Program</option>\r
        <option *ngFor="let prog of programTypes" [value]="prog.value">{{ prog.label }}</option>\r
      </select>\r
    </div>\r
  </div>\r
\r
  <!-- Loading State -->\r
  <div *ngIf="isLoading" class="loading-state">\r
    <div class="spinner"></div>\r
    <p>Memuat data siswa...</p>\r
  </div>\r
\r
  <!-- Table Section -->\r
  <div *ngIf="!isLoading && filteredStudents.length > 0" class="table-section">\r
    <div class="table-wrapper">\r
      <table class="students-table">\r
        <thead>\r
          <tr>\r
            <th class="col-no">No</th>\r
            <th class="col-photo">Foto</th>\r
            <th class="col-name">Nama Siswa</th>\r
            <th class="col-id">ID Siswa</th>\r
            <th class="col-payment">Status Pembayaran</th>\r
            <th class="col-training">Latihan (Bulan Ini)</th>\r
            <th class="col-sessions"> Kuota Sesi</th>\r
\r
            <th class="col-action">Aksi</th>\r
          </tr>\r
        </thead>\r
        <tbody>\r
          <tr *ngFor="let student of getPaginatedStudents(); let i = index; trackBy: trackByStudentId"\r
            class="table-row">\r
\r
            <!-- No -->\r
            <td class="col-no">{{ (currentPage - 1) * itemsPerPage + i + 1 }}</td>\r
\r
            <!-- Foto Siswa -->\r
            <td class="col-photo">\r
              <div class="photo-thumbnail">\r
                <img *ngIf="student.photo; else noPhotoTable" [src]="getPhotoUrl(student.photo)"\r
                  alt="{{ student.fullName }}" class="photo-img" (click)="viewDetails(student)"\r
                  (error)="onImageError($event)" loading="lazy" />\r
                <ng-template #noPhotoTable>\r
                  <div class="photo-placeholder-mini">\u{1F464}</div>\r
                </ng-template>\r
              </div>\r
            </td>\r
\r
            <!-- Nama Siswa -->\r
            <td class="col-name">\r
              <span class="student-name">{{ student.fullName }}</span>\r
            </td>\r
\r
            <!-- ID Siswa -->\r
            <td class="col-id">\r
              <code class="id-badge">{{ student.studentId }}</code>\r
            </td>\r
\r
            <!-- Status Pembayaran -->\r
            <td class="col-payment">\r
              <span class="badge" [ngClass]="getPaymentStatusBadgeClass(student.paymentStatus)">\r
                {{ student.paymentStatus }}\r
              </span>\r
            </td>\r
\r
            <!-- Latihan Bulan Ini -->\r
            <td class="col-training">\r
              <div class="training-display">\r
                <span class="training-number">{{ getTrainingCount(student._id || student.studentId) }}</span>\r
                <span class="training-label">sesi</span>\r
              </div>\r
            </td>\r
            <td class="col-sessions">\r
              <span class="sessions-badge">\r
                {{ student.sessions }} Sesi\r
              </span>\r
            </td>\r
\r
            <!-- Aksi -->\r
            <td class="col-action">\r
              <div class="action-buttons">\r
                <button class="btn-icon btn-view" (click)="viewDetails(student)" title="Lihat Detail">\r
                  \u{1F441}\uFE0F\r
                </button>\r
                <button class="btn-icon btn-payment-history" (click)="viewPaymentHistory(student)"\r
                  title="Riwayat Pembayaran">\r
                  \u{1F4B3}\r
                </button>\r
                <button class="btn-icon btn-edit" (click)="openModal(student)" title="Edit">\r
                  \u270F\uFE0F\r
                </button>\r
                <button class="btn-icon btn-delete" (click)="deleteStudent(student)" title="Hapus">\r
                  \u{1F5D1}\uFE0F\r
                </button>\r
              </div>\r
            </td>\r
          </tr>\r
        </tbody>\r
      </table>\r
    </div>\r
  </div>\r
\r
  <!-- Empty State -->\r
  <div *ngIf="!isLoading && filteredStudents.length === 0" class="empty-state">\r
    <div class="empty-icon">\u{1F4ED}</div>\r
    <h3>Tidak ada siswa</h3>\r
    <p>Mulai dengan menambahkan siswa baru</p>\r
    <button class="btn-add" (click)="openModal()">\u2795 Tambah Siswa</button>\r
  </div>\r
\r
  <!-- Pagination -->\r
  <div *ngIf="!isLoading && totalPages > 1" class="pagination-section">\r
    <button class="page-btn" [disabled]="currentPage === 1" (click)="changePage(currentPage - 1)">\r
      \u2190 Sebelumnya\r
    </button>\r
\r
    <div class="page-numbers">\r
      <button *ngFor="let page of getPageNumbers()" class="page-num" [class.active]="page === currentPage"\r
        (click)="changePage(page)">\r
        {{ page }}\r
      </button>\r
    </div>\r
\r
    <button class="page-btn" [disabled]="currentPage === totalPages" (click)="changePage(currentPage + 1)">\r
      Selanjutnya \u2192\r
    </button>\r
  </div>\r
\r
  <!-- ==================== MODAL: ADD/EDIT STUDENT ==================== -->\r
  <div *ngIf="showModal" class="modal-overlay" (click)="closeModal()">\r
    <div class="modal-content modal-large" (click)="$event.stopPropagation()">\r
      <div class="modal-header">\r
        <h2>{{ isEditMode ? '\u270F\uFE0F Edit Siswa' : '\u2728 Tambah Siswa Baru' }}</h2>\r
        <button class="btn-close" (click)="closeModal()">\u2715</button>\r
      </div>\r
\r
      <div class="modal-body">\r
        <!-- \u2705 PHOTO UPLOAD SECTION - UNTUK SEMUA MODE (ADD/EDIT) -->\r
        <div class="photo-upload-container">\r
          <div class="photo-preview">\r
            <div class="preview-image-wrapper">\r
              <img *ngIf="photoPreview || studentForm.photo"\r
                [src]="photoPreview || getPhotoUrl(studentForm.photo || undefined)"\r
                alt="{{ studentForm.fullName || 'Foto Siswa' }}" class="preview-image" (error)="onImageError($event)" />\r
              <div *ngIf="!photoPreview && !studentForm.photo" class="preview-placeholder">\r
                <span class="placeholder-icon">\u{1F4F7}</span>\r
                <p>Tambah Foto Siswa</p>\r
              </div>\r
            </div>\r
          </div>\r
\r
          <div class="upload-controls">\r
            <label class="btn-upload">\r
              <span>\u{1F4E4} Pilih Foto</span>\r
              <input type="file" accept="image/*" (change)="onPhotoSelected($event)" [disabled]="isLoading"\r
                style="display: none" />\r
            </label>\r
\r
            <button *ngIf="photoPreview || studentForm.photo" type="button" class="btn-remove"\r
              (click)="clearPhotoPreview()" [disabled]="isLoading">\r
              \u{1F5D1}\uFE0F Hapus Foto\r
            </button>\r
\r
            <p class="upload-hint">\u{1F4A1} Format: JPG, PNG, WebP | Max: 5MB (Auto Compress)</p>\r
          </div>\r
        </div>\r
\r
        <!-- FORM DATA -->\r
        <form class="student-form">\r
          <!-- Row 1: Nama & Tanggal Lahir -->\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>Nama Lengkap *</label>\r
              <input type="text" [(ngModel)]="studentForm.fullName" name="fullName" placeholder="Masukkan nama lengkap"\r
                class="form-input">\r
            </div>\r
            <div class="form-group">\r
              <label for="shortName">Nama Panggilan</label>\r
              <input type="text" id="shortName" [(ngModel)]="studentForm.shortName" name="shortName" class="form-input"\r
                placeholder="Masukkan nama panggilan" />\r
            </div>\r
            <div class="form-group">\r
              <label>Tanggal Lahir *</label>\r
              <input type="date" [(ngModel)]="studentForm.dateOfBirth" name="dateOfBirth" class="form-input">\r
              <small *ngIf="studentForm.dateOfBirth">\r
                Umur: {{ calculateAge(studentForm.dateOfBirth) }} tahun\r
              </small>\r
            </div>\r
          </div>\r
\r
          <!-- Row 2: Jenis Kelamin & Nomor Telepon -->\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>Jenis Kelamin *</label>\r
              <select [(ngModel)]="studentForm.gender" name="gender" class="form-input">\r
                <option value="Laki-laki">Laki-laki</option>\r
                <option value="Perempuan">Perempuan</option>\r
              </select>\r
            </div>\r
            <div class="form-group">\r
              <label>No. Telepon/WhatsApp *</label>\r
              <input type="tel" [(ngModel)]="studentForm.phone" name="phone" placeholder="08xxxxxxxxxx"\r
                class="form-input">\r
            </div>\r
          </div>\r
\r
          <!-- Row 3: Nama Orang Tua & Email -->\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>Nama Orang Tua/Wali *</label>\r
              <input type="text" [(ngModel)]="studentForm.parentName" name="parentName" placeholder="Nama orang tua"\r
                class="form-input">\r
            </div>\r
            <div class="form-group">\r
              <label>Email</label>\r
              <input type="email" [(ngModel)]="studentForm.email" name="email" placeholder="email@example.com"\r
                class="form-input">\r
            </div>\r
          </div>\r
\r
          <!-- Alamat -->\r
          <div class="form-group full-width">\r
            <label>Alamat Lengkap *</label>\r
            <textarea [(ngModel)]="studentForm.address" name="address" placeholder="Jalan, Kelurahan, Kecamatan, Kota"\r
              rows="3" class="form-textarea"></textarea>\r
          </div>\r
\r
          <!-- Row 4: Program Type & Category -->\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>Tipe Program *</label>\r
              <select [(ngModel)]="studentForm.programType" name="programType" (change)="onProgramTypeChange()"\r
                class="form-input">\r
                <option *ngFor="let prog of getProgramTypesForForm()" [value]="prog.value">\r
                  {{ prog.label }}\r
                </option>\r
              </select>\r
            </div>\r
            <div class="form-group">\r
              <label>Kategori Program *</label>\r
              <select [(ngModel)]="studentForm.programCategory" name="programCategory" class="form-input">\r
                <option *ngFor="let cat of getCategoriesForForm()" [value]="cat">\r
                  {{ cat }}\r
                </option>\r
              </select>\r
            </div>\r
          </div>\r
\r
          <!-- Row 5: Hari & Lokasi Latihan -->\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>Hari Latihan *</label>\r
              <select [(ngModel)]="studentForm.trainingDay" name="trainingDay" class="form-input">\r
                <option *ngFor="let day of trainingDays" [value]="day">\r
                  {{ day }}\r
                </option>\r
              </select>\r
            </div>\r
            <div class="form-group">\r
              <label>Lokasi Kolam *</label>\r
              <input type="text" [(ngModel)]="studentForm.poolLocation" name="poolLocation"\r
                placeholder="Contoh: Jl. Raya Lidah Kulon No.309" class="form-input">\r
            </div>\r
          </div>\r
\r
          <!-- Row 6: Status Pembayaran & Dapatkan Info -->\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>\u{1F3CA} Jumlah Sesi Latihan/Bulan *</label>\r
              <input type="number" [(ngModel)]="studentForm.sessions" name="sessions" min="1" max="100"\r
                placeholder="Contoh: 4, 8, 12" class="form-input" required>\r
              <small class="help-text">\r
                \u2705 Masukkan jumlah sesi yang direncanakan per bulan (min: 1, max: 100)\r
              </small>\r
            </div>\r
            <div class="form-group">\r
              <label>Status Pembayaran</label>\r
              <select [(ngModel)]="studentForm.paymentStatus" name="paymentStatus" class="form-input">\r
                <option value="Lunas">\u2705 Lunas</option>\r
                <option value="Cicilan">\u23F3 Cicilan</option>\r
                <option value="Belum Bayar">\u274C Belum Bayar</option>\r
              </select>\r
            </div>\r
            <div class="form-group">\r
              <label>Dapatkan Info Dari</label>\r
              <select [(ngModel)]="studentForm.knownFrom" name="knownFrom" class="form-input">\r
                <option value="Instagram">\u{1F4F1} Instagram</option>\r
                <option value="TikTok">\u{1F3B5} TikTok</option>\r
                <option value="Facebook">f Facebook</option>\r
                <option value="WhatsApp">\u{1F4AC} WhatsApp</option>\r
                <option value="Teman/Keluarga">\u{1F465} Teman/Keluarga</option>\r
                <option value="Google">\u{1F50D} Google</option>\r
                <option value="Lainnya">Lainnya</option>\r
              </select>\r
            </div>\r
          </div>\r
\r
          <!-- Kondisi Kesehatan & Alergi -->\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label>Kondisi Kesehatan</label>\r
              <textarea [(ngModel)]="studentForm.healthCondition" name="healthCondition"\r
                placeholder="Masukkan kondisi kesehatan (opsional)" rows="2" class="form-textarea"></textarea>\r
            </div>\r
            <div class="form-group">\r
              <label>Alergi</label>\r
              <textarea [(ngModel)]="studentForm.allergies" name="allergies" placeholder="Masukkan alergi (opsional)"\r
                rows="2" class="form-textarea"></textarea>\r
            </div>\r
          </div>\r
        </form>\r
      </div>\r
\r
      <div class="modal-footer">\r
        <button class="btn-cancel" (click)="closeModal()" [disabled]="isLoading">Batal</button>\r
        <button class="btn-save" (click)="saveStudent()" [disabled]="isLoading">\r
          {{ isLoading ? '\u23F3 Menyimpan...' : '\u2713 Simpan' }}\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
\r
\r
  <!-- ==================== MODAL: VIEW DETAILS ==================== -->\r
  <!-- frontend/src/app/pages/sidebar/students/students.html -->\r
\r
  <!-- ==================== MODAL: VIEW DETAILS ==================== -->\r
  <div *ngIf="selectedStudent" class="modal-overlay" (click)="closeDetails()">\r
    <div class="modal-content modal-details" (click)="$event.stopPropagation()">\r
      <div class="modal-header">\r
        <h2>\u{1F4CB} Detail Siswa</h2>\r
        <button class="btn-close" (click)="closeDetails()">\u2715</button>\r
      </div>\r
\r
      <div class="modal-body details-body">\r
        <!-- Photo Display -->\r
        <div class="student-photo-section" *ngIf="selectedStudent?.photo">\r
          <div class="student-photo-display">\r
            <img [src]="getPhotoUrl(selectedStudent.photo)" alt="{{ selectedStudent.fullName }}" class="detail-photo"\r
              (error)="onImageError($event)" loading="lazy" />\r
          </div>\r
        </div>\r
\r
        <div class="detail-grid">\r
          <div class="detail-item">\r
            <span class="detail-label">Nama</span>\r
            <span class="detail-value">{{ selectedStudent.fullName }}</span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">ID Siswa</span>\r
            <span class="detail-value">{{ selectedStudent.studentId }}</span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">Jenis Kelamin</span>\r
            <span class="detail-value">{{ selectedStudent.gender }}</span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">Umur</span>\r
            <span class="detail-value">{{ calculateAge(selectedStudent.dateOfBirth) }} tahun</span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">Telepon</span>\r
            <span class="detail-value">{{ selectedStudent.phone }}</span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">Email</span>\r
            <span class="detail-value">{{ selectedStudent.email || '-' }}</span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">Program</span>\r
            <span class="detail-value">{{ selectedStudent.programCategory }}</span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">Hari Latihan</span>\r
            <span class="detail-value">{{ selectedStudent.trainingDay }}</span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">Jumlah Latihan</span>\r
            <span class="detail-value">{{ selectedStudent.sessions }}</span>\r
          </div>\r
\r
          <div class="detail-item">\r
            <span class="detail-label">Status Pembayaran</span>\r
            <span class="detail-value badge" [ngClass]="getPaymentStatusBadgeClass(selectedStudent.paymentStatus)">\r
              {{ selectedStudent.paymentStatus }}\r
            </span>\r
          </div>\r
          <div class="detail-item">\r
            <span class="detail-label">Latihan Bulan Ini</span>\r
            <span class="detail-value training-count">{{ getTrainingCount(selectedStudent._id ||\r
              selectedStudent.studentId) }} sesi</span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="modal-footer">\r
        <button class="btn-cancel" (click)="closeDetails()">Tutup</button>\r
        <button class="btn-secondary" (click)="viewPaymentHistory(selectedStudent); closeDetails()"\r
          title="Lihat Pembayaran">\r
          \u{1F4B3} Riwayat Pembayaran\r
        </button>\r
        <!-- \u2705 NEW: Reset Counter Button -->\r
        <button class="btn-warning" (click)="openResetCounterModal(selectedStudent); closeDetails()"\r
          title="Reset Jumlah Latihan">\r
          \u{1F504} Reset Latihan\r
        </button>\r
        <button class="btn-edit" (click)="openModal(selectedStudent); closeDetails()">\u270F\uFE0F Edit</button>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- ==================== MODAL: RESET COUNTER ==================== -->\r
  <!-- \u2705 NEW: Simple Reset Counter Modal -->\r
  <div *ngIf="showResetCounterModal" class="modal-overlay" (click)="closeResetCounterModal()">\r
    <div class="modal-content modal-reset-counter" (click)="$event.stopPropagation()">\r
      <div class="modal-header">\r
        <h2>\u{1F504} Reset Jumlah Latihan</h2>\r
        <button class="btn-close" (click)="closeResetCounterModal()">\u2715</button>\r
      </div>\r
\r
      <div class="modal-body">\r
        <div class="reset-counter-info">\r
          <div class="info-section">\r
            <h3>{{ resetCounterForm.studentName }}</h3>\r
            <p class="student-id">{{ resetCounterForm.studentId }}</p>\r
          </div>\r
\r
          <!-- Current Count Display -->\r
          <div class="current-count-display">\r
            <div class="count-card">\r
              <span class="count-icon">\u{1F3CA}</span>\r
              <div class="count-content">\r
                <span class="count-label">Jumlah Latihan Bulan Ini</span>\r
                <span class="count-value">{{ resetCounterForm.currentCount }}</span>\r
              </div>\r
            </div>\r
          </div>\r
\r
          <!-- Warning Message -->\r
          <div class="warning-box">\r
            <h4>\u26A0\uFE0F Perhatian!</h4>\r
            <p>\r
              Ketika Anda mereset, jumlah latihan untuk bulan ini akan dikosongkan dan direset ke 0.\r
            </p>\r
            <p>\r
              <strong>Tindakan ini tidak dapat dibatalkan.</strong>\r
            </p>\r
          </div>\r
\r
          <!-- Confirmation Checkbox -->\r
          <div class="confirmation-section">\r
            <label class="checkbox-label">\r
              <input type="checkbox" [(ngModel)]="resetCounterForm.confirmReset" class="checkbox-input">\r
              <span>Saya setuju untuk mereset jumlah latihan siswa ini</span>\r
            </label>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div class="modal-footer">\r
        <button class="btn-cancel" (click)="closeResetCounterModal()" [disabled]="isLoading">\r
          Batal\r
        </button>\r
        <button class="btn-danger" (click)="resetTrainingCount()"\r
          [disabled]="isLoading || !resetCounterForm.confirmReset">\r
          {{ isLoading ? '\u23F3 Mereset...' : '\u{1F504} Reset Sekarang' }}\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
\r
\r
  <!-- ==================== MODAL: PAYMENT HISTORY ==================== -->\r
  <div *ngIf="showPaymentModal && selectedPaymentStudent" class="modal-overlay" (click)="closePaymentHistory()">\r
    <div class="modal-content modal-payment-history" (click)="$event.stopPropagation()">\r
\r
      <!-- Modal Header -->\r
      <div class="modal-header">\r
        <div class="payment-header-content">\r
          <h2>\u{1F4B3} Riwayat Pembayaran & Latihan</h2>\r
          <p class="payment-student-info">\r
            <strong>{{ selectedPaymentStudent.fullName }}</strong>\r
            <span class="student-id">({{ selectedPaymentStudent.studentId }})</span>\r
          </p>\r
        </div>\r
        <button class="btn-close" (click)="closePaymentHistory()">\u2715</button>\r
      </div>\r
\r
      <!-- Modal Body -->\r
      <div class="modal-body payment-body">\r
\r
        <!-- QUICK INFO CARDS -->\r
        <div class="quick-info-cards">\r
          <div class="info-card">\r
            <span class="info-icon">\u{1F4C5}</span>\r
            <div class="info-content">\r
              <span class="info-label">Pembayaran Terakhir</span>\r
              <span class="info-value">\r
                {{ selectedPaymentStudent.paymentHistory && selectedPaymentStudent.paymentHistory.length > 0\r
                ? formatDate(selectedPaymentStudent.paymentHistory[0].paymentDate)\r
                : 'Belum ada pembayaran' }}\r
              </span>\r
            </div>\r
          </div>\r
\r
          <div class="info-card">\r
            <span class="info-icon">\u{1F3CA}</span>\r
            <div class="info-content">\r
              <span class="info-label">Latihan Bulan Ini</span>\r
              <span class="info-value">{{ getTrainingCount(selectedPaymentStudent._id!) }} kali</span>\r
            </div>\r
          </div>\r
\r
          <div class="info-card">\r
            <span class="info-icon">\u{1F4B0}</span>\r
            <div class="info-content">\r
              <span class="info-label">Status Pembayaran</span>\r
              <span class="info-value badge" [ngClass]="{\r
                'badge-success': selectedPaymentStudent.paymentStatus === 'Lunas',\r
                'badge-warning': selectedPaymentStudent.paymentStatus === 'Cicilan',\r
                'badge-danger': selectedPaymentStudent.paymentStatus === 'Belum Bayar'\r
              }">\r
                {{ selectedPaymentStudent.paymentStatus }}\r
              </span>\r
            </div>\r
          </div>\r
\r
          <div class="info-card">\r
            <span class="info-icon">\u{1F4F1}</span>\r
            <div class="info-content">\r
              <span class="info-label">Kontak</span>\r
              <span class="info-value">{{ selectedPaymentStudent.phone }}</span>\r
            </div>\r
          </div>\r
        </div>\r
\r
        <!-- ACTION BUTTONS -->\r
        <div class="reminder-actions">\r
          <button type="button" class="btn btn-whatsapp" (click)="sendWhatsAppReminder(selectedPaymentStudent)"\r
            [disabled]="isLoading || !selectedPaymentStudent.phone" title="Kirim pengingat ke WhatsApp gateway">\r
            \u{1F4AC} Kirim Pengingat WhatsApp\r
          </button>\r
\r
          <button type="button" class="btn btn-secondary" (click)="copyReminderMessage(selectedPaymentStudent)"\r
            title="Copy pesan ke clipboard">\r
            \u{1F4CB} Copy Pesan\r
          </button>\r
        </div>\r
\r
        <!-- ADD PAYMENT SECTION -->\r
        <div class="payment-section add-payment-section">\r
          <div class="section-header">\r
            <h3>\u2795 Tambah Pembayaran Baru</h3>\r
          </div>\r
\r
          <div class="payment-form">\r
            <!-- Row 1: Tanggal & Jumlah -->\r
            <div class="form-row">\r
              <div class="form-group">\r
                <label for="paymentDate">Tanggal Pembayaran *</label>\r
                <input id="paymentDate" type="date" [(ngModel)]="paymentForm.paymentDate" name="paymentDate"\r
                  class="form-input">\r
              </div>\r
              <div class="form-group">\r
                <label for="amount">Jumlah (Rp) *</label>\r
                <input id="amount" type="number" [(ngModel)]="paymentForm.amount" name="amount" placeholder="0"\r
                  class="form-input" min="0">\r
              </div>\r
            </div>\r
\r
            <!-- Row 2: Metode & Catatan -->\r
            <div class="form-row">\r
              <div class="form-group">\r
                <label for="paymentMethod">Metode Pembayaran</label>\r
                <select id="paymentMethod" [(ngModel)]="paymentForm.paymentMethod" name="paymentMethod"\r
                  class="form-input">\r
                  <option value="Transfer">\u{1F3E6} Transfer Bank</option>\r
                  <option value="Tunai">\u{1F4B5} Tunai</option>\r
                  <option value="E-Wallet">\u{1F4F1} E-Wallet</option>\r
                </select>\r
              </div>\r
              <div class="form-group">\r
                <label for="notes">Catatan</label>\r
                <input id="notes" type="text" [(ngModel)]="paymentForm.notes" name="notes"\r
                  placeholder="Catatan tambahan (opsional)" class="form-input">\r
              </div>\r
            </div>\r
\r
            <!-- Submit Button -->\r
            <div class="form-actions">\r
              <button class="btn-save" (click)="addPayment()" [disabled]="isLoading">\r
                <span *ngIf="!isLoading">\u2795 Tambah Pembayaran</span>\r
                <span *ngIf="isLoading">\u23F3 Menyimpan...</span>\r
              </button>\r
            </div>\r
          </div>\r
        </div>\r
\r
        <!-- PAYMENT HISTORY SECTION -->\r
        <div class="payment-section history-section">\r
          <div class="section-header">\r
            <h3>\u{1F4CB} Riwayat Pembayaran</h3>\r
            <span class="record-count">{{ selectedPaymentStudent.paymentHistory?.length || 0 }} transaksi</span>\r
          </div>\r
\r
          <!-- Payment History Table -->\r
          <div\r
            *ngIf="selectedPaymentStudent.paymentHistory && selectedPaymentStudent.paymentHistory.length > 0; else noPaymentHistory"\r
            class="payment-history-table">\r
            <table class="payment-table">\r
              <thead>\r
                <tr>\r
                  <th class="col-no">No</th>\r
                  <th class="col-date">Tanggal</th>\r
                  <th class="col-method">Metode</th>\r
                  <th class="col-amount">Jumlah</th>\r
                  <th class="col-notes">Catatan</th>\r
                  <th class="col-action">Aksi</th>\r
                </tr>\r
              </thead>\r
              <tbody>\r
                <tr *ngFor="let payment of selectedPaymentStudent.paymentHistory; let i = index" class="payment-row">\r
                  <td class="col-no">{{ i + 1 }}</td>\r
                  <td class="col-date">\r
                    <span class="date-badge">{{ payment.paymentDate | date:'dd/MM/yyyy' }}</span>\r
                  </td>\r
                  <td class="col-method">\r
                    <span class="method-badge">\r
                      {{ getPaymentMethodIcon(payment.paymentMethod) }} {{ payment.paymentMethod }}\r
                    </span>\r
                  </td>\r
                  <td class="col-amount">\r
                    <span class="amount-badge">Rp {{ payment.amount | number:'0.0-0' }}</span>\r
                  </td>\r
                  <td class="col-notes">\r
                    <span class="notes-text">{{ payment.notes || '-' }}</span>\r
                  </td>\r
                  <td class="col-action">\r
                    <button class="btn-icon btn-delete-payment" (click)="deletePayment(payment._id)"\r
                      title="Hapus pembayaran" [disabled]="isLoading">\r
                      \u{1F5D1}\uFE0F\r
                    </button>\r
                  </td>\r
                </tr>\r
              </tbody>\r
            </table>\r
          </div>\r
\r
          <!-- Empty State -->\r
          <ng-template #noPaymentHistory>\r
            <div class="empty-state-payment">\r
              <div class="empty-icon">\u{1F4ED}</div>\r
              <p>Belum ada riwayat pembayaran</p>\r
            </div>\r
          </ng-template>\r
        </div>\r
\r
        <!-- PAYMENT SUMMARY SECTION -->\r
        <div class="payment-section summary-section">\r
          <div class="summary-grid">\r
            <div class="summary-item">\r
              <span class="summary-label">Total Pembayaran</span>\r
              <span class="summary-value">Rp {{ getTotalPayment(selectedPaymentStudent.paymentHistory) | number:'0.0-0'\r
                }}</span>\r
            </div>\r
            <div class="summary-item">\r
              <span class="summary-label">Status Pembayaran</span>\r
              <span class="summary-value"\r
                [ngClass]="'badge-' + getPaymentStatusBadgeClass(selectedPaymentStudent.paymentStatus)">\r
                {{ selectedPaymentStudent.paymentStatus }}\r
              </span>\r
            </div>\r
            <div class="summary-item">\r
              <span class="summary-label">Jumlah Transaksi</span>\r
              <span class="summary-value">{{ selectedPaymentStudent.paymentHistory?.length || 0 }} transaksi</span>\r
            </div>\r
          </div>\r
        </div>\r
\r
      </div>\r
\r
      <!-- Modal Footer -->\r
      <div class="modal-footer">\r
        <button class="btn-cancel" (click)="closePaymentHistory()">Tutup</button>\r
      </div>\r
\r
    </div>\r
  </div>\r
\r
  <!-- Notification -->\r
  <div *ngIf="showNotification" class="notification" [ngClass]="'notification-' + notificationType">\r
    <span class="notification-message">{{ notificationMessage }}</span>\r
  </div>\r
</div>`, styles: [`/* src/app/pages/sidebar/students/students.scss */
.students-container {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  background: #f5f7fa;
  min-height: 100vh;
}
.students-container .page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}
.students-container .page-header .header-left h1 {
  font-size: 2rem;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0 0 0.5rem 0;
  font-weight: 700;
}
.students-container .page-header .header-left p {
  color: #666;
  margin: 0;
  font-size: 0.95rem;
}
.students-container .page-header .btn-add {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  border: none;
  padding: 0.875rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}
.students-container .page-header .btn-add:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}
.students-container .page-header .btn-add:active {
  transform: translateY(0);
}
.students-container .stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}
.students-container .stats-grid .stat-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}
.students-container .stats-grid .stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}
.students-container .stats-grid .stat-card .stat-icon {
  font-size: 2.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
}
.students-container .stats-grid .stat-card .stat-info h3 {
  font-size: 2rem;
  margin: 0 0 0.25rem 0;
  font-weight: 700;
}
.students-container .stats-grid .stat-card .stat-info p {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
}
.students-container .stats-grid .stat-card.active .stat-icon {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
}
.students-container .stats-grid .stat-card.active .stat-info h3 {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.students-container .stats-grid .stat-card.paid .stat-icon {
  background:
    linear-gradient(
      135deg,
      #4facfe 0%,
      #00f2fe 100%);
  color: white;
}
.students-container .stats-grid .stat-card.paid .stat-info h3 {
  color: #00f2fe;
}
.students-container .stats-grid .stat-card.pending .stat-icon {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
  color: white;
}
.students-container .stats-grid .stat-card.pending .stat-info h3 {
  color: #f5576c;
}
.students-container .stats-grid .stat-card.partial .stat-icon {
  background:
    linear-gradient(
      135deg,
      #fa709a 0%,
      #fee140 100%);
  color: white;
}
.students-container .stats-grid .stat-card.partial .stat-info h3 {
  color: #fa709a;
}
.students-container .filter-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}
.students-container .filter-section .search-box {
  flex: 1;
  min-width: 300px;
}
.students-container .filter-section .search-box .search-input {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  transition: all 0.3s ease;
}
.students-container .filter-section .search-box .search-input::placeholder {
  color: #bbb;
}
.students-container .filter-section .search-box .search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container .filter-section .filter-group {
  display: flex;
  gap: 1rem;
}
.students-container .filter-section .filter-group .filter-select {
  padding: 0.875rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #333;
}
.students-container .filter-section .filter-group .filter-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container .loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.students-container .loading-state .spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
.students-container .loading-state p {
  margin-top: 1rem;
  color: #666;
  font-weight: 500;
}
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.students-container .table-section {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 2rem;
}
.students-container .table-section .table-wrapper {
  overflow-x: auto;
}
.students-container .students-table {
  width: 100%;
  border-collapse: collapse;
}
.students-container .students-table thead {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
}
.students-container .students-table thead th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.students-container .students-table thead th.col-no {
  width: 50px;
  text-align: center;
}
.students-container .students-table thead th.col-photo {
  width: 70px;
  text-align: center;
}
.students-container .students-table thead th.col-action {
  width: 150px;
  text-align: center;
}
.students-container .students-table tbody tr {
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.2s ease;
}
.students-container .students-table tbody tr:hover {
  background: #f8f9ff;
}
.students-container .students-table tbody tr td {
  padding: 1rem;
  font-size: 0.95rem;
  color: #333;
}
.students-container .students-table tbody tr td.col-no {
  text-align: center;
  color: #999;
  font-weight: 600;
}
.students-container .students-table tbody tr td.col-photo {
  text-align: center;
}
.students-container .students-table tbody tr td.col-training {
  text-align: center;
}
.students-container .students-table tbody tr td.col-action {
  text-align: center;
}
.students-container .photo-thumbnail {
  width: 50px;
  height: 50px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid rgba(102, 126, 234, 0.2);
  flex-shrink: 0;
}
.students-container .photo-thumbnail .photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}
.students-container .photo-thumbnail .photo-placeholder-mini {
  font-size: 24px;
  color: white;
  line-height: 1;
}
.students-container .photo-thumbnail:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  border-color: rgba(102, 126, 234, 0.6);
}
.students-container .badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
}
.students-container .badge.badge-success {
  background:
    linear-gradient(
      135deg,
      #4facfe 0%,
      #00f2fe 100%);
  color: white;
}
.students-container .badge.badge-danger {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
  color: white;
}
.students-container .badge.badge-warning {
  background:
    linear-gradient(
      135deg,
      #fa709a 0%,
      #fee140 100%);
  color: white;
}
.students-container .badge.badge-secondary {
  background: #e0e0e0;
  color: #333;
}
.students-container .id-badge {
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-family: "Courier New", monospace;
  font-weight: 600;
}
.students-container .student-name {
  font-weight: 600;
  color: #333;
}
.students-container .training-display {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.students-container .training-display .training-number {
  font-weight: 700;
  font-size: 16px;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.students-container .training-display .training-label {
  font-size: 12px;
  color: #999;
}
.students-container .action-buttons {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  flex-wrap: wrap;
}
.students-container .btn-icon {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.students-container .btn-icon.btn-view {
  background: #e3f2fd;
  color: #1976d2;
}
.students-container .btn-icon.btn-view:hover:not(:disabled) {
  background: #1976d2;
  color: white;
  transform: scale(1.1);
}
.students-container .btn-icon.btn-payment-history {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.1254901961) 0%,
      rgba(118, 75, 162, 0.1254901961) 100%);
  color: #667eea;
}
.students-container .btn-icon.btn-payment-history:hover:not(:disabled) {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  transform: scale(1.1);
}
.students-container .btn-icon.btn-edit {
  background: #fff3e0;
  color: #f57c00;
}
.students-container .btn-icon.btn-edit:hover:not(:disabled) {
  background: #f57c00;
  color: white;
  transform: scale(1.1);
}
.students-container .btn-icon.btn-delete {
  background: #ffebee;
  color: #c62828;
}
.students-container .btn-icon.btn-delete:hover:not(:disabled) {
  background: #c62828;
  color: white;
  transform: scale(1.1);
}
.students-container .btn-icon:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.students-container .pagination-section {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}
.students-container .pagination-section .page-btn {
  padding: 0.75rem 1.25rem;
  border: 2px solid #667eea;
  background: white;
  color: #667eea;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}
.students-container .pagination-section .page-btn:hover:not(:disabled) {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
}
.students-container .pagination-section .page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.students-container .pagination-section .page-numbers {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.students-container .pagination-section .page-numbers .page-num {
  width: 36px;
  height: 36px;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
}
.students-container .pagination-section .page-numbers .page-num:hover {
  border-color: #667eea;
  color: #667eea;
}
.students-container .pagination-section .page-numbers .page-num.active {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  border-color: transparent;
}
.students-container .empty-state {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.students-container .empty-state .empty-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
}
.students-container .empty-state h3 {
  color: #333;
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
}
.students-container .empty-state p {
  color: #666;
  margin-bottom: 2rem;
  font-size: 1rem;
}
.students-container .empty-state-payment {
  text-align: center;
  padding: 2rem;
  background: #f8f9ff;
  border-radius: 12px;
}
.students-container .empty-state-payment .empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}
.students-container .empty-state-payment p {
  color: #666;
  margin: 0;
}
.students-container .modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
  overflow-y: auto;
  -webkit-backdrop-filter: blur(2px);
  backdrop-filter: blur(2px);
  animation: fadeIn 0.3s ease-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.students-container .modal-content {
  background: white;
  border-radius: 16px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
.students-container .modal-content.modal-large {
  max-width: 900px;
}
.students-container .modal-content.modal-details {
  max-width: 700px;
}
.students-container .modal-content.modal-payment-history {
  max-width: 950px;
  max-height: 95vh;
}
.students-container .modal-content::-webkit-scrollbar {
  width: 8px;
}
.students-container .modal-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}
.students-container .modal-content::-webkit-scrollbar-thumb {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  border-radius: 10px;
}
.students-container .modal-content::-webkit-scrollbar-thumb:hover {
  background:
    linear-gradient(
      135deg,
      #764ba2 0%,
      #667eea 100%);
}
.students-container .modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  border-radius: 16px 16px 0 0;
  flex-shrink: 0;
}
.students-container .modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}
.students-container .modal-header .payment-header-content {
  flex: 1;
}
.students-container .modal-header .payment-header-content h2 {
  margin: 0 0 0.5rem;
}
.students-container .modal-header .payment-header-content .payment-student-info {
  margin: 0;
  font-size: 14px;
  opacity: 0.95;
  font-weight: 500;
}
.students-container .modal-header .payment-header-content .payment-student-info strong {
  font-weight: 700;
}
.students-container .modal-header .payment-header-content .payment-student-info .student-id {
  margin-left: 0.5rem;
  opacity: 0.8;
}
.students-container .modal-header .btn-close {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
}
.students-container .modal-header .btn-close:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg);
}
.students-container .modal-header .btn-close:active {
  transform: rotate(90deg) scale(0.95);
}
.students-container .modal-body {
  padding: 2rem;
  flex: 1;
  overflow-y: auto;
}
.students-container .modal-body::-webkit-scrollbar {
  width: 8px;
}
.students-container .modal-body::-webkit-scrollbar-track {
  background: transparent;
}
.students-container .modal-body::-webkit-scrollbar-thumb {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  border-radius: 10px;
}
.students-container .details-body .detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}
.students-container .payment-body {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.students-container .photo-upload-container {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  padding: 2rem;
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.062745098) 0%,
      rgba(118, 75, 162, 0.062745098) 100%);
  border-radius: 12px;
  margin-bottom: 2rem;
  border: 2px solid rgba(102, 126, 234, 0.2);
}
.students-container .photo-upload-container .photo-preview {
  flex-shrink: 0;
}
.students-container .photo-upload-container .photo-preview .preview-image-wrapper {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}
.students-container .photo-upload-container .photo-preview .preview-image-wrapper .preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.students-container .photo-upload-container .photo-preview .preview-image-wrapper .preview-image:hover {
  transform: scale(1.05);
}
.students-container .photo-upload-container .photo-preview .preview-image-wrapper .preview-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-align: center;
  width: 100%;
  height: 100%;
  color: white;
}
.students-container .photo-upload-container .photo-preview .preview-image-wrapper .preview-placeholder .placeholder-icon {
  font-size: 48px;
  line-height: 1;
}
.students-container .photo-upload-container .photo-preview .preview-image-wrapper .preview-placeholder p {
  margin: 0;
  font-size: 11px;
  opacity: 0.9;
  font-weight: 500;
}
.students-container .photo-upload-container .upload-controls {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
}
.students-container .photo-upload-container .upload-controls .btn-upload,
.students-container .photo-upload-container .upload-controls .btn-remove {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  width: fit-content;
}
.students-container .photo-upload-container .upload-controls .btn-upload:disabled,
.students-container .photo-upload-container .upload-controls .btn-remove:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.students-container .photo-upload-container .upload-controls .btn-upload {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}
.students-container .photo-upload-container .upload-controls .btn-upload span {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.students-container .photo-upload-container .upload-controls .btn-upload:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}
.students-container .photo-upload-container .upload-controls .btn-remove {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
  color: white;
}
.students-container .photo-upload-container .upload-controls .btn-remove:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(249, 147, 251, 0.4);
}
.students-container .photo-upload-container .upload-controls .upload-hint {
  font-size: 0.85rem;
  color: #666;
  margin: 0;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 6px;
  border-left: 4px solid #667eea;
}
.students-container .student-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.students-container .student-form .form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
.students-container .student-form .form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.students-container .student-form .form-group label {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.students-container .student-form .form-group .form-input,
.students-container .student-form .form-group .form-textarea {
  padding: 0.875rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
  background: white;
  color: #333;
}
.students-container .student-form .form-group .form-input::placeholder,
.students-container .student-form .form-group .form-textarea::placeholder {
  color: #bbb;
}
.students-container .student-form .form-group .form-input:focus,
.students-container .student-form .form-group .form-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container .student-form .form-group .form-input:disabled,
.students-container .student-form .form-group .form-textarea:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
  opacity: 0.7;
}
.students-container .student-form .form-group .form-textarea {
  resize: vertical;
  min-height: 80px;
}
.students-container .student-form .form-group small {
  font-size: 12px;
  color: #999;
  margin-top: 0.25rem;
}
.students-container .student-form .form-group.full-width {
  grid-column: 1/-1;
}
.students-container .student-photo-section {
  text-align: center;
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.062745098) 0%,
      rgba(118, 75, 162, 0.062745098) 100%);
  border-radius: 12px;
}
.students-container .student-photo-display {
  width: 150px;
  height: 150px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}
.students-container .student-photo-display .detail-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.students-container .detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}
.students-container .detail-grid .detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.students-container .detail-grid .detail-item .detail-label {
  font-size: 12px;
  color: #999;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.students-container .detail-grid .detail-item .detail-value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}
.students-container .detail-grid .detail-item .detail-value.badge {
  display: inline-block;
  width: fit-content;
}
.students-container .quick-info-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
.students-container .quick-info-cards .info-card {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.0823529412) 0%,
      rgba(118, 75, 162, 0.0823529412) 100%);
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #667eea;
  display: flex;
  gap: 1rem;
}
.students-container .quick-info-cards .info-card .info-icon {
  font-size: 24px;
  min-width: 32px;
}
.students-container .quick-info-cards .info-card .info-content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
}
.students-container .quick-info-cards .info-card .info-content .info-label {
  font-size: 12px;
  color: #999;
  font-weight: 600;
  text-transform: uppercase;
}
.students-container .quick-info-cards .info-card .info-content .info-value {
  font-size: 14px;
  color: #333;
  font-weight: 600;
}
.students-container .reminder-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}
.students-container .reminder-actions .btn {
  flex: 1;
  min-width: 150px;
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.students-container .reminder-actions .btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}
.students-container .reminder-actions .btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.students-container .reminder-actions .btn.btn-whatsapp {
  background:
    linear-gradient(
      135deg,
      #25d366 0%,
      rgba(37, 211, 102, 0.8666666667) 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
}
.students-container .reminder-actions .btn.btn-secondary {
  background: #e0e0e0;
  color: #666;
}
.students-container .reminder-actions .btn.btn-secondary:hover:not(:disabled) {
  background: #d0d0d0;
}
.students-container .payment-section {
  padding: 1.5rem;
  background: white;
  border-radius: 12px;
  border: 2px solid #f0f0f0;
}
.students-container .payment-section.add-payment-section {
  background:
    linear-gradient(
      135deg,
      rgba(79, 172, 254, 0.0823529412) 0%,
      rgba(0, 242, 254, 0.0823529412) 100%);
  border: 2px solid rgba(79, 172, 254, 0.3) !important;
}
.students-container .payment-section.history-section {
  background: white;
}
.students-container .payment-section.summary-section {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.062745098) 0%,
      rgba(118, 75, 162, 0.062745098) 100%);
  border: 2px solid rgba(102, 126, 234, 0.2) !important;
}
.students-container .payment-section .section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}
.students-container .payment-section .section-header h3 {
  margin: 0;
  font-size: 16px;
  color: #333;
  font-weight: 600;
}
.students-container .payment-section .section-header .record-count {
  font-size: 12px;
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.1254901961) 0%,
      rgba(118, 75, 162, 0.1254901961) 100%);
  color: #667eea;
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 600;
}
.students-container .payment-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.students-container .payment-form .form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 0.5rem;
}
.students-container .payment-form .form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.students-container .payment-form .form-group label {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.students-container .payment-form .form-group .form-input,
.students-container .payment-form .form-group .form-textarea {
  padding: 0.875rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
  background: white;
  color: #333;
}
.students-container .payment-form .form-group .form-input::placeholder,
.students-container .payment-form .form-group .form-textarea::placeholder {
  color: #bbb;
}
.students-container .payment-form .form-group .form-input:focus,
.students-container .payment-form .form-group .form-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container .payment-form .form-group .form-input:disabled,
.students-container .payment-form .form-group .form-textarea:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
  opacity: 0.7;
}
.students-container .payment-form .form-group .form-textarea {
  resize: vertical;
  min-height: 60px;
}
.students-container .payment-form .form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1.5rem;
}
.students-container .payment-form .form-actions .btn-save {
  background:
    linear-gradient(
      135deg,
      #4facfe 0%,
      #00f2fe 100%);
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}
.students-container .payment-form .form-actions .btn-save span {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.students-container .payment-form .form-actions .btn-save:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
}
.students-container .payment-form .form-actions .btn-save:active:not(:disabled) {
  transform: translateY(0);
}
.students-container .payment-form .form-actions .btn-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.students-container .payment-form .form-actions .btn-cancel {
  background: #e0e0e0;
  color: #666;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
}
.students-container .payment-form .form-actions .btn-cancel:hover:not(:disabled) {
  background: #d0d0d0;
}
.students-container .payment-form .form-actions .btn-cancel:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.students-container .form-input[type=date]::-webkit-calendar-picker-indicator,
.students-container .form-input[type=time]::-webkit-calendar-picker-indicator,
.students-container .form-input[type=number]::-webkit-calendar-picker-indicator {
  cursor: pointer;
  filter: invert(0.5);
  transition: all 0.2s ease;
}
.students-container .form-input[type=date]::-webkit-calendar-picker-indicator:hover,
.students-container .form-input[type=time]::-webkit-calendar-picker-indicator:hover,
.students-container .form-input[type=number]::-webkit-calendar-picker-indicator:hover {
  filter: invert(0.7);
}
.students-container .form-input[type=date]::-webkit-outer-spin-button,
.students-container .form-input[type=date]::-webkit-inner-spin-button,
.students-container .form-input[type=time]::-webkit-outer-spin-button,
.students-container .form-input[type=time]::-webkit-inner-spin-button,
.students-container .form-input[type=number]::-webkit-outer-spin-button,
.students-container .form-input[type=number]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.students-container .form-input[type=date][type=number],
.students-container .form-input[type=time][type=number],
.students-container .form-input[type=number][type=number] {
  -moz-appearance: textfield;
}
.students-container .form-input[type=select],
.students-container select.form-input {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.875rem center;
  background-size: 1.2em;
  padding-right: 2.5rem;
  cursor: pointer;
}
.students-container .form-input[type=select]:focus,
.students-container select.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.students-container .form-input[type=select] option,
.students-container select.form-input option {
  color: #333;
  background: white;
  padding: 0.5rem;
}
.students-container .form-input[type=select] option:checked,
.students-container select.form-input option:checked {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
}
@media (max-width: 768px) {
  .students-container .payment-form .form-row {
    grid-template-columns: 1fr;
  }
  .students-container .payment-form .form-actions {
    flex-direction: column;
    gap: 0.75rem;
  }
  .students-container .payment-form .form-actions .btn-save,
  .students-container .payment-form .form-actions .btn-cancel {
    width: 100%;
  }
}
@media (max-width: 480px) {
  .students-container .payment-form .form-group label {
    font-size: 12px;
  }
  .students-container .payment-form .form-group .form-input,
  .students-container .payment-form .form-group .form-textarea {
    padding: 0.75rem;
    font-size: 14px;
  }
  .students-container .payment-form .form-actions {
    flex-direction: column;
  }
  .students-container .payment-form .form-actions .btn-save,
  .students-container .payment-form .form-actions .btn-cancel {
    width: 100%;
    padding: 10px 16px;
    font-size: 0.9rem;
  }
}
.students-container .payment-history-table {
  overflow-x: auto;
  border-radius: 8px;
  margin-bottom: 1rem;
}
.students-container .payment-history-table .payment-table {
  width: 100%;
  border-collapse: collapse;
}
.students-container .payment-history-table .payment-table thead {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.0823529412) 0%,
      rgba(118, 75, 162, 0.0823529412) 100%);
}
.students-container .payment-history-table .payment-table thead th {
  padding: 0.75rem;
  text-align: left;
  font-weight: 600;
  color: #333;
  font-size: 12px;
  border-bottom: 2px solid #667eea;
}
.students-container .payment-history-table .payment-table thead th.col-no {
  width: 40px;
  text-align: center;
}
.students-container .payment-history-table .payment-table thead th.col-action {
  width: 50px;
  text-align: center;
}
.students-container .payment-history-table .payment-table tbody tr {
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.2s ease;
}
.students-container .payment-history-table .payment-table tbody tr:hover {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.031372549) 0%,
      rgba(118, 75, 162, 0.031372549) 100%);
}
.students-container .payment-history-table .payment-table tbody tr:last-child {
  border-bottom: none;
}
.students-container .payment-history-table .payment-table tbody tr td {
  padding: 0.75rem;
  font-size: 13px;
  color: #333;
}
.students-container .payment-history-table .payment-table tbody tr td.col-no {
  text-align: center;
  color: #999;
  font-weight: 600;
}
.students-container .payment-history-table .payment-table tbody tr td.col-action {
  text-align: center;
}
.students-container .payment-history-table .payment-table tbody tr td .date-badge,
.students-container .payment-history-table .payment-table tbody tr td .method-badge,
.students-container .payment-history-table .payment-table tbody tr td .amount-badge {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.students-container .payment-history-table .payment-table tbody tr td .date-badge {
  background:
    linear-gradient(
      135deg,
      rgba(79, 172, 254, 0.1254901961) 0%,
      rgba(0, 242, 254, 0.1254901961) 100%);
  color: #00a8cc;
}
.students-container .payment-history-table .payment-table tbody tr td .method-badge {
  background:
    linear-gradient(
      135deg,
      rgba(102, 126, 234, 0.1254901961) 0%,
      rgba(118, 75, 162, 0.1254901961) 100%);
  color: #667eea;
}
.students-container .payment-history-table .payment-table tbody tr td .amount-badge {
  background:
    linear-gradient(
      135deg,
      rgba(79, 172, 254, 0.1254901961) 0%,
      rgba(0, 242, 254, 0.1254901961) 100%);
  color: #00a8cc;
}
.students-container .payment-history-table .payment-table tbody tr td .notes-text {
  color: #666;
  font-size: 12px;
}
.students-container .btn-delete-payment {
  background:
    linear-gradient(
      135deg,
      rgba(240, 147, 251, 0.1254901961) 0%,
      rgba(245, 87, 108, 0.1254901961) 100%);
  color: #f5576c;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 600;
}
.students-container .btn-delete-payment:hover:not(:disabled) {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
  color: white;
  transform: scale(1.05);
}
.students-container .btn-delete-payment:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.students-container .summary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}
.students-container .summary-grid .summary-item {
  text-align: center;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  border: 1px solid rgba(102, 126, 234, 0.1);
}
.students-container .summary-grid .summary-item .summary-label {
  display: block;
  font-size: 12px;
  color: #999;
  font-weight: 600;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
}
.students-container .summary-grid .summary-item .summary-value {
  display: block;
  font-size: 18px;
  color: #333;
  font-weight: 700;
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.students-container .modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1.5rem 2rem;
  border-top: 2px solid #f0f0f0;
  background: #fafafa;
  border-radius: 0 0 16px 16px;
  flex-shrink: 0;
}
.students-container .modal-footer button {
  padding: 0.875rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.students-container .modal-footer button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.students-container .modal-footer button.btn-cancel {
  background: #f0f0f0;
  color: #666;
}
.students-container .modal-footer button.btn-cancel:hover:not(:disabled) {
  background: #e0e0e0;
  transform: translateY(-2px);
}
.students-container .modal-footer button.btn-save,
.students-container .modal-footer button.btn-edit {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}
.students-container .modal-footer button.btn-save:hover:not(:disabled),
.students-container .modal-footer button.btn-edit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}
.students-container .notification {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  animation: slideInNotification 0.3s ease-out;
  z-index: 2000;
  max-width: 400px;
}
.students-container .notification .notification-message {
  font-size: 14px;
  color: white;
  font-weight: 500;
}
.students-container .notification.notification-success {
  background:
    linear-gradient(
      135deg,
      #4facfe 0%,
      #00f2fe 100%);
}
.students-container .notification.notification-error {
  background:
    linear-gradient(
      135deg,
      #f093fb 0%,
      #f5576c 100%);
}
.students-container .notification.notification-warning {
  background:
    linear-gradient(
      135deg,
      #fa709a 0%,
      #fee140 100%);
}
.students-container .notification.notification-info {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
}
@keyframes slideInNotification {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
@media (max-width: 768px) {
  .students-container {
    padding: 1rem;
  }
  .students-container .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  .students-container .page-header .btn-add {
    width: 100%;
    justify-content: center;
  }
  .students-container .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .students-container .filter-section {
    flex-direction: column;
  }
  .students-container .filter-section .search-box {
    width: 100%;
  }
  .students-container .filter-section .filter-group {
    width: 100%;
    flex-direction: column;
  }
  .students-container .filter-section .filter-group .filter-select {
    width: 100%;
  }
  .students-container .modal-overlay {
    padding: 1rem;
  }
  .students-container .modal-content {
    max-width: 95vw;
    max-height: 95vh;
  }
  .students-container .modal-content.modal-large {
    max-width: 95vw;
  }
  .students-container .modal-body {
    padding: 1.5rem;
  }
  .students-container .photo-upload-container {
    flex-direction: column;
    text-align: center;
  }
  .students-container .photo-upload-container .photo-preview .preview-image-wrapper {
    margin: 0 auto;
  }
  .students-container .photo-upload-container .upload-controls {
    align-items: center;
    width: 100%;
  }
  .students-container .photo-upload-container .upload-controls .btn-upload,
  .students-container .photo-upload-container .upload-controls .btn-remove {
    width: 100%;
    justify-content: center;
  }
  .students-container .details-body .detail-grid {
    grid-template-columns: 1fr;
  }
  .students-container .quick-info-cards {
    grid-template-columns: 1fr;
  }
  .students-container .reminder-actions .btn {
    width: 100%;
  }
  .students-container .summary-grid {
    grid-template-columns: 1fr;
  }
  .students-container .payment-history-table {
    margin: -1.5rem -1.5rem 1rem;
  }
  .students-container .notification {
    right: 10px;
    left: 10px;
    max-width: none;
    bottom: 10px;
  }
}
@media (max-width: 480px) {
  .students-container {
    padding: 0.5rem;
  }
  .students-container .page-header .header-left h1 {
    font-size: 1.5rem;
  }
  .students-container .page-header .btn-add {
    width: 100%;
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }
  .students-container .stats-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .students-container .stats-grid .stat-card .stat-icon {
    font-size: 2rem;
    width: 50px;
    height: 50px;
  }
  .students-container .stats-grid .stat-card .stat-info h3 {
    font-size: 1.5rem;
  }
  .students-container .stats-grid .stat-card .stat-info p {
    font-size: 0.8rem;
  }
  .students-container .filter-section {
    gap: 0.5rem;
  }
  .students-container .filter-section .search-box {
    min-width: auto;
  }
  .students-container .filter-section .search-box .search-input {
    padding: 0.75rem 0.875rem;
    font-size: 14px;
  }
  .students-container .filter-section .filter-group {
    gap: 0.5rem;
  }
  .students-container .filter-section .filter-group .filter-select {
    padding: 0.75rem 0.875rem;
    font-size: 13px;
  }
  .students-container .students-table {
    font-size: 11px;
  }
  .students-container .students-table th,
  .students-container .students-table td {
    padding: 0.5rem !important;
  }
  .students-container .photo-thumbnail {
    width: 40px;
    height: 40px;
  }
  .students-container .photo-thumbnail .photo-placeholder-mini {
    font-size: 18px;
  }
  .students-container .btn-icon {
    width: 32px;
    height: 32px;
    font-size: 14px;
  }
  .students-container .modal-content {
    border-radius: 12px;
  }
  .students-container .modal-content.modal-details {
    max-width: 100%;
  }
  .students-container .modal-header {
    padding: 1rem 1.5rem;
  }
  .students-container .modal-header h2 {
    font-size: 1.2rem;
  }
  .students-container .modal-header .btn-close {
    width: 36px;
    height: 36px;
    font-size: 1.2rem;
  }
  .students-container .modal-body {
    padding: 1rem;
  }
  .students-container .photo-upload-container {
    padding: 1rem;
    gap: 1rem;
  }
  .students-container .photo-upload-container .photo-preview .preview-image-wrapper {
    width: 120px;
    height: 120px;
  }
  .students-container .photo-upload-container .upload-controls .btn-upload,
  .students-container .photo-upload-container .upload-controls .btn-remove {
    font-size: 0.9rem;
    padding: 0.65rem 1.25rem;
  }
  .students-container .photo-upload-container .upload-controls .upload-hint {
    font-size: 0.75rem;
  }
  .students-container .form-row {
    grid-template-columns: 1fr !important;
    gap: 0.75rem !important;
  }
  .students-container .modal-footer {
    padding: 1rem 1.5rem;
    gap: 0.75rem;
  }
  .students-container .modal-footer button {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }
  .students-container .summary-grid {
    gap: 0.75rem;
  }
  .students-container .summary-grid .summary-item {
    padding: 0.75rem;
  }
  .students-container .summary-grid .summary-item .summary-value {
    font-size: 16px;
  }
}
/*# sourceMappingURL=students.css.map */
`] }]
  }], () => [{ type: StudentService }, { type: PaymentService }, { type: ClassProgramService }, { type: HttpClient }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Students, { className: "Students", filePath: "src/app/pages/sidebar/students/students.ts", lineNumber: 43 });
})();
export {
  Students
};
//# sourceMappingURL=students-QTTI3UFL.mjs.map
