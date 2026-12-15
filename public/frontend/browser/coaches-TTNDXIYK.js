import {
  require_sweetalert2_all
} from "./chunk-MWN2I24X.js";
import {
  CoachService
} from "./chunk-COF35MU7.js";
import {
  DefaultValueAccessor,
  FormsModule,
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
} from "./chunk-QMP6DZHR.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
  Subject,
  __spreadProps,
  __spreadValues,
  __toESM,
  debounceTime,
  distinctUntilChanged,
  environment,
  finalize,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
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
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-5EJKFZTC.js";

// src/app/pages/sidebar/coaches/coaches.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var _c0 = (a0, a1, a2) => ({ "status-aktif": a0, "status-nonaktif": a1, "status-cuti": a2 });
function Coaches_div_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "div", 36);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat data pelatih...");
    \u0275\u0275elementEnd()();
  }
}
function Coaches_div_61_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275element(1, "div", 50);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Memuat...");
    \u0275\u0275elementEnd()();
  }
}
function Coaches_div_61_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortOrder === "asc" ? "\u25B2" : "\u25BC", " ");
  }
}
function Coaches_div_61_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.sortOrder === "asc" ? "\u25B2" : "\u25BC", " ");
  }
}
function Coaches_div_61_tr_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "div", 52)(5, "img", 53);
    \u0275\u0275listener("error", function Coaches_div_61_tr_22_Template_img_error_5_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onImageError($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "td")(7, "div", 54)(8, "strong", 55);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small", 56);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td")(15, "span", 57);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td")(18, "span", 58);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td")(21, "div", 59)(22, "button", 60);
    \u0275\u0275listener("click", function Coaches_div_61_tr_22_Template_button_click_22_listener() {
      const coach_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewDetails(coach_r4));
    });
    \u0275\u0275text(23, " \u{1F441}\uFE0F ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 61);
    \u0275\u0275listener("click", function Coaches_div_61_tr_22_Template_button_click_24_listener() {
      const coach_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openModal(coach_r4));
    });
    \u0275\u0275text(25, " \u270F\uFE0F ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 62);
    \u0275\u0275listener("click", function Coaches_div_61_tr_22_Template_button_click_26_listener() {
      const coach_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteCoach(coach_r4));
    });
    \u0275\u0275text(27, " \u{1F5D1}\uFE0F ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const coach_r4 = ctx.$implicit;
    const i_r5 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r1.currentPage - 1) * ctx_r1.itemsPerPage + i_r5 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r1.getPhotoUrl(coach_r4.photo), \u0275\u0275sanitizeUrl)("alt", coach_r4.fullName);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(coach_r4.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(coach_r4.coachId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(coach_r4.phone);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", coach_r4.experience, " Tahun ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(9, _c0, coach_r4.status === "Aktif", coach_r4.status === "Non-Aktif", coach_r4.status === "Cuti"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", coach_r4.status, " ");
  }
}
function Coaches_div_61_div_23_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('Tidak ada hasil untuk pencarian "', ctx_r1.searchQuery, '"');
  }
}
function Coaches_div_61_div_23_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Tidak ada pelatih dengan status ", ctx_r1.filterStatus);
  }
}
function Coaches_div_61_div_23_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Mulai tambahkan pelatih baru untuk akademi renang Anda");
    \u0275\u0275elementEnd();
  }
}
function Coaches_div_61_div_23_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function Coaches_div_61_div_23_button_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openModal());
    });
    \u0275\u0275text(1, " \u2795 Tambah Pelatih Pertama ");
    \u0275\u0275elementEnd();
  }
}
function Coaches_div_61_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 64);
    \u0275\u0275text(2, "\u{1F4ED}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, Coaches_div_61_div_23_p_5_Template, 2, 1, "p", 31)(6, Coaches_div_61_div_23_p_6_Template, 2, 1, "p", 31)(7, Coaches_div_61_div_23_p_7_Template, 2, 0, "p", 31)(8, Coaches_div_61_div_23_button_8_Template, 2, 0, "button", 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.searchQuery ? "Tidak ada hasil" : "Tidak ada data pelatih");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.searchQuery);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.searchQuery && ctx_r1.filterStatus !== "Semua");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.searchQuery && ctx_r1.filterStatus === "Semua");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.searchQuery && ctx_r1.filterStatus === "Semua");
  }
}
function Coaches_div_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275template(1, Coaches_div_61_div_1_Template, 4, 0, "div", 38);
    \u0275\u0275elementStart(2, "table", 39)(3, "thead")(4, "tr")(5, "th", 40);
    \u0275\u0275text(6, "No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 41);
    \u0275\u0275text(8, "Foto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 42);
    \u0275\u0275listener("click", function Coaches_div_61_Template_th_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSort("fullName"));
    });
    \u0275\u0275text(10, " Nama Pelatih ");
    \u0275\u0275template(11, Coaches_div_61_span_11_Template, 2, 1, "span", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 44);
    \u0275\u0275text(13, "Telepon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 45);
    \u0275\u0275listener("click", function Coaches_div_61_Template_th_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSort("experience"));
    });
    \u0275\u0275text(15, " Pengalaman ");
    \u0275\u0275template(16, Coaches_div_61_span_16_Template, 2, 1, "span", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 46);
    \u0275\u0275text(18, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 44);
    \u0275\u0275text(20, "Aksi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "tbody");
    \u0275\u0275template(22, Coaches_div_61_tr_22_Template, 28, 13, "tr", 47);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, Coaches_div_61_div_23_Template, 9, 5, "div", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading && !ctx_r1.showModal);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngIf", ctx_r1.sortBy === "fullName");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.sortBy === "experience");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.coaches)("ngForTrackBy", ctx_r1.trackByCoachId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.coaches.length === 0 && !ctx_r1.isLoading);
  }
}
function Coaches_div_62_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 78);
    \u0275\u0275listener("click", function Coaches_div_62_button_5_Template_button_click_0_listener() {
      const page_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.changePage(page_r9));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", page_r9 === ctx_r1.currentPage);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", page_r9, " ");
  }
}
function Coaches_div_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 66)(1, "div", 67)(2, "button", 68);
    \u0275\u0275listener("click", function Coaches_div_62_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage - 1));
    });
    \u0275\u0275text(3, " \u2039 Prev ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 69);
    \u0275\u0275template(5, Coaches_div_62_button_5_Template, 2, 4, "button", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 71);
    \u0275\u0275listener("click", function Coaches_div_62_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changePage(ctx_r1.currentPage + 1));
    });
    \u0275\u0275text(7, " Next \u203A ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 72)(9, "span", 73);
    \u0275\u0275text(10);
    \u0275\u0275elementStart(11, "span", 74);
    \u0275\u0275text(12, "\u2022");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 75)(15, "label");
    \u0275\u0275text(16, "Tampilkan:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "select", 76);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_62_Template_select_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.itemsPerPage, $event) || (ctx_r1.itemsPerPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function Coaches_div_62_Template_select_change_17_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changeItemsPerPage(ctx_r1.itemsPerPage));
    });
    \u0275\u0275elementStart(18, "option", 77);
    \u0275\u0275text(19, "10");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "option", 77);
    \u0275\u0275text(21, "25");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "option", 77);
    \u0275\u0275text(23, "50");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "option", 77);
    \u0275\u0275text(25, "100");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "span");
    \u0275\u0275text(27, "per halaman");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.hasPrevPage || ctx_r1.isLoading);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPageNumbers());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.hasNextPage || ctx_r1.isLoading);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" Menampilkan ", ctx_r1.coaches.length, " dari ", ctx_r1.totalItems, " pelatih ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" Halaman ", ctx_r1.currentPage, " dari ", ctx_r1.totalPages, " ");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.itemsPerPage);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("value", 10);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 25);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 50);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", 100);
  }
}
function Coaches_div_63_div_7_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2705");
    \u0275\u0275elementEnd();
  }
}
function Coaches_div_63_div_7_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u274C");
    \u0275\u0275elementEnd();
  }
}
function Coaches_div_63_div_7_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u26A0\uFE0F");
    \u0275\u0275elementEnd();
  }
}
function Coaches_div_63_div_7_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2139\uFE0F");
    \u0275\u0275elementEnd();
  }
}
function Coaches_div_63_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 119)(1, "span", 120);
    \u0275\u0275template(2, Coaches_div_63_div_7_span_2_Template, 2, 0, "span", 31)(3, Coaches_div_63_div_7_span_3_Template, 2, 0, "span", 31)(4, Coaches_div_63_div_7_span_4_Template, 2, 0, "span", 31)(5, Coaches_div_63_div_7_span_5_Template, 2, 0, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 121);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 122);
    \u0275\u0275listener("click", function Coaches_div_63_div_7_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.hideModalNotification());
    });
    \u0275\u0275text(9, "\u2715");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("success", ctx_r1.modalNotificationType === "success")("error", ctx_r1.modalNotificationType === "error")("warning", ctx_r1.modalNotificationType === "warning")("info", ctx_r1.modalNotificationType === "info");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.modalNotificationType === "success");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.modalNotificationType === "error");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.modalNotificationType === "warning");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.modalNotificationType === "info");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.modalNotificationMessage);
  }
}
function Coaches_div_63_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 123);
    \u0275\u0275element(1, "div", 124);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.isEditMode ? "Mengupdate data..." : "Menyimpan data...");
  }
}
function Coaches_div_63_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 125);
    \u0275\u0275listener("click", function Coaches_div_63_button_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearPhotoPreview());
    });
    \u0275\u0275text(1, " \u{1F5D1}\uFE0F Hapus Preview ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
  }
}
function Coaches_div_63_span_114_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isEditMode ? "\u{1F4BE} Update Data" : "\u{1F4BE} Simpan Pelatih", " ");
  }
}
function Coaches_div_63_span_115_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 126);
    \u0275\u0275element(1, "span", 127);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isEditMode ? "Mengupdate..." : "Menyimpan...", " ");
  }
}
function Coaches_div_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275listener("click", function Coaches_div_63_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 80);
    \u0275\u0275listener("click", function Coaches_div_63_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 81)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 82);
    \u0275\u0275listener("click", function Coaches_div_63_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, Coaches_div_63_div_7_Template, 10, 13, "div", 83);
    \u0275\u0275elementStart(8, "div", 84);
    \u0275\u0275template(9, Coaches_div_63_div_9_Template, 4, 1, "div", 85);
    \u0275\u0275elementStart(10, "form", 86)(11, "div", 87)(12, "h3");
    \u0275\u0275text(13, "\u{1F4F8} Foto Pelatih");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 88)(15, "div", 89)(16, "img", 90);
    \u0275\u0275listener("error", function Coaches_div_63_Template_img_error_16_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImageError($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 91)(18, "input", 92, 0);
    \u0275\u0275listener("change", function Coaches_div_63_Template_input_change_18_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 93);
    \u0275\u0275listener("click", function Coaches_div_63_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r10);
      const fileInput_r12 = \u0275\u0275reference(19);
      return \u0275\u0275resetView(fileInput_r12.click());
    });
    \u0275\u0275text(21, " \u{1F4F7} Pilih Foto ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, Coaches_div_63_button_22_Template, 2, 1, "button", 94);
    \u0275\u0275elementStart(23, "p", 95);
    \u0275\u0275text(24, " Format: JPG, PNG, GIF, WEBP (Max 5MB) ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(25, "div", 87)(26, "h3");
    \u0275\u0275text(27, "\u{1F464} Informasi Pribadi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 96)(29, "div", 97)(30, "label");
    \u0275\u0275text(31, "ID Pelatih");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "input", 98);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_32_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.coachId, $event) || (ctx_r1.coachForm.coachId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 97)(34, "label");
    \u0275\u0275text(35, "Nama Lengkap *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "input", 99);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.fullName, $event) || (ctx_r1.coachForm.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 96)(38, "div", 97)(39, "label");
    \u0275\u0275text(40, "Email *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "input", 100);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_41_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.email, $event) || (ctx_r1.coachForm.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 97)(43, "label");
    \u0275\u0275text(44, "Nomor Telepon *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "input", 101);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_45_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.phone, $event) || (ctx_r1.coachForm.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 96)(47, "div", 97)(48, "label");
    \u0275\u0275text(49, "Tanggal Lahir *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "input", 102);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_50_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.dateOfBirth, $event) || (ctx_r1.coachForm.dateOfBirth = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 97)(52, "label");
    \u0275\u0275text(53, "Jenis Kelamin *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "select", 103);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_select_ngModelChange_54_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.gender, $event) || (ctx_r1.coachForm.gender = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(55, "option", 104);
    \u0275\u0275text(56, "Laki-laki");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "option", 105);
    \u0275\u0275text(58, "Perempuan");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(59, "div", 96)(60, "div", 106)(61, "label");
    \u0275\u0275text(62, "Alamat *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "textarea", 107);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_textarea_ngModelChange_63_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.address, $event) || (ctx_r1.coachForm.address = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275text(64, "                            ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(65, "div", 87)(66, "h3");
    \u0275\u0275text(67, "\u{1F4BC} Informasi Profesional");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "div", 96)(69, "div", 97)(70, "label");
    \u0275\u0275text(71, "Pengalaman (Tahun) *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "input", 108);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_72_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.experience, $event) || (ctx_r1.coachForm.experience = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(73, "div", 97)(74, "label");
    \u0275\u0275text(75, "Tanggal Bergabung *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "input", 109);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_76_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.joinDate, $event) || (ctx_r1.coachForm.joinDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(77, "div", 96)(78, "div", 97)(79, "label");
    \u0275\u0275text(80, "Status *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "select", 110);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_select_ngModelChange_81_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.status, $event) || (ctx_r1.coachForm.status = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(82, "option", 21);
    \u0275\u0275text(83, "Aktif");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "option", 22);
    \u0275\u0275text(85, "Non Aktif");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "option", 23);
    \u0275\u0275text(87, "Cuti");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(88, "div", 97)(89, "label");
    \u0275\u0275text(90, "Gaji (Opsional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "input", 111);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_91_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.salary, $event) || (ctx_r1.coachForm.salary = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(92, "div", 96)(93, "div", 106)(94, "label");
    \u0275\u0275text(95, "Bio / Deskripsi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "textarea", 112);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_textarea_ngModelChange_96_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.bio, $event) || (ctx_r1.coachForm.bio = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275text(97, "                            ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(98, "div", 87)(99, "h3");
    \u0275\u0275text(100, "\u{1F6A8} Kontak Darurat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(101, "div", 96)(102, "div", 97)(103, "label");
    \u0275\u0275text(104, "Nama Kontak Darurat *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "input", 113);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_105_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.emergencyContact, $event) || (ctx_r1.coachForm.emergencyContact = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(106, "div", 97)(107, "label");
    \u0275\u0275text(108, "Nomor Telepon Darurat *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(109, "input", 114);
    \u0275\u0275twoWayListener("ngModelChange", function Coaches_div_63_Template_input_ngModelChange_109_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.coachForm.emergencyPhone, $event) || (ctx_r1.coachForm.emergencyPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(110, "div", 115)(111, "button", 116);
    \u0275\u0275listener("click", function Coaches_div_63_Template_button_click_111_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(112, " Batal ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "button", 117);
    \u0275\u0275listener("click", function Coaches_div_63_Template_button_click_113_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCoach());
    });
    \u0275\u0275template(114, Coaches_div_63_span_114_Template, 2, 1, "span", 31)(115, Coaches_div_63_span_115_Template, 3, 1, "span", 118);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.isEditMode ? "\u270F\uFE0F Edit Data Pelatih" : "\u2795 Tambah Pelatih Baru");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.showModalNotification);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
    \u0275\u0275advance(7);
    \u0275\u0275property("src", ctx_r1.photoPreview || ctx_r1.getPhotoUrl(ctx_r1.coachForm.photo), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.photoPreview);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.coachId);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.fullName);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.email);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.phone);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.dateOfBirth);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.gender);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.address);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.experience);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.joinDate);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.status);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.salary);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.bio);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.emergencyContact);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.coachForm.emergencyPhone);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
function Coaches_div_64_div_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 144)(1, "span", 140);
    \u0275\u0275text(2, "Bio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 141);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.selectedCoach.bio);
  }
}
function Coaches_div_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275listener("click", function Coaches_div_64_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetails());
    });
    \u0275\u0275elementStart(1, "div", 128);
    \u0275\u0275listener("click", function Coaches_div_64_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r14);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 81)(3, "h2");
    \u0275\u0275text(4, "\u{1F441}\uFE0F Detail Pelatih");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 129);
    \u0275\u0275listener("click", function Coaches_div_64_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetails());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 84)(8, "div", 130)(9, "div", 131)(10, "div", 132)(11, "img", 133);
    \u0275\u0275listener("error", function Coaches_div_64_Template_img_error_11_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImageError($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 134)(13, "h2");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 56);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 135)(18, "span", 57);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 58);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(22, "div", 136)(23, "div", 137)(24, "h3");
    \u0275\u0275text(25, "\u{1F4CB} Informasi Pribadi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 138)(27, "div", 139)(28, "span", 140);
    \u0275\u0275text(29, "Jenis Kelamin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 141);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 139)(33, "span", 140);
    \u0275\u0275text(34, "Tanggal Lahir");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 141);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 139)(39, "span", 140);
    \u0275\u0275text(40, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "span", 141)(42, "a", 142);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "div", 139)(45, "span", 140);
    \u0275\u0275text(46, "Telepon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 141)(48, "a", 143);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(50, "div", 144)(51, "span", 140);
    \u0275\u0275text(52, "Alamat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 141);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(55, "div", 137)(56, "h3");
    \u0275\u0275text(57, "\u{1F4BC} Informasi Profesional");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 138)(59, "div", 139)(60, "span", 140);
    \u0275\u0275text(61, "Pengalaman");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "span", 141);
    \u0275\u0275text(63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 139)(65, "span", 140);
    \u0275\u0275text(66, "Bergabung Sejak");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "span", 141);
    \u0275\u0275text(68);
    \u0275\u0275pipe(69, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(70, Coaches_div_64_div_70_Template, 5, 1, "div", 145);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "div", 137)(72, "h3");
    \u0275\u0275text(73, "\u{1F6A8} Kontak Darurat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "div", 138)(75, "div", 139)(76, "span", 140);
    \u0275\u0275text(77, "Nama Kontak");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "span", 141);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 139)(81, "span", 140);
    \u0275\u0275text(82, "Nomor Telepon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "span", 141)(84, "a", 143);
    \u0275\u0275text(85);
    \u0275\u0275elementEnd()()()()()()()();
    \u0275\u0275elementStart(86, "div", 115)(87, "button", 146);
    \u0275\u0275listener("click", function Coaches_div_64_Template_button_click_87_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetails());
    });
    \u0275\u0275text(88, "Tutup");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "button", 5);
    \u0275\u0275listener("click", function Coaches_div_64_Template_button_click_89_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openModal(ctx_r1.selectedCoach);
      return \u0275\u0275resetView(ctx_r1.closeDetails());
    });
    \u0275\u0275text(90, " \u270F\uFE0F Edit Data ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("src", ctx_r1.getPhotoUrl(ctx_r1.selectedCoach.photo), \u0275\u0275sanitizeUrl)("alt", ctx_r1.selectedCoach.fullName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.selectedCoach.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.selectedCoach.coachId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedCoach.experience, " Tahun Pengalaman ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(29, _c0, ctx_r1.selectedCoach.status === "Aktif", ctx_r1.selectedCoach.status === "Non-Aktif", ctx_r1.selectedCoach.status === "Cuti"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedCoach.status, " ");
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r1.selectedCoach.gender);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(37, 23, ctx_r1.selectedCoach.dateOfBirth, "dd MMMM yyyy"));
    \u0275\u0275advance(6);
    \u0275\u0275property("href", \u0275\u0275interpolate1("mailto:", ctx_r1.selectedCoach.email), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2709\uFE0F ", ctx_r1.selectedCoach.email, " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("href", \u0275\u0275interpolate1("tel:", ctx_r1.selectedCoach.phone), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F4DE} ", ctx_r1.selectedCoach.phone, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u{1F4CD} ", ctx_r1.selectedCoach.address);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedCoach.experience, " Tahun");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(69, 26, ctx_r1.selectedCoach.joinDate, "dd MMMM yyyy"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedCoach.bio);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.selectedCoach.emergencyContact);
    \u0275\u0275advance(5);
    \u0275\u0275property("href", \u0275\u0275interpolate1("tel:", ctx_r1.selectedCoach.emergencyPhone), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F4DE} ", ctx_r1.selectedCoach.emergencyPhone, " ");
  }
}
function Coaches_span_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2705");
    \u0275\u0275elementEnd();
  }
}
function Coaches_span_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u274C");
    \u0275\u0275elementEnd();
  }
}
function Coaches_span_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2139\uFE0F");
    \u0275\u0275elementEnd();
  }
}
function Coaches_span_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u26A0\uFE0F");
    \u0275\u0275elementEnd();
  }
}
var Coaches = class _Coaches {
  coachService;
  cdr;
  // ==================== DATA ====================
  coaches = [];
  selectedCoach = null;
  // ✅ ALL COACHES (for stats calculation - no filter)
  allCoaches = [];
  // ==================== PAGINATION (FROM BACKEND) ====================
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;
  totalItems = 0;
  hasNextPage = false;
  hasPrevPage = false;
  // ==================== FILTERS ====================
  searchQuery = "";
  filterStatus = "Aktif";
  sortBy = "createdAt";
  sortOrder = "desc";
  // ==================== UI STATES ====================
  isLoading = false;
  isInitialLoad = true;
  showModal = false;
  isEditMode = false;
  // ==================== PHOTO UPLOAD ====================
  selectedFile = null;
  photoPreview = null;
  photoUrlCache = /* @__PURE__ */ new Map();
  // ==================== NOTIFICATIONS ====================
  showGlobalNotification = false;
  globalNotificationMessage = "";
  globalNotificationType = "success";
  showModalNotification = false;
  modalNotificationMessage = "";
  modalNotificationType = "success";
  // ==================== FORM ====================
  coachForm = this.initializeForm();
  // ==================== UTILS ====================
  Math = Math;
  searchSubject = new Subject();
  destroy$ = new Subject();
  // ✅ MOVED HERE - correct position
  constructor(coachService, cdr) {
    this.coachService = coachService;
    this.cdr = cdr;
  }
  // ==================== LIFECYCLE HOOKS ====================
  ngOnInit() {
    console.log("\u{1F393} [COACHES COMPONENT] Initialized");
    this.setupSearchDebounce();
    this.loadAllCoaches();
    this.loadCoaches();
    this.coachService.refresh$.pipe(takeUntil(this.destroy$)).subscribe(() => {
      console.log("\u{1F504} Refresh triggered");
      this.loadAllCoaches();
      this.loadCoaches();
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.photoUrlCache.clear();
  }
  // ==================== SEARCH DEBOUNCE ====================
  setupSearchDebounce() {
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$)).subscribe((query) => {
      console.log("\u{1F50D} Search query:", query);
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
  loadAllCoaches() {
    console.log("\u{1F4CA} Loading ALL coaches for stats (no filter)...");
    this.coachService.getCoaches(1, 1e3, "Semua", "", "fullName", "asc").pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        const coaches = response.data || [];
        console.log(`\u2705 All coaches loaded: ${coaches.length}`);
        if (coaches.length > 0) {
          console.log("\u{1F4CB} First coach sample:", coaches[0]);
          console.log("\u{1F4CB} Status field:", coaches[0].status);
          console.log("\u{1F4CB} All statuses:", coaches.map((c) => c.status));
        }
        const stats = {
          total: coaches.length,
          active: coaches.filter((c) => c.status === "Aktif").length,
          inactive: coaches.filter((c) => c.status === "Non-Aktif").length,
          onLeave: coaches.filter((c) => c.status === "Cuti").length
        };
        console.log("\u{1F4CA} Stats:", stats);
        this.allCoaches = coaches;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error("\u274C Error loading all coaches:", error);
        this.allCoaches = [];
        this.cdr.detectChanges();
      }
    });
  }
  // ==================== LOAD COACHES WITH PAGINATION ====================
  /**
   * ✅ Load paginated coaches for display
   */
  loadCoaches() {
    if (!this.showModal) {
      this.isLoading = true;
    }
    this.clearPhotoUrlCache();
    console.log("\u{1F4CB} Loading coaches with pagination:", {
      page: this.currentPage,
      limit: this.itemsPerPage,
      status: this.filterStatus,
      search: this.searchQuery,
      sortBy: this.sortBy,
      order: this.sortOrder
    });
    this.coachService.getCoaches(this.currentPage, this.itemsPerPage, this.filterStatus, this.searchQuery, this.sortBy, this.sortOrder).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.isInitialLoad = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (response) => {
        console.log("\u2705 Coaches response:", response);
        this.coaches = response.data || [];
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
        if (this.coaches.length === 0 && !this.searchQuery && this.filterStatus === "Semua") {
          this.showGlobalToast("Belum ada data pelatih.", "info");
        }
      },
      error: (error) => {
        console.error("\u274C Error loading coaches:", error);
        this.coaches = [];
        this.showGlobalToast("Gagal memuat data pelatih.", "error");
      }
    });
  }
  // ==================== STATISTICS (FROM allCoaches) ====================
  getTotalCoaches() {
    return this.allCoaches.length;
  }
  getActiveCoaches() {
    return this.allCoaches.filter((c) => c.status === "Aktif").length;
  }
  getInactiveCoaches() {
    return this.allCoaches.filter((c) => c.status === "Non-Aktif").length;
  }
  getOnLeaveCoaches() {
    return this.allCoaches.filter((c) => c.status === "Cuti").length;
  }
  // ==================== SEARCH & FILTER ====================
  onSearchChange(event) {
    const value = event.target.value || "";
    this.searchSubject.next(value);
  }
  onFilterChange(event) {
    this.filterStatus = event.target.value || "Semua";
    this.currentPage = 1;
    this.loadCoaches();
  }
  onFilterStatus(status) {
    console.log("\u{1F50D} Filter status:", status);
    this.filterStatus = status;
    this.currentPage = 1;
    this.loadCoaches();
  }
  // ==================== PAGINATION ====================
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
    this.loadCoaches();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  changeItemsPerPage(limit) {
    console.log("\u{1F4C4} Changing items per page:", limit);
    this.itemsPerPage = limit;
    this.currentPage = 1;
    this.loadCoaches();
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
    this.loadCoaches();
  }
  // ==================== MODAL MANAGEMENT ====================
  openModal(coach) {
    this.isEditMode = !!coach;
    if (coach) {
      this.coachForm = __spreadProps(__spreadValues({}, coach), {
        dateOfBirth: this.formatDateForInput(coach.dateOfBirth),
        joinDate: this.formatDateForInput(coach.joinDate)
      });
    } else {
      this.coachForm = this.initializeForm();
    }
    this.selectedFile = null;
    this.photoPreview = null;
    this.hideModalNotification();
    this.showModal = true;
    this.cdr.detectChanges();
  }
  closeModal() {
    this.showModal = false;
    this.hideModalNotification();
    this.coachForm = this.initializeForm();
    this.selectedFile = null;
    this.photoPreview = null;
    this.cdr.detectChanges();
  }
  viewDetails(coach) {
    this.selectedCoach = coach;
    this.cdr.detectChanges();
  }
  closeDetails() {
    this.selectedCoach = null;
    this.cdr.detectChanges();
  }
  // ==================== PHOTO MANAGEMENT ====================
  onFileSelected(event) {
    const file = event.target.files[0];
    if (!file)
      return;
    console.log("\u{1F4C1} File selected:", file.name, file.size, file.type);
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      this.showModalNotificationAlert("Format file tidak didukung. Gunakan JPEG, PNG, GIF, atau WEBP.", "error");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.showModalNotificationAlert("Ukuran foto maksimal 5MB.", "error");
      event.target.value = "";
      return;
    }
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.photoPreview = e.target.result;
      console.log("\u2705 Preview created");
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }
  clearPhotoPreview() {
    this.photoPreview = null;
    this.selectedFile = null;
    this.cdr.detectChanges();
  }
  clearPhotoUrlCache() {
    this.photoUrlCache.clear();
  }
  getPhotoUrl(photoPath) {
    if (!photoPath || photoPath.trim() === "") {
      return "assets/images/default-avatar.svg";
    }
    if (this.photoUrlCache.has(photoPath)) {
      return this.photoUrlCache.get(photoPath);
    }
    let url;
    if (photoPath.startsWith("http") || photoPath.startsWith("https") || photoPath.startsWith("data:")) {
      url = photoPath;
    } else if (photoPath.startsWith("/uploads") || photoPath.startsWith("uploads")) {
      const baseUrl = environment.apiUrl.replace("/api", "");
      const timestamp = (/* @__PURE__ */ new Date()).getTime();
      url = `${baseUrl}${photoPath.startsWith("/") ? "" : "/"}${photoPath}?t=${timestamp}`;
    } else {
      url = "assets/images/default-avatar.svg";
    }
    this.photoUrlCache.set(photoPath, url);
    return url;
  }
  onImageError(event) {
    event.target.src = "assets/images/default-avatar.svg";
    event.target.onerror = null;
    const src = event.target.dataset.originalSrc;
    if (src) {
      this.photoUrlCache.delete(src);
    }
  }
  // ==================== CRUD OPERATIONS ====================
  saveCoach() {
    this.hideModalNotification();
    if (!this.validateForm()) {
      this.showModalNotificationAlert("Mohon lengkapi semua field wajib!", "warning");
      return;
    }
    this.isLoading = true;
    if (this.isEditMode && this.coachForm._id) {
      this.performUpdate();
    } else {
      this.performCreate();
    }
  }
  performCreate() {
    this.coachService.createCoach(this.coachForm).pipe(takeUntil(this.destroy$)).subscribe({
      next: (createdCoach) => {
        console.log("\u2705 Coach created:", createdCoach);
        if (this.selectedFile && createdCoach._id) {
          this.uploadPhotoAfterSave(createdCoach._id, "create");
        } else {
          this.finishSave("create");
        }
      },
      error: (error) => {
        console.error("\u274C Error creating coach:", error);
        this.isLoading = false;
        this.showModalNotificationAlert(`Gagal tambah: ${error.message}`, "error");
        this.cdr.detectChanges();
      }
    });
  }
  performUpdate() {
    this.coachService.updateCoach(this.coachForm._id, this.coachForm).pipe(takeUntil(this.destroy$)).subscribe({
      next: (updatedCoach) => {
        console.log("\u2705 Coach updated:", updatedCoach);
        if (this.selectedFile && updatedCoach._id) {
          this.uploadPhotoAfterSave(updatedCoach._id, "update");
        } else {
          this.finishSave("update");
        }
      },
      error: (error) => {
        console.error("\u274C Error updating coach:", error);
        this.isLoading = false;
        this.showModalNotificationAlert(`Gagal update: ${error.message}`, "error");
        this.cdr.detectChanges();
      }
    });
  }
  uploadPhotoAfterSave(coachId, action) {
    if (!this.selectedFile) {
      this.finishSave(action);
      return;
    }
    console.log("\u{1F4F8} Uploading photo...");
    this.coachService.uploadPhoto(coachId, this.selectedFile).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        console.log("\u2705 Photo uploaded:", response.photo);
        this.finishSave(action);
      },
      error: (error) => {
        console.error("\u274C Photo upload error:", error);
        this.showModalNotificationAlert("Data tersimpan, tapi foto gagal diupload", "warning");
        this.finishSave(action);
      }
    });
  }
  finishSave(action) {
    this.isLoading = false;
    const message = action === "create" ? `Pelatih ${this.coachForm.fullName} berhasil ditambahkan!` : `Data pelatih ${this.coachForm.fullName} berhasil diupdate!`;
    this.showModalNotificationAlert(message, "success");
    this.loadAllCoaches();
    this.loadCoaches();
    setTimeout(() => {
      this.closeModal();
      this.showGlobalToast(message, "success");
    }, 1200);
  }
  deleteCoach(coach) {
    import_sweetalert2.default.fire({
      title: "Hapus Pelatih?",
      html: `Yakin hapus pelatih <strong>${coach.fullName}</strong>?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "\u{1F5D1}\uFE0F Ya, Hapus",
      confirmButtonColor: "#d33",
      cancelButtonText: "Batal",
      cancelButtonColor: "#6c757d",
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed && coach._id) {
        import_sweetalert2.default.fire({
          title: "Menghapus...",
          allowOutsideClick: false,
          didOpen: () => {
            import_sweetalert2.default.showLoading();
          }
        });
        this.coachService.deleteCoach(coach._id).pipe(takeUntil(this.destroy$)).subscribe({
          next: () => {
            this.loadAllCoaches();
            this.loadCoaches();
            import_sweetalert2.default.fire({
              icon: "success",
              title: "Berhasil Dihapus!",
              text: `Pelatih ${coach.fullName} telah dihapus`,
              timer: 1500,
              showConfirmButton: false
            });
          },
          error: (error) => {
            import_sweetalert2.default.fire({
              icon: "error",
              title: "Gagal Menghapus",
              text: error.message,
              confirmButtonColor: "#667eea"
            });
          }
        });
      }
    });
  }
  // ==================== NOTIFICATIONS ====================
  showGlobalToast(message, type = "success") {
    this.globalNotificationMessage = message;
    this.globalNotificationType = type;
    this.showGlobalNotification = true;
    this.cdr.detectChanges();
    setTimeout(() => {
      this.hideGlobalNotification();
    }, 5e3);
  }
  hideGlobalNotification() {
    this.showGlobalNotification = false;
    this.cdr.detectChanges();
  }
  showModalNotificationAlert(message, type = "success") {
    this.modalNotificationMessage = message;
    this.modalNotificationType = type;
    this.showModalNotification = true;
    this.cdr.detectChanges();
    if (type === "success") {
      setTimeout(() => {
        this.hideModalNotification();
      }, 3e3);
    }
  }
  hideModalNotification() {
    this.showModalNotification = false;
    this.cdr.detectChanges();
  }
  // ==================== UTILITIES ====================
  initializeForm() {
    return {
      coachId: this.generateCoachId(),
      fullName: "",
      email: "",
      phone: "",
      dateOfBirth: /* @__PURE__ */ new Date(),
      gender: "Laki-laki",
      address: "",
      photo: "",
      certification: [],
      experience: 0,
      status: "Aktif",
      joinDate: /* @__PURE__ */ new Date(),
      salary: void 0,
      emergencyContact: "",
      emergencyPhone: "",
      bio: "",
      achievements: [],
      rating: void 0,
      totalStudents: void 0
    };
  }
  validateForm() {
    return !!(this.coachForm.fullName && this.coachForm.phone && this.coachForm.email && this.coachForm.gender && this.coachForm.address && this.coachForm.emergencyContact && this.coachForm.emergencyPhone);
  }
  generateCoachId() {
    const prefix = "CO";
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1e3).toString().padStart(3, "0");
    return `${prefix}${timestamp}${random}`;
  }
  formatDateForInput(date) {
    if (!date)
      return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const d = new Date(date);
    if (isNaN(d.getTime()))
      return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    return d.toISOString().split("T")[0];
  }
  calculateAge(dateOfBirth) {
    if (!dateOfBirth)
      return 0;
    const today = /* @__PURE__ */ new Date();
    const birthDate = typeof dateOfBirth === "string" ? new Date(dateOfBirth) : dateOfBirth;
    if (isNaN(birthDate.getTime())) {
      return 0;
    }
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || monthDiff === 0 && today.getDate() < birthDate.getDate()) {
      age--;
    }
    return age;
  }
  trackByCoachId(index, coach) {
    return coach._id || coach.coachId || index.toString();
  }
  static \u0275fac = function Coaches_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Coaches)(\u0275\u0275directiveInject(CoachService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Coaches, selectors: [["app-coaches"]], decls: 77, vars: 28, consts: [["fileInput", ""], [1, "coaches-container"], [1, "page-header"], [1, "header-left"], [1, "header-right"], [1, "btn-primary", 3, "click"], [1, "icon"], [1, "stats-grid"], ["title", "Klik untuk filter", 1, "stat-card", "active", 2, "cursor", "pointer", 3, "click"], [1, "stat-icon"], [1, "stat-info"], ["title", "Klik untuk filter", 1, "stat-card", "inactive", 2, "cursor", "pointer", 3, "click"], ["title", "Klik untuk filter", 1, "stat-card", "leave", 2, "cursor", "pointer", 3, "click"], ["title", "Klik untuk filter", 1, "stat-card", "total", 2, "cursor", "pointer", 3, "click"], [1, "filter-section"], [1, "search-box"], [1, "search-icon"], ["type", "text", "placeholder", "Cari nama pelatih, email, nomor telepon...", 3, "input", "value"], [1, "filter-group"], [3, "ngModelChange", "change", "ngModel"], ["value", "Semua"], ["value", "Aktif"], ["value", "Non-Aktif"], ["value", "Cuti"], ["class", "loading-overlay", 4, "ngIf"], ["class", "table-container", 4, "ngIf"], ["class", "pagination", 4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "toast-notification"], [1, "toast-content"], [1, "toast-icon"], [4, "ngIf"], [1, "toast-message"], [1, "toast-close", 3, "click"], [1, "toast-progress"], [1, "loading-overlay"], [1, "spinner"], [1, "table-container"], ["class", "table-loading", 4, "ngIf"], [1, "coaches-table"], [2, "width", "50px"], [2, "width", "70px"], ["title", "Klik untuk sort", 2, "width", "200px", "cursor", "pointer", 3, "click"], ["class", "sort-indicator", 4, "ngIf"], [2, "width", "140px"], ["title", "Klik untuk sort", 2, "width", "120px", "cursor", "pointer", 3, "click"], [2, "width", "100px"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "empty-state", 4, "ngIf"], [1, "table-loading"], [1, "small-spinner"], [1, "sort-indicator"], [1, "coach-photo"], ["loading", "lazy", 3, "error", "src", "alt"], [1, "coach-info"], [1, "coach-name"], [1, "coach-id"], [1, "badge", "experience"], [1, "badge", 3, "ngClass"], [1, "action-buttons"], ["title", "Lihat Detail", 1, "btn-action", "view", 3, "click"], ["title", "Edit", 1, "btn-action", "edit", 3, "click"], ["title", "Hapus", 1, "btn-action", "delete", 3, "click"], [1, "empty-state"], [1, "empty-icon"], ["class", "btn-primary", 3, "click", 4, "ngIf"], [1, "pagination"], [1, "pagination-controls"], ["title", "Halaman Sebelumnya", 1, "btn-page", 3, "click", "disabled"], [1, "page-numbers"], ["class", "btn-page-number", 3, "active", "disabled", "click", 4, "ngFor", "ngForOf"], ["title", "Halaman Berikutnya", 1, "btn-page", 3, "click", "disabled"], [1, "pagination-info"], [1, "page-info-text"], [1, "page-separator"], [1, "items-per-page"], [3, "ngModelChange", "change", "ngModel", "disabled"], [3, "value"], [1, "btn-page-number", 3, "click", "disabled"], [1, "modal-overlay", 3, "click"], [1, "modal-content", 3, "click"], [1, "modal-header"], [1, "btn-close", 3, "click", "disabled"], ["class", "modal-notification", 3, "success", "error", "warning", "info", 4, "ngIf"], [1, "modal-body"], ["class", "modal-loading-overlay", 4, "ngIf"], [1, "coach-form"], [1, "form-section"], [1, "photo-upload-container"], [1, "photo-preview"], ["alt", "Preview", 1, "preview-image", 3, "error", "src"], [1, "upload-controls"], ["type", "file", "accept", "image/*", 2, "display", "none", 3, "change", "disabled"], ["type", "button", 1, "btn-upload", 3, "click", "disabled"], ["type", "button", "class", "btn-remove", 3, "disabled", "click", 4, "ngIf"], [1, "upload-hint"], [1, "form-row"], [1, "form-group"], ["type", "text", "name", "coachId", "readonly", "", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "fullName", "placeholder", "Masukkan nama lengkap", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["type", "email", "name", "email", "placeholder", "email@example.com", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["type", "tel", "name", "phone", "placeholder", "08xxxxxxxxxx", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["type", "date", "name", "dateOfBirth", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["name", "gender", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["value", "Laki-laki"], ["value", "Perempuan"], [1, "form-group", "full-width"], ["name", "address", "rows", "3", "placeholder", "Alamat lengkap", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["type", "number", "name", "experience", "min", "0", "placeholder", "0", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["type", "date", "name", "joinDate", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["name", "status", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["type", "number", "name", "salary", "placeholder", "Rp. 0", 3, "ngModelChange", "ngModel", "disabled"], ["name", "bio", "rows", "3", "placeholder", "Deskripsi singkat tentang pelatih...", 3, "ngModelChange", "ngModel", "disabled"], ["type", "text", "name", "emergencyContact", "placeholder", "Nama kontak darurat", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["type", "tel", "name", "emergencyPhone", "placeholder", "08xxxxxxxxxx", "required", "", 3, "ngModelChange", "ngModel", "disabled"], [1, "modal-footer"], [1, "btn-secondary", 3, "click", "disabled"], [1, "btn-primary", 3, "click", "disabled"], ["class", "button-loading", 4, "ngIf"], [1, "modal-notification"], [1, "notification-icon"], [1, "notification-message"], [1, "notification-close", 3, "click"], [1, "modal-loading-overlay"], [1, "modal-spinner"], ["type", "button", 1, "btn-remove", 3, "click", "disabled"], [1, "button-loading"], [1, "button-spinner"], [1, "modal-content", "detail-modal", 3, "click"], [1, "btn-close", 3, "click"], [1, "detail-content"], [1, "detail-header"], [1, "detail-photo"], [3, "error", "src", "alt"], [1, "detail-title"], [1, "status-badges"], [1, "detail-info"], [1, "detail-section"], [1, "detail-grid"], [1, "detail-item"], [1, "label"], [1, "value"], [1, "email-link", 3, "href"], [1, "phone-link", 3, "href"], [1, "detail-item", "full-width"], ["class", "detail-item full-width", 4, "ngIf"], [1, "btn-secondary", 3, "click"]], template: function Coaches_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "h1");
      \u0275\u0275text(4, "\u{1F3CA}\u200D\u2642\uFE0F Data Pelatih");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Kelola data pelatih Lafi Swimming Academy");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 4)(8, "button", 5);
      \u0275\u0275listener("click", function Coaches_Template_button_click_8_listener() {
        return ctx.openModal();
      });
      \u0275\u0275elementStart(9, "span", 6);
      \u0275\u0275text(10, "\u2795");
      \u0275\u0275elementEnd();
      \u0275\u0275text(11, " Tambah Pelatih Baru ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "div", 7)(13, "div", 8);
      \u0275\u0275listener("click", function Coaches_Template_div_click_13_listener() {
        return ctx.onFilterStatus("Aktif");
      });
      \u0275\u0275elementStart(14, "div", 9);
      \u0275\u0275text(15, "\u2705");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 10)(17, "h3");
      \u0275\u0275text(18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "p");
      \u0275\u0275text(20, "Pelatih Aktif");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(21, "div", 11);
      \u0275\u0275listener("click", function Coaches_Template_div_click_21_listener() {
        return ctx.onFilterStatus("Non-Aktif");
      });
      \u0275\u0275elementStart(22, "div", 9);
      \u0275\u0275text(23, "\u23F8\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 10)(25, "h3");
      \u0275\u0275text(26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "p");
      \u0275\u0275text(28, "Non Aktif");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "div", 12);
      \u0275\u0275listener("click", function Coaches_Template_div_click_29_listener() {
        return ctx.onFilterStatus("Cuti");
      });
      \u0275\u0275elementStart(30, "div", 9);
      \u0275\u0275text(31, "\u{1F3D6}\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "div", 10)(33, "h3");
      \u0275\u0275text(34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "p");
      \u0275\u0275text(36, "Sedang Cuti");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(37, "div", 13);
      \u0275\u0275listener("click", function Coaches_Template_div_click_37_listener() {
        return ctx.onFilterStatus("Semua");
      });
      \u0275\u0275elementStart(38, "div", 9);
      \u0275\u0275text(39, "\u{1F4CA}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div", 10)(41, "h3");
      \u0275\u0275text(42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "p");
      \u0275\u0275text(44, "Total Pelatih");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(45, "div", 14)(46, "div", 15)(47, "span", 16);
      \u0275\u0275text(48, "\u{1F50D}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "input", 17);
      \u0275\u0275listener("input", function Coaches_Template_input_input_49_listener($event) {
        return ctx.onSearchChange($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(50, "div", 18)(51, "select", 19);
      \u0275\u0275twoWayListener("ngModelChange", function Coaches_Template_select_ngModelChange_51_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
        return $event;
      });
      \u0275\u0275listener("change", function Coaches_Template_select_change_51_listener($event) {
        return ctx.onFilterChange($event);
      });
      \u0275\u0275elementStart(52, "option", 20);
      \u0275\u0275text(53, "Semua Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "option", 21);
      \u0275\u0275text(55, "Aktif");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "option", 22);
      \u0275\u0275text(57, "Non Aktif");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "option", 23);
      \u0275\u0275text(59, "Cuti");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(60, Coaches_div_60_Template, 4, 0, "div", 24)(61, Coaches_div_61_Template, 24, 6, "div", 25)(62, Coaches_div_62_Template, 28, 13, "div", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275template(63, Coaches_div_63_Template, 116, 39, "div", 27)(64, Coaches_div_64_Template, 91, 33, "div", 27);
      \u0275\u0275elementStart(65, "div", 28)(66, "div", 29)(67, "span", 30);
      \u0275\u0275template(68, Coaches_span_68_Template, 2, 0, "span", 31)(69, Coaches_span_69_Template, 2, 0, "span", 31)(70, Coaches_span_70_Template, 2, 0, "span", 31)(71, Coaches_span_71_Template, 2, 0, "span", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "span", 32);
      \u0275\u0275text(73);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "button", 33);
      \u0275\u0275listener("click", function Coaches_Template_button_click_74_listener() {
        return ctx.hideGlobalNotification();
      });
      \u0275\u0275text(75, "\u2715");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(76, "div", 34);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(18);
      \u0275\u0275textInterpolate(ctx.getActiveCoaches());
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.getInactiveCoaches());
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.getOnLeaveCoaches());
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.getTotalCoaches());
      \u0275\u0275advance(7);
      \u0275\u0275property("value", ctx.searchQuery);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
      \u0275\u0275advance(9);
      \u0275\u0275property("ngIf", ctx.isInitialLoad && ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isInitialLoad);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isInitialLoad && ctx.totalItems > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedCoach);
      \u0275\u0275advance();
      \u0275\u0275classProp("show", ctx.showGlobalNotification)("success", ctx.globalNotificationType === "success")("error", ctx.globalNotificationType === "error")("info", ctx.globalNotificationType === "info")("warning", ctx.globalNotificationType === "warning");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.globalNotificationType === "success");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.globalNotificationType === "error");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.globalNotificationType === "info");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.globalNotificationType === "warning");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.globalNotificationMessage);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("animate", ctx.showGlobalNotification);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinValidator, NgModel, NgForm, DatePipe], styles: [`

.coaches-container[_ngcontent-%COMP%] {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f7fafc;
}
@media (max-width: 768px) {
  .coaches-container[_ngcontent-%COMP%] {
    padding: 1rem;
  }
}
.page-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  gap: 1rem;
  flex-wrap: wrap;
}
.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
@media (max-width: 768px) {
  .page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {
    font-size: 1.5rem;
  }
}
.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: #718096;
  margin: 0;
  font-size: 0.95rem;
}
.page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}
.page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {
  font-size: 1.2rem;
}
.page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:active {
  transform: translateY(0);
}
@media (max-width: 768px) {
  .page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {
    padding: 0.65rem 1.25rem;
    font-size: 0.9rem;
  }
}
@media (max-width: 768px) {
  .page-header[_ngcontent-%COMP%] {
    flex-direction: column;
    align-items: flex-start;
  }
  .page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%] {
    width: 100%;
  }
  .page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {
    width: 100%;
    justify-content: center;
  }
}
.stats-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}
@media (max-width: 768px) {
  .stats-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
}
@media (max-width: 480px) {
  .stats-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
.stat-card[_ngcontent-%COMP%] {
  background: #ffffff;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}
.stat-card[_ngcontent-%COMP%]:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  border-color: currentColor;
}
.stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {
  font-size: 2.5rem;
  line-height: 1;
  opacity: 0.9;
}
@media (max-width: 768px) {
  .stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {
    font-size: 2rem;
  }
}
.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%] {
  flex: 1;
}
.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 0.25rem 0;
  color: #2d3748;
}
@media (max-width: 768px) {
  .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
    font-size: 1.5rem;
  }
}
.stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  color: #718096;
  font-size: 0.9rem;
  font-weight: 500;
}
.stat-card.active[_ngcontent-%COMP%] {
  color: #48bb78;
}
.stat-card.inactive[_ngcontent-%COMP%] {
  color: #a0aec0;
}
.stat-card.leave[_ngcontent-%COMP%] {
  color: #ed8936;
}
.stat-card.total[_ngcontent-%COMP%] {
  color: #667eea;
}
.filter-section[_ngcontent-%COMP%] {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}
@media (max-width: 768px) {
  .filter-section[_ngcontent-%COMP%] {
    flex-direction: column;
  }
}
.search-box[_ngcontent-%COMP%] {
  flex: 1;
  position: relative;
  min-width: 250px;
}
.search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.2rem;
  color: #a0aec0;
  pointer-events: none;
}
.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 3rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background: #ffffff;
}
.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {
  color: #a0aec0;
}
.filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {
  padding: 0.875rem 2.5rem 0.875rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  font-size: 0.95rem;
  background: #ffffff;
  cursor: pointer;
  transition: all 0.3s ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23718096' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
}
.filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
@media (max-width: 768px) {
  .filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {
    width: 100%;
  }
}
.loading-overlay[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}
.loading-overlay[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {
  width: 48px;
  height: 48px;
  border: 4px solid #e2e8f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;
}
.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin-top: 1rem;
  color: #718096;
  font-size: 0.95rem;
}
.table-loading[_ngcontent-%COMP%] {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  border-radius: 0.75rem 0.75rem 0 0;
  z-index: 10;
}
.table-loading[_ngcontent-%COMP%]   .small-spinner[_ngcontent-%COMP%] {
  width: 20px;
  height: 20px;
  border: 2px solid #e2e8f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.6s linear infinite;
}
.table-loading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  color: #718096;
  font-size: 0.9rem;
  font-weight: 500;
}
@keyframes _ngcontent-%COMP%_spin {
  to {
    transform: rotate(360deg);
  }
}
.table-container[_ngcontent-%COMP%] {
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
  position: relative;
  margin-bottom: 1.5rem;
}
.coaches-table[_ngcontent-%COMP%] {
  width: 100%;
  border-collapse: collapse;
}
.coaches-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #5568d3 100%);
  color: white;
}
.coaches-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
  -webkit-user-select: none;
  user-select: none;
}
.coaches-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[style*="cursor: pointer"][_ngcontent-%COMP%]:hover {
  background: rgba(255, 255, 255, 0.1);
}
.coaches-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]   .sort-indicator[_ngcontent-%COMP%] {
  margin-left: 0.5rem;
  font-size: 0.8rem;
  opacity: 0.8;
}
.coaches-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {
  border-bottom: 1px solid #e2e8f0;
  transition: background 0.2s ease;
}
.coaches-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {
  background: #f7fafc;
}
.coaches-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {
  border-bottom: none;
}
.coaches-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
  padding: 1rem;
  vertical-align: middle;
  font-size: 0.9rem;
  color: #2d3748;
}
.coach-photo[_ngcontent-%COMP%] {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}
.coach-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.coach-info[_ngcontent-%COMP%]   .coach-name[_ngcontent-%COMP%] {
  display: block;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.25rem;
}
.coach-info[_ngcontent-%COMP%]   .coach-id[_ngcontent-%COMP%] {
  display: block;
  color: #a0aec0;
  font-size: 0.85rem;
}
.badge[_ngcontent-%COMP%] {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
}
.badge.experience[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
}
.badge.status-aktif[_ngcontent-%COMP%] {
  background: rgba(72, 187, 120, 0.1);
  color: #48bb78;
}
.badge.status-nonaktif[_ngcontent-%COMP%] {
  background: rgba(160, 174, 192, 0.1);
  color: #a0aec0;
}
.badge.status-cuti[_ngcontent-%COMP%] {
  background: rgba(237, 137, 54, 0.1);
  color: #ed8936;
}
.action-buttons[_ngcontent-%COMP%] {
  display: flex;
  gap: 0.5rem;
}
.action-buttons[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%] {
  padding: 0.5rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 1.1rem;
  transition: all 0.2s ease;
  background: transparent;
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.action-buttons[_ngcontent-%COMP%]   .btn-action.view[_ngcontent-%COMP%]:hover {
  background: rgba(66, 153, 225, 0.1);
}
.action-buttons[_ngcontent-%COMP%]   .btn-action.edit[_ngcontent-%COMP%]:hover {
  background: rgba(237, 137, 54, 0.1);
}
.action-buttons[_ngcontent-%COMP%]   .btn-action.delete[_ngcontent-%COMP%]:hover {
  background: rgba(245, 101, 101, 0.1);
}
.empty-state[_ngcontent-%COMP%] {
  text-align: center;
  padding: 4rem 2rem;
  color: #718096;
}
.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}
.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 0.5rem 0;
}
.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0 0 1.5rem 0;
  color: #718096;
}
.empty-state[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.empty-state[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.pagination[_ngcontent-%COMP%] {
  background: #ffffff;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
@media (max-width: 768px) {
  .pagination[_ngcontent-%COMP%] {
    padding: 1rem;
  }
}
.pagination-controls[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.pagination-controls[_ngcontent-%COMP%]   .btn-page[_ngcontent-%COMP%] {
  padding: 0.5rem 1rem;
  border: 2px solid #e2e8f0;
  background: #ffffff;
  color: #2d3748;
  border-radius: 0.5rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}
.pagination-controls[_ngcontent-%COMP%]   .btn-page[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #667eea;
  color: white;
  border-color: #667eea;
}
.pagination-controls[_ngcontent-%COMP%]   .btn-page[_ngcontent-%COMP%]:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.pagination-controls[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%] {
  display: flex;
  gap: 0.25rem;
}
.pagination-controls[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .btn-page-number[_ngcontent-%COMP%] {
  min-width: 40px;
  height: 40px;
  padding: 0.5rem;
  border: 2px solid #e2e8f0;
  background: #ffffff;
  color: #2d3748;
  border-radius: 0.5rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}
.pagination-controls[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .btn-page-number[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #f7fafc;
  border-color: #667eea;
}
.pagination-controls[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .btn-page-number.active[_ngcontent-%COMP%] {
  background: #667eea;
  color: white;
  border-color: #667eea;
}
.pagination-controls[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .btn-page-number[_ngcontent-%COMP%]:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.pagination-info[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;
}
.pagination-info[_ngcontent-%COMP%]   .page-info-text[_ngcontent-%COMP%] {
  color: #718096;
  font-size: 0.9rem;
}
.pagination-info[_ngcontent-%COMP%]   .page-info-text[_ngcontent-%COMP%]   .page-separator[_ngcontent-%COMP%] {
  margin: 0 0.5rem;
  opacity: 0.5;
}
.pagination-info[_ngcontent-%COMP%]   .items-per-page[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #718096;
}
.pagination-info[_ngcontent-%COMP%]   .items-per-page[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {
  padding: 0.375rem 2rem 0.375rem 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  background: #ffffff;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23718096' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.5rem center;
}
.pagination-info[_ngcontent-%COMP%]   .items-per-page[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
}
.pagination-info[_ngcontent-%COMP%]   .items-per-page[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
@media (max-width: 768px) {
  .pagination-info[_ngcontent-%COMP%] {
    flex-direction: column;
    align-items: flex-start;
  }
}
.modal-overlay[_ngcontent-%COMP%] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;
}
.modal-content[_ngcontent-%COMP%] {
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  animation: _ngcontent-%COMP%_slideUp 0.3s ease;
}
.modal-content.detail-modal[_ngcontent-%COMP%] {
  max-width: 900px;
}
.modal-header[_ngcontent-%COMP%] {
  padding: 1.5rem 2rem;
  border-bottom: 2px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  border: none;
  background: #f7fafc;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.25rem;
  color: #718096;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover {
  background: #f56565;
  color: white;
  transform: rotate(90deg);
}
.modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.modal-body[_ngcontent-%COMP%] {
  padding: 2rem;
  overflow-y: auto;
  flex: 1;
  position: relative;
}
@media (max-width: 768px) {
  .modal-body[_ngcontent-%COMP%] {
    padding: 1.5rem;
  }
}
.modal-footer[_ngcontent-%COMP%] {
  padding: 1.5rem 2rem;
  border-top: 2px solid #e2e8f0;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}
.modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.modal-footer[_ngcontent-%COMP%]   button.btn-secondary[_ngcontent-%COMP%] {
  background: #f7fafc;
  color: #2d3748;
}
.modal-footer[_ngcontent-%COMP%]   button.btn-secondary[_ngcontent-%COMP%]:hover {
  background: #e2e8f0;
}
.modal-footer[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%] {
  background: #667eea;
  color: white;
}
.modal-footer[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%]:hover {
  background: #5568d3;
}
.modal-footer[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.modal-loading-overlay[_ngcontent-%COMP%] {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.95);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 1rem;
  z-index: 10;
}
.modal-loading-overlay[_ngcontent-%COMP%]   .modal-spinner[_ngcontent-%COMP%] {
  width: 48px;
  height: 48px;
  border: 4px solid #e2e8f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;
}
.modal-loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin-top: 1rem;
  color: #718096;
  font-weight: 500;
}
.modal-notification[_ngcontent-%COMP%] {
  padding: 1rem 1.5rem;
  border-radius: 0.75rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  animation: _ngcontent-%COMP%_slideDown 0.3s ease;
}
.modal-notification[_ngcontent-%COMP%]   .notification-icon[_ngcontent-%COMP%] {
  font-size: 1.5rem;
  line-height: 1;
}
.modal-notification[_ngcontent-%COMP%]   .notification-message[_ngcontent-%COMP%] {
  flex: 1;
  font-weight: 500;
}
.modal-notification[_ngcontent-%COMP%]   .notification-close[_ngcontent-%COMP%] {
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 1.25rem;
  opacity: 0.7;
  transition: opacity 0.2s ease;
}
.modal-notification[_ngcontent-%COMP%]   .notification-close[_ngcontent-%COMP%]:hover {
  opacity: 1;
}
.modal-notification.success[_ngcontent-%COMP%] {
  background: rgba(72, 187, 120, 0.1);
  color: #48bb78;
  border-left: 4px solid #48bb78;
}
.modal-notification.error[_ngcontent-%COMP%] {
  background: rgba(245, 101, 101, 0.1);
  color: #f56565;
  border-left: 4px solid #f56565;
}
.modal-notification.warning[_ngcontent-%COMP%] {
  background: rgba(237, 137, 54, 0.1);
  color: #ed8936;
  border-left: 4px solid #ed8936;
}
.modal-notification.info[_ngcontent-%COMP%] {
  background: rgba(66, 153, 225, 0.1);
  color: #4299e1;
  border-left: 4px solid #4299e1;
}
.coach-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%] {
  margin-bottom: 2rem;
}
.coach-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]:last-child {
  margin-bottom: 0;
}
.coach-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 1rem 0;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.coach-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}
.coach-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]:last-child {
  margin-bottom: 0;
}
@media (max-width: 768px) {
  .coach-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
.coach-form[_ngcontent-%COMP%]   .form-group.full-width[_ngcontent-%COMP%] {
  grid-column: 1/-1;
}
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  display: block;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], 
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], 
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  font-family: inherit;
}
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, 
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, 
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled, 
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:disabled, 
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:disabled {
  background: #f7fafc;
  cursor: not-allowed;
  opacity: 0.7;
}
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[readonly][_ngcontent-%COMP%], 
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[readonly][_ngcontent-%COMP%], 
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[readonly][_ngcontent-%COMP%] {
  background: #f7fafc;
  cursor: default;
}
.coach-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {
  resize: vertical;
  min-height: 80px;
}
.photo-upload-container[_ngcontent-%COMP%] {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}
@media (max-width: 768px) {
  .photo-upload-container[_ngcontent-%COMP%] {
    flex-direction: column;
  }
}
.photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%] {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #e2e8f0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}
.photo-upload-container[_ngcontent-%COMP%]   .photo-preview[_ngcontent-%COMP%]   .preview-image[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%] {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%], 
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%] {
  padding: 0.75rem 1.5rem;
  border: 2px solid #e2e8f0;
  background: #ffffff;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%]:hover:not(:disabled), 
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #667eea;
  color: white;
  border-color: #667eea;
}
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%]:disabled, 
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%]:hover:not(:disabled) {
  background: #f56565;
  border-color: #f56565;
}
.photo-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .upload-hint[_ngcontent-%COMP%] {
  font-size: 0.85rem;
  color: #a0aec0;
  margin: 0;
}
.button-loading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.button-loading[_ngcontent-%COMP%]   .button-spinner[_ngcontent-%COMP%] {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.6s linear infinite;
}
.detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%] {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #e2e8f0;
}
@media (max-width: 768px) {
  .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%] {
    flex-direction: column;
    text-align: center;
  }
}
.detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-photo[_ngcontent-%COMP%] {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #e2e8f0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}
@media (max-width: 768px) {
  .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-photo[_ngcontent-%COMP%] {
    margin: 0 auto;
  }
}
.detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-title[_ngcontent-%COMP%] {
  flex: 1;
}
.detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  margin: 0 0 0.5rem 0;
  font-size: 1.75rem;
  font-weight: 700;
  color: #2d3748;
}
.detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-title[_ngcontent-%COMP%]   .coach-id[_ngcontent-%COMP%] {
  color: #a0aec0;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  display: block;
}
.detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-title[_ngcontent-%COMP%]   .status-badges[_ngcontent-%COMP%] {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
@media (max-width: 768px) {
  .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-title[_ngcontent-%COMP%]   .status-badges[_ngcontent-%COMP%] {
    justify-content: center;
  }
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%] {
  margin-bottom: 2rem;
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]:last-child {
  margin-bottom: 0;
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 1rem 0;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}
@media (max-width: 768px) {
  .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item.full-width[_ngcontent-%COMP%] {
  grid-column: 1/-1;
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #a0aec0;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {
  display: block;
  font-size: 1rem;
  color: #2d3748;
  font-weight: 500;
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .email-link[_ngcontent-%COMP%], 
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .phone-link[_ngcontent-%COMP%] {
  color: #667eea;
  text-decoration: none;
  transition: color 0.2s ease;
}
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .email-link[_ngcontent-%COMP%]:hover, 
.detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .detail-grid[_ngcontent-%COMP%]   .detail-item[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]   .phone-link[_ngcontent-%COMP%]:hover {
  color: #5568d3;
  text-decoration: underline;
}
.toast-notification[_ngcontent-%COMP%] {
  position: fixed;
  top: 2rem;
  right: 2rem;
  background: #ffffff;
  border-radius: 0.75rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  padding: 1rem 1.5rem;
  min-width: 300px;
  max-width: 500px;
  display: none;
  z-index: 2000;
  animation: _ngcontent-%COMP%_slideInRight 0.3s ease;
}
.toast-notification.show[_ngcontent-%COMP%] {
  display: block;
}
.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-icon[_ngcontent-%COMP%] {
  font-size: 1.5rem;
  line-height: 1;
}
.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-message[_ngcontent-%COMP%] {
  flex: 1;
  font-weight: 500;
  color: #2d3748;
}
.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-close[_ngcontent-%COMP%] {
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 1.25rem;
  opacity: 0.5;
  transition: opacity 0.2s ease;
}
.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-close[_ngcontent-%COMP%]:hover {
  opacity: 1;
}
.toast-notification[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%] {
  height: 4px;
  background: #e2e8f0;
  margin: 0.75rem -1.5rem -1rem;
  border-radius: 0 0 0.75rem 0.75rem;
  overflow: hidden;
}
.toast-notification[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::after {
  content: "";
  display: block;
  height: 100%;
  background: currentColor;
  width: 0%;
}
.toast-notification[_ngcontent-%COMP%]   .toast-progress.animate[_ngcontent-%COMP%]::after {
  animation: _ngcontent-%COMP%_progress 5s linear forwards;
}
.toast-notification.success[_ngcontent-%COMP%] {
  border-left: 4px solid #48bb78;
}
.toast-notification.success[_ngcontent-%COMP%]   .toast-icon[_ngcontent-%COMP%] {
  color: #48bb78;
}
.toast-notification.success[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::after {
  background: #48bb78;
}
.toast-notification.error[_ngcontent-%COMP%] {
  border-left: 4px solid #f56565;
}
.toast-notification.error[_ngcontent-%COMP%]   .toast-icon[_ngcontent-%COMP%] {
  color: #f56565;
}
.toast-notification.error[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::after {
  background: #f56565;
}
.toast-notification.warning[_ngcontent-%COMP%] {
  border-left: 4px solid #ed8936;
}
.toast-notification.warning[_ngcontent-%COMP%]   .toast-icon[_ngcontent-%COMP%] {
  color: #ed8936;
}
.toast-notification.warning[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::after {
  background: #ed8936;
}
.toast-notification.info[_ngcontent-%COMP%] {
  border-left: 4px solid #4299e1;
}
.toast-notification.info[_ngcontent-%COMP%]   .toast-icon[_ngcontent-%COMP%] {
  color: #4299e1;
}
.toast-notification.info[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::after {
  background: #4299e1;
}
@media (max-width: 768px) {
  .toast-notification[_ngcontent-%COMP%] {
    top: 1rem;
    right: 1rem;
    left: 1rem;
    min-width: auto;
  }
}
@keyframes _ngcontent-%COMP%_fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes _ngcontent-%COMP%_slideUp {
  from {
    transform: translateY(2rem);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
@keyframes _ngcontent-%COMP%_slideDown {
  from {
    transform: translateY(-1rem);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
@keyframes _ngcontent-%COMP%_slideInRight {
  from {
    transform: translateX(2rem);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
@keyframes _ngcontent-%COMP%_progress {
  to {
    width: 100%;
  }
}
@media (max-width: 768px) {
  .coaches-container[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .page-header[_ngcontent-%COMP%] {
    flex-direction: column;
    align-items: flex-start;
  }
  .stats-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  .coaches-table[_ngcontent-%COMP%] {
    font-size: 0.85rem;
  }
  .coaches-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], 
   .coaches-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
    padding: 0.75rem 0.5rem;
  }
  .modal-content[_ngcontent-%COMP%] {
    max-height: 95vh;
  }
  .modal-body[_ngcontent-%COMP%] {
    padding: 1.5rem;
  }
}
@media (max-width: 480px) {
  .stats-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .action-buttons[_ngcontent-%COMP%] {
    flex-direction: column;
  }
  .pagination-controls[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .btn-page-number[_ngcontent-%COMP%] {
    min-width: 32px;
    height: 32px;
    font-size: 0.85rem;
  }
}
/*# sourceMappingURL=coaches.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Coaches, [{
    type: Component,
    args: [{ selector: "app-coaches", standalone: true, imports: [CommonModule, FormsModule], template: `<!-- frontend/src/app/pages/sidebar/coaches/coaches.html - COMPLETE & FIXED -->\r
\r
<div class="coaches-container">\r
    <!-- ==================== HEADER SECTION ==================== -->\r
    <div class="page-header">\r
        <div class="header-left">\r
            <h1>\u{1F3CA}\u200D\u2642\uFE0F Data Pelatih</h1>\r
            <p>Kelola data pelatih Lafi Swimming Academy</p>\r
        </div>\r
        <div class="header-right">\r
            <button class="btn-primary" (click)="openModal()">\r
                <span class="icon">\u2795</span>\r
                Tambah Pelatih Baru\r
            </button>\r
        </div>\r
    </div>\r
\r
    <!-- ==================== STATISTICS CARDS ==================== -->\r
    <!-- \u2705 FIXED: Use methods from allCoaches for accurate stats -->\r
    <div class="stats-grid">\r
        <div class="stat-card active" (click)="onFilterStatus('Aktif')" style="cursor: pointer;" title="Klik untuk filter">\r
            <div class="stat-icon">\u2705</div>\r
            <div class="stat-info">\r
                <!-- \u2705 Will show correct count from allCoaches -->\r
                <h3>{{ getActiveCoaches() }}</h3>\r
                <p>Pelatih Aktif</p>\r
            </div>\r
        </div>\r
        \r
        <div class="stat-card inactive" (click)="onFilterStatus('Non-Aktif')" style="cursor: pointer;" title="Klik untuk filter">\r
            <div class="stat-icon">\u23F8\uFE0F</div>\r
            <div class="stat-info">\r
                <h3>{{ getInactiveCoaches() }}</h3>\r
                <p>Non Aktif</p>\r
            </div>\r
        </div>\r
        \r
        <div class="stat-card leave" (click)="onFilterStatus('Cuti')" style="cursor: pointer;" title="Klik untuk filter">\r
            <div class="stat-icon">\u{1F3D6}\uFE0F</div>\r
            <div class="stat-info">\r
                <h3>{{ getOnLeaveCoaches() }}</h3>\r
                <p>Sedang Cuti</p>\r
            </div>\r
        </div>\r
        \r
        <div class="stat-card total" (click)="onFilterStatus('Semua')" style="cursor: pointer;" title="Klik untuk filter">\r
            <div class="stat-icon">\u{1F4CA}</div>\r
            <div class="stat-info">\r
                <!-- \u2705 Will show total 11 from allCoaches -->\r
                <h3>{{ getTotalCoaches() }}</h3>\r
                <p>Total Pelatih</p>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- ==================== FILTER AND SEARCH SECTION ==================== -->\r
    <div class="filter-section">\r
        <div class="search-box">\r
            <span class="search-icon">\u{1F50D}</span>\r
            <input \r
                type="text" \r
                placeholder="Cari nama pelatih, email, nomor telepon..." \r
                [value]="searchQuery"\r
                (input)="onSearchChange($event)" \r
            />\r
        </div>\r
\r
        <div class="filter-group">\r
            <select [(ngModel)]="filterStatus" (change)="onFilterChange($event)">\r
                <option value="Semua">Semua Status</option>\r
                <option value="Aktif">Aktif</option>\r
                <option value="Non-Aktif">Non Aktif</option>\r
                <option value="Cuti">Cuti</option>\r
            </select>\r
        </div>\r
    </div>\r
\r
    <!-- ==================== LOADING STATE (INITIAL) ==================== -->\r
    <div *ngIf="isInitialLoad && isLoading" class="loading-overlay">\r
        <div class="spinner"></div>\r
        <p>Memuat data pelatih...</p>\r
    </div>\r
\r
    <!-- ==================== COACHES TABLE ==================== -->\r
    <div class="table-container" *ngIf="!isInitialLoad">\r
        <!-- Small Loading Indicator (when reloading) -->\r
        <div *ngIf="isLoading && !showModal" class="table-loading">\r
            <div class="small-spinner"></div>\r
            <span>Memuat...</span>\r
        </div>\r
\r
        <table class="coaches-table">\r
            <thead>\r
                <tr>\r
                    <th style="width: 50px;">No</th>\r
                    <th style="width: 70px;">Foto</th>\r
                    <!-- \u2705 Sortable Column -->\r
                    <th style="width: 200px; cursor: pointer;" (click)="onSort('fullName')" title="Klik untuk sort">\r
                        Nama Pelatih\r
                        <span *ngIf="sortBy === 'fullName'" class="sort-indicator">\r
                            {{ sortOrder === 'asc' ? '\u25B2' : '\u25BC' }}\r
                        </span>\r
                    </th>\r
                    <th style="width: 140px;">Telepon</th>\r
                    <!-- \u2705 Sortable Column -->\r
                    <th style="width: 120px; cursor: pointer;" (click)="onSort('experience')" title="Klik untuk sort">\r
                        Pengalaman\r
                        <span *ngIf="sortBy === 'experience'" class="sort-indicator">\r
                            {{ sortOrder === 'asc' ? '\u25B2' : '\u25BC' }}\r
                        </span>\r
                    </th>\r
                    <th style="width: 100px;">Status</th>\r
                    <th style="width: 140px;">Aksi</th>\r
                </tr>\r
            </thead>\r
            <tbody>\r
                <!-- \u2705 FIXED: Use coaches directly (already paginated from backend) -->\r
                <tr *ngFor="let coach of coaches; let i = index; trackBy: trackByCoachId">\r
                    <!-- \u2705 FIXED: Correct numbering with pagination -->\r
                    <td>{{ (currentPage - 1) * itemsPerPage + i + 1 }}</td>\r
                    \r
                    <td>\r
                        <div class="coach-photo">\r
                            <img \r
                                [src]="getPhotoUrl(coach.photo)" \r
                                [alt]="coach.fullName" \r
                                (error)="onImageError($event)"\r
                                loading="lazy"\r
                            />\r
                        </div>\r
                    </td>\r
                    \r
                    <td>\r
                        <div class="coach-info">\r
                            <strong class="coach-name">{{ coach.fullName }}</strong>\r
                            <small class="coach-id">{{ coach.coachId }}</small>\r
                        </div>\r
                    </td>\r
                    \r
                    <td>{{ coach.phone }}</td>\r
                    \r
                    <td>\r
                        <span class="badge experience">\r
                            {{ coach.experience }} Tahun\r
                        </span>\r
                    </td>\r
                    \r
                    <td>\r
                        <span class="badge" [ngClass]="{\r
                            'status-aktif': coach.status === 'Aktif',\r
                            'status-nonaktif': coach.status === 'Non-Aktif',\r
                            'status-cuti': coach.status === 'Cuti'\r
                        }">\r
                            {{ coach.status }}\r
                        </span>\r
                    </td>\r
                    \r
                    <td>\r
                        <div class="action-buttons">\r
                            <button \r
                                class="btn-action view" \r
                                (click)="viewDetails(coach)" \r
                                title="Lihat Detail">\r
                                \u{1F441}\uFE0F\r
                            </button>\r
                            <button \r
                                class="btn-action edit" \r
                                (click)="openModal(coach)" \r
                                title="Edit">\r
                                \u270F\uFE0F\r
                            </button>\r
                            <button \r
                                class="btn-action delete" \r
                                (click)="deleteCoach(coach)" \r
                                title="Hapus">\r
                                \u{1F5D1}\uFE0F\r
                            </button>\r
                        </div>\r
                    </td>\r
                </tr>\r
            </tbody>\r
        </table>\r
\r
        <!-- ==================== EMPTY STATE ==================== -->\r
        <div *ngIf="coaches.length === 0 && !isLoading" class="empty-state">\r
            <div class="empty-icon">\u{1F4ED}</div>\r
            <h3>{{ searchQuery ? 'Tidak ada hasil' : 'Tidak ada data pelatih' }}</h3>\r
            <p *ngIf="searchQuery">Tidak ada hasil untuk pencarian "{{ searchQuery }}"</p>\r
            <p *ngIf="!searchQuery && filterStatus !== 'Semua'">Tidak ada pelatih dengan status {{ filterStatus }}</p>\r
            <p *ngIf="!searchQuery && filterStatus === 'Semua'">Mulai tambahkan pelatih baru untuk akademi renang Anda</p>\r
            <button class="btn-primary" (click)="openModal()" *ngIf="!searchQuery && filterStatus === 'Semua'">\r
                \u2795 Tambah Pelatih Pertama\r
            </button>\r
        </div>\r
    </div>\r
\r
    <!-- ==================== PAGINATION ==================== -->\r
    <!-- \u2705 FIXED: Use backend pagination -->\r
    <div class="pagination" *ngIf="!isInitialLoad && totalItems > 0">\r
        <div class="pagination-controls">\r
            <!-- Previous Button -->\r
            <button \r
                class="btn-page" \r
                [disabled]="!hasPrevPage || isLoading" \r
                (click)="changePage(currentPage - 1)"\r
                title="Halaman Sebelumnya">\r
                \u2039 Prev\r
            </button>\r
\r
            <!-- Page Numbers -->\r
            <div class="page-numbers">\r
                <button \r
                    *ngFor="let page of getPageNumbers()" \r
                    class="btn-page-number"\r
                    [class.active]="page === currentPage"\r
                    (click)="changePage(page)"\r
                    [disabled]="isLoading">\r
                    {{ page }}\r
                </button>\r
            </div>\r
\r
            <!-- Next Button -->\r
            <button \r
                class="btn-page" \r
                [disabled]="!hasNextPage || isLoading" \r
                (click)="changePage(currentPage + 1)"\r
                title="Halaman Berikutnya">\r
                Next \u203A\r
            </button>\r
        </div>\r
\r
        <!-- Pagination Info -->\r
        <div class="pagination-info">\r
            <span class="page-info-text">\r
                Menampilkan {{ coaches.length }} dari {{ totalItems }} pelatih\r
                <span class="page-separator">\u2022</span>\r
                Halaman {{ currentPage }} dari {{ totalPages }}\r
            </span>\r
            \r
            <!-- Items Per Page Selector -->\r
            <div class="items-per-page">\r
                <label>Tampilkan:</label>\r
                <select \r
                    [(ngModel)]="itemsPerPage" \r
                    (change)="changeItemsPerPage(itemsPerPage)"\r
                    [disabled]="isLoading">\r
                    <option [value]="10">10</option>\r
                    <option [value]="25">25</option>\r
                    <option [value]="50">50</option>\r
                    <option [value]="100">100</option>\r
                </select>\r
                <span>per halaman</span>\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
\r
<!-- ==================== MODAL FORM ==================== -->\r
<div class="modal-overlay" *ngIf="showModal" (click)="closeModal()">\r
    <div class="modal-content" (click)="$event.stopPropagation()">\r
        <!-- Modal Header -->\r
        <div class="modal-header">\r
            <h2>{{ isEditMode ? '\u270F\uFE0F Edit Data Pelatih' : '\u2795 Tambah Pelatih Baru' }}</h2>\r
            <button class="btn-close" (click)="closeModal()" [disabled]="isLoading">\u2715</button>\r
        </div>\r
\r
        <!-- In-Modal Notification -->\r
        <div class="modal-notification" *ngIf="showModalNotification"\r
            [class.success]="modalNotificationType === 'success'" \r
            [class.error]="modalNotificationType === 'error'"\r
            [class.warning]="modalNotificationType === 'warning'" \r
            [class.info]="modalNotificationType === 'info'">\r
            <span class="notification-icon">\r
                <span *ngIf="modalNotificationType === 'success'">\u2705</span>\r
                <span *ngIf="modalNotificationType === 'error'">\u274C</span>\r
                <span *ngIf="modalNotificationType === 'warning'">\u26A0\uFE0F</span>\r
                <span *ngIf="modalNotificationType === 'info'">\u2139\uFE0F</span>\r
            </span>\r
            <span class="notification-message">{{ modalNotificationMessage }}</span>\r
            <button class="notification-close" (click)="hideModalNotification()">\u2715</button>\r
        </div>\r
\r
        <!-- Modal Body -->\r
        <div class="modal-body">\r
            <!-- Loading Overlay Inside Modal -->\r
            <div class="modal-loading-overlay" *ngIf="isLoading">\r
                <div class="modal-spinner"></div>\r
                <p>{{ isEditMode ? 'Mengupdate data...' : 'Menyimpan data...' }}</p>\r
            </div>\r
\r
            <form class="coach-form">\r
                <!-- Photo Upload Section -->\r
                <div class="form-section">\r
                    <h3>\u{1F4F8} Foto Pelatih</h3>\r
\r
                    <div class="photo-upload-container">\r
                        <div class="photo-preview">\r
                            <img \r
                                [src]="photoPreview || getPhotoUrl(coachForm.photo)" \r
                                alt="Preview"\r
                                class="preview-image" \r
                                (error)="onImageError($event)"\r
                            />\r
                        </div>\r
\r
                        <div class="upload-controls">\r
                            <input \r
                                type="file" \r
                                #fileInput \r
                                accept="image/*" \r
                                (change)="onFileSelected($event)"\r
                                [disabled]="isLoading" \r
                                style="display: none"\r
                            />\r
\r
                            <button \r
                                type="button" \r
                                class="btn-upload" \r
                                (click)="fileInput.click()" \r
                                [disabled]="isLoading">\r
                                \u{1F4F7} Pilih Foto\r
                            </button>\r
\r
                            <button \r
                                type="button" \r
                                class="btn-remove" \r
                                *ngIf="photoPreview" \r
                                (click)="clearPhotoPreview()"\r
                                [disabled]="isLoading">\r
                                \u{1F5D1}\uFE0F Hapus Preview\r
                            </button>\r
\r
                            <p class="upload-hint">\r
                                Format: JPG, PNG, GIF, WEBP (Max 5MB)\r
                            </p>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Personal Information -->\r
                <div class="form-section">\r
                    <h3>\u{1F464} Informasi Pribadi</h3>\r
\r
                    <div class="form-row">\r
                        <div class="form-group">\r
                            <label>ID Pelatih</label>\r
                            <input type="text" [(ngModel)]="coachForm.coachId" name="coachId" readonly />\r
                        </div>\r
                        <div class="form-group">\r
                            <label>Nama Lengkap *</label>\r
                            <input \r
                                type="text" \r
                                [(ngModel)]="coachForm.fullName" \r
                                name="fullName" \r
                                [disabled]="isLoading"\r
                                placeholder="Masukkan nama lengkap" \r
                                required\r
                            />\r
                        </div>\r
                    </div>\r
\r
                    <div class="form-row">\r
                        <div class="form-group">\r
                            <label>Email *</label>\r
                            <input \r
                                type="email" \r
                                [(ngModel)]="coachForm.email" \r
                                name="email" \r
                                [disabled]="isLoading"\r
                                placeholder="email@example.com" \r
                                required\r
                            />\r
                        </div>\r
                        <div class="form-group">\r
                            <label>Nomor Telepon *</label>\r
                            <input \r
                                type="tel" \r
                                [(ngModel)]="coachForm.phone" \r
                                name="phone" \r
                                [disabled]="isLoading"\r
                                placeholder="08xxxxxxxxxx" \r
                                required\r
                            />\r
                        </div>\r
                    </div>\r
\r
                    <div class="form-row">\r
                        <div class="form-group">\r
                            <label>Tanggal Lahir *</label>\r
                            <input \r
                                type="date" \r
                                [(ngModel)]="coachForm.dateOfBirth" \r
                                name="dateOfBirth"\r
                                [disabled]="isLoading" \r
                                required\r
                            />\r
                        </div>\r
                        <div class="form-group">\r
                            <label>Jenis Kelamin *</label>\r
                            <select [(ngModel)]="coachForm.gender" name="gender" [disabled]="isLoading" required>\r
                                <option value="Laki-laki">Laki-laki</option>\r
                                <option value="Perempuan">Perempuan</option>\r
                            </select>\r
                        </div>\r
                    </div>\r
\r
                    <div class="form-row">\r
                        <div class="form-group full-width">\r
                            <label>Alamat *</label>\r
                            <textarea \r
                                [(ngModel)]="coachForm.address" \r
                                name="address" \r
                                rows="3" \r
                                [disabled]="isLoading"\r
                                placeholder="Alamat lengkap" \r
                                required>\r
                            </textarea>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Professional Information -->\r
                <div class="form-section">\r
                    <h3>\u{1F4BC} Informasi Profesional</h3>\r
\r
                    <div class="form-row">\r
                        <div class="form-group">\r
                            <label>Pengalaman (Tahun) *</label>\r
                            <input \r
                                type="number" \r
                                [(ngModel)]="coachForm.experience" \r
                                name="experience" \r
                                min="0"\r
                                [disabled]="isLoading" \r
                                placeholder="0" \r
                                required\r
                            />\r
                        </div>\r
                        <div class="form-group">\r
                            <label>Tanggal Bergabung *</label>\r
                            <input \r
                                type="date" \r
                                [(ngModel)]="coachForm.joinDate" \r
                                name="joinDate" \r
                                [disabled]="isLoading"\r
                                required\r
                            />\r
                        </div>\r
                    </div>\r
\r
                    <div class="form-row">\r
                        <div class="form-group">\r
                            <label>Status *</label>\r
                            <select [(ngModel)]="coachForm.status" name="status" [disabled]="isLoading" required>\r
                                <option value="Aktif">Aktif</option>\r
                                <option value="Non-Aktif">Non Aktif</option>\r
                                <option value="Cuti">Cuti</option>\r
                            </select>\r
                        </div>\r
                        <div class="form-group">\r
                            <label>Gaji (Opsional)</label>\r
                            <input \r
                                type="number" \r
                                [(ngModel)]="coachForm.salary" \r
                                name="salary" \r
                                [disabled]="isLoading"\r
                                placeholder="Rp. 0"\r
                            />\r
                        </div>\r
                    </div>\r
\r
                    <div class="form-row">\r
                        <div class="form-group full-width">\r
                            <label>Bio / Deskripsi</label>\r
                            <textarea \r
                                [(ngModel)]="coachForm.bio" \r
                                name="bio" \r
                                rows="3" \r
                                [disabled]="isLoading"\r
                                placeholder="Deskripsi singkat tentang pelatih...">\r
                            </textarea>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Emergency Contact -->\r
                <div class="form-section">\r
                    <h3>\u{1F6A8} Kontak Darurat</h3>\r
\r
                    <div class="form-row">\r
                        <div class="form-group">\r
                            <label>Nama Kontak Darurat *</label>\r
                            <input \r
                                type="text" \r
                                [(ngModel)]="coachForm.emergencyContact" \r
                                name="emergencyContact"\r
                                [disabled]="isLoading" \r
                                placeholder="Nama kontak darurat" \r
                                required\r
                            />\r
                        </div>\r
                        <div class="form-group">\r
                            <label>Nomor Telepon Darurat *</label>\r
                            <input \r
                                type="tel" \r
                                [(ngModel)]="coachForm.emergencyPhone" \r
                                name="emergencyPhone"\r
                                [disabled]="isLoading" \r
                                placeholder="08xxxxxxxxxx" \r
                                required\r
                            />\r
                        </div>\r
                    </div>\r
                </div>\r
            </form>\r
        </div>\r
\r
        <!-- Modal Footer -->\r
        <div class="modal-footer">\r
            <button class="btn-secondary" (click)="closeModal()" [disabled]="isLoading">\r
                Batal\r
            </button>\r
            <button class="btn-primary" (click)="saveCoach()" [disabled]="isLoading">\r
                <span *ngIf="!isLoading">\r
                    {{ isEditMode ? '\u{1F4BE} Update Data' : '\u{1F4BE} Simpan Pelatih' }}\r
                </span>\r
                <span *ngIf="isLoading" class="button-loading">\r
                    <span class="button-spinner"></span>\r
                    {{ isEditMode ? 'Mengupdate...' : 'Menyimpan...' }}\r
                </span>\r
            </button>\r
        </div>\r
    </div>\r
</div>\r
\r
<!-- ==================== DETAIL MODAL ==================== -->\r
<div class="modal-overlay" *ngIf="selectedCoach" (click)="closeDetails()">\r
    <div class="modal-content detail-modal" (click)="$event.stopPropagation()">\r
        <div class="modal-header">\r
            <h2>\u{1F441}\uFE0F Detail Pelatih</h2>\r
            <button class="btn-close" (click)="closeDetails()">\u2715</button>\r
        </div>\r
\r
        <div class="modal-body">\r
            <div class="detail-content">\r
                <!-- Detail Header -->\r
                <div class="detail-header">\r
                    <div class="detail-photo">\r
                        <img \r
                            [src]="getPhotoUrl(selectedCoach.photo)" \r
                            [alt]="selectedCoach.fullName"\r
                            (error)="onImageError($event)"\r
                        />\r
                    </div>\r
                    <div class="detail-title">\r
                        <h2>{{ selectedCoach.fullName }}</h2>\r
                        <p class="coach-id">{{ selectedCoach.coachId }}</p>\r
                        <div class="status-badges">\r
                            <span class="badge experience">\r
                                {{ selectedCoach.experience }} Tahun Pengalaman\r
                            </span>\r
                            <span class="badge" [ngClass]="{\r
                                'status-aktif': selectedCoach.status === 'Aktif',\r
                                'status-nonaktif': selectedCoach.status === 'Non-Aktif',\r
                                'status-cuti': selectedCoach.status === 'Cuti'\r
                            }">\r
                                {{ selectedCoach.status }}\r
                            </span>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Detail Info -->\r
                <div class="detail-info">\r
                    <!-- Personal Info -->\r
                    <div class="detail-section">\r
                        <h3>\u{1F4CB} Informasi Pribadi</h3>\r
                        <div class="detail-grid">\r
                            <div class="detail-item">\r
                                <span class="label">Jenis Kelamin</span>\r
                                <span class="value">{{ selectedCoach.gender }}</span>\r
                            </div>\r
                            <div class="detail-item">\r
                                <span class="label">Tanggal Lahir</span>\r
                                <span class="value">{{ selectedCoach.dateOfBirth | date:'dd MMMM yyyy' }}</span>\r
                            </div>\r
                            <div class="detail-item">\r
                                <span class="label">Email</span>\r
                                <span class="value">\r
                                    <a href="mailto:{{ selectedCoach.email }}" class="email-link">\r
                                        \u2709\uFE0F {{ selectedCoach.email }}\r
                                    </a>\r
                                </span>\r
                            </div>\r
                            <div class="detail-item">\r
                                <span class="label">Telepon</span>\r
                                <span class="value">\r
                                    <a href="tel:{{ selectedCoach.phone }}" class="phone-link">\r
                                        \u{1F4DE} {{ selectedCoach.phone }}\r
                                    </a>\r
                                </span>\r
                            </div>\r
                            <div class="detail-item full-width">\r
                                <span class="label">Alamat</span>\r
                                <span class="value">\u{1F4CD} {{ selectedCoach.address }}</span>\r
                            </div>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Professional Info -->\r
                    <div class="detail-section">\r
                        <h3>\u{1F4BC} Informasi Profesional</h3>\r
                        <div class="detail-grid">\r
                            <div class="detail-item">\r
                                <span class="label">Pengalaman</span>\r
                                <span class="value">{{ selectedCoach.experience }} Tahun</span>\r
                            </div>\r
                            <div class="detail-item">\r
                                <span class="label">Bergabung Sejak</span>\r
                                <span class="value">{{ selectedCoach.joinDate | date:'dd MMMM yyyy' }}</span>\r
                            </div>\r
                            <div class="detail-item full-width" *ngIf="selectedCoach.bio">\r
                                <span class="label">Bio</span>\r
                                <span class="value">{{ selectedCoach.bio }}</span>\r
                            </div>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Emergency Contact -->\r
                    <div class="detail-section">\r
                        <h3>\u{1F6A8} Kontak Darurat</h3>\r
                        <div class="detail-grid">\r
                            <div class="detail-item">\r
                                <span class="label">Nama Kontak</span>\r
                                <span class="value">{{ selectedCoach.emergencyContact }}</span>\r
                            </div>\r
                            <div class="detail-item">\r
                                <span class="label">Nomor Telepon</span>\r
                                <span class="value">\r
                                    <a href="tel:{{ selectedCoach.emergencyPhone }}" class="phone-link">\r
                                        \u{1F4DE} {{ selectedCoach.emergencyPhone }}\r
                                    </a>\r
                                </span>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <div class="modal-footer">\r
            <button class="btn-secondary" (click)="closeDetails()">Tutup</button>\r
            <button class="btn-primary" (click)="openModal(selectedCoach); closeDetails()">\r
                \u270F\uFE0F Edit Data\r
            </button>\r
        </div>\r
    </div>\r
</div>\r
\r
<!-- ==================== TOAST NOTIFICATION (GLOBAL) ==================== -->\r
<div class="toast-notification" \r
    [class.show]="showGlobalNotification"\r
    [class.success]="globalNotificationType === 'success'" \r
    [class.error]="globalNotificationType === 'error'"\r
    [class.info]="globalNotificationType === 'info'" \r
    [class.warning]="globalNotificationType === 'warning'">\r
    <div class="toast-content">\r
        <span class="toast-icon">\r
            <span *ngIf="globalNotificationType === 'success'">\u2705</span>\r
            <span *ngIf="globalNotificationType === 'error'">\u274C</span>\r
            <span *ngIf="globalNotificationType === 'info'">\u2139\uFE0F</span>\r
            <span *ngIf="globalNotificationType === 'warning'">\u26A0\uFE0F</span>\r
        </span>\r
        <span class="toast-message">{{ globalNotificationMessage }}</span>\r
        <button class="toast-close" (click)="hideGlobalNotification()">\u2715</button>\r
    </div>\r
    <div class="toast-progress" [class.animate]="showGlobalNotification"></div>\r
</div>\r
`, styles: [`/* src/app/pages/sidebar/coaches/coaches.scss */
.coaches-container {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f7fafc;
}
@media (max-width: 768px) {
  .coaches-container {
    padding: 1rem;
  }
}
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  gap: 1rem;
  flex-wrap: wrap;
}
.page-header .header-left h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
@media (max-width: 768px) {
  .page-header .header-left h1 {
    font-size: 1.5rem;
  }
}
.page-header .header-left p {
  color: #718096;
  margin: 0;
  font-size: 0.95rem;
}
.page-header .header-right .btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}
.page-header .header-right .btn-primary .icon {
  font-size: 1.2rem;
}
.page-header .header-right .btn-primary:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.page-header .header-right .btn-primary:active {
  transform: translateY(0);
}
@media (max-width: 768px) {
  .page-header .header-right .btn-primary {
    padding: 0.65rem 1.25rem;
    font-size: 0.9rem;
  }
}
@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .page-header .header-right {
    width: 100%;
  }
  .page-header .header-right .btn-primary {
    width: 100%;
    justify-content: center;
  }
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}
@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
}
@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
.stat-card {
  background: #ffffff;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}
.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  border-color: currentColor;
}
.stat-card .stat-icon {
  font-size: 2.5rem;
  line-height: 1;
  opacity: 0.9;
}
@media (max-width: 768px) {
  .stat-card .stat-icon {
    font-size: 2rem;
  }
}
.stat-card .stat-info {
  flex: 1;
}
.stat-card .stat-info h3 {
  font-size: 2rem;
  font-weight: 700;
  margin: 0 0 0.25rem 0;
  color: #2d3748;
}
@media (max-width: 768px) {
  .stat-card .stat-info h3 {
    font-size: 1.5rem;
  }
}
.stat-card .stat-info p {
  margin: 0;
  color: #718096;
  font-size: 0.9rem;
  font-weight: 500;
}
.stat-card.active {
  color: #48bb78;
}
.stat-card.inactive {
  color: #a0aec0;
}
.stat-card.leave {
  color: #ed8936;
}
.stat-card.total {
  color: #667eea;
}
.filter-section {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}
@media (max-width: 768px) {
  .filter-section {
    flex-direction: column;
  }
}
.search-box {
  flex: 1;
  position: relative;
  min-width: 250px;
}
.search-box .search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.2rem;
  color: #a0aec0;
  pointer-events: none;
}
.search-box input {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 3rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background: #ffffff;
}
.search-box input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.search-box input::placeholder {
  color: #a0aec0;
}
.filter-group select {
  padding: 0.875rem 2.5rem 0.875rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  font-size: 0.95rem;
  background: #ffffff;
  cursor: pointer;
  transition: all 0.3s ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23718096' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
}
.filter-group select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
@media (max-width: 768px) {
  .filter-group select {
    width: 100%;
  }
}
.loading-overlay {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}
.loading-overlay .spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e2e8f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.loading-overlay p {
  margin-top: 1rem;
  color: #718096;
  font-size: 0.95rem;
}
.table-loading {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  border-radius: 0.75rem 0.75rem 0 0;
  z-index: 10;
}
.table-loading .small-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #e2e8f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
.table-loading span {
  color: #718096;
  font-size: 0.9rem;
  font-weight: 500;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.table-container {
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
  position: relative;
  margin-bottom: 1.5rem;
}
.coaches-table {
  width: 100%;
  border-collapse: collapse;
}
.coaches-table thead {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #5568d3 100%);
  color: white;
}
.coaches-table thead th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
  -webkit-user-select: none;
  user-select: none;
}
.coaches-table thead th[style*="cursor: pointer"]:hover {
  background: rgba(255, 255, 255, 0.1);
}
.coaches-table thead th .sort-indicator {
  margin-left: 0.5rem;
  font-size: 0.8rem;
  opacity: 0.8;
}
.coaches-table tbody tr {
  border-bottom: 1px solid #e2e8f0;
  transition: background 0.2s ease;
}
.coaches-table tbody tr:hover {
  background: #f7fafc;
}
.coaches-table tbody tr:last-child {
  border-bottom: none;
}
.coaches-table tbody tr td {
  padding: 1rem;
  vertical-align: middle;
  font-size: 0.9rem;
  color: #2d3748;
}
.coach-photo {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}
.coach-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.coach-info .coach-name {
  display: block;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.25rem;
}
.coach-info .coach-id {
  display: block;
  color: #a0aec0;
  font-size: 0.85rem;
}
.badge {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
}
.badge.experience {
  background:
    linear-gradient(
      135deg,
      #667eea 0%,
      #764ba2 100%);
  color: white;
}
.badge.status-aktif {
  background: rgba(72, 187, 120, 0.1);
  color: #48bb78;
}
.badge.status-nonaktif {
  background: rgba(160, 174, 192, 0.1);
  color: #a0aec0;
}
.badge.status-cuti {
  background: rgba(237, 137, 54, 0.1);
  color: #ed8936;
}
.action-buttons {
  display: flex;
  gap: 0.5rem;
}
.action-buttons .btn-action {
  padding: 0.5rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 1.1rem;
  transition: all 0.2s ease;
  background: transparent;
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.action-buttons .btn-action.view:hover {
  background: rgba(66, 153, 225, 0.1);
}
.action-buttons .btn-action.edit:hover {
  background: rgba(237, 137, 54, 0.1);
}
.action-buttons .btn-action.delete:hover {
  background: rgba(245, 101, 101, 0.1);
}
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #718096;
}
.empty-state .empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}
.empty-state h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 0.5rem 0;
}
.empty-state p {
  margin: 0 0 1.5rem 0;
  color: #718096;
}
.empty-state .btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.empty-state .btn-primary:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
.pagination {
  background: #ffffff;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
@media (max-width: 768px) {
  .pagination {
    padding: 1rem;
  }
}
.pagination-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.pagination-controls .btn-page {
  padding: 0.5rem 1rem;
  border: 2px solid #e2e8f0;
  background: #ffffff;
  color: #2d3748;
  border-radius: 0.5rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}
.pagination-controls .btn-page:hover:not(:disabled) {
  background: #667eea;
  color: white;
  border-color: #667eea;
}
.pagination-controls .btn-page:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.pagination-controls .page-numbers {
  display: flex;
  gap: 0.25rem;
}
.pagination-controls .page-numbers .btn-page-number {
  min-width: 40px;
  height: 40px;
  padding: 0.5rem;
  border: 2px solid #e2e8f0;
  background: #ffffff;
  color: #2d3748;
  border-radius: 0.5rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
}
.pagination-controls .page-numbers .btn-page-number:hover:not(:disabled) {
  background: #f7fafc;
  border-color: #667eea;
}
.pagination-controls .page-numbers .btn-page-number.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}
.pagination-controls .page-numbers .btn-page-number:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.pagination-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;
}
.pagination-info .page-info-text {
  color: #718096;
  font-size: 0.9rem;
}
.pagination-info .page-info-text .page-separator {
  margin: 0 0.5rem;
  opacity: 0.5;
}
.pagination-info .items-per-page {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #718096;
}
.pagination-info .items-per-page select {
  padding: 0.375rem 2rem 0.375rem 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  background: #ffffff;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23718096' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.5rem center;
}
.pagination-info .items-per-page select:focus {
  outline: none;
  border-color: #667eea;
}
.pagination-info .items-per-page select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
@media (max-width: 768px) {
  .pagination-info {
    flex-direction: column;
    align-items: flex-start;
  }
}
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
  animation: fadeIn 0.2s ease;
}
.modal-content {
  background: #ffffff;
  border-radius: 1rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease;
}
.modal-content.detail-modal {
  max-width: 900px;
}
.modal-header {
  padding: 1.5rem 2rem;
  border-bottom: 2px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.modal-header .btn-close {
  width: 36px;
  height: 36px;
  border: none;
  background: #f7fafc;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.25rem;
  color: #718096;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-header .btn-close:hover {
  background: #f56565;
  color: white;
  transform: rotate(90deg);
}
.modal-header .btn-close:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.modal-body {
  padding: 2rem;
  overflow-y: auto;
  flex: 1;
  position: relative;
}
@media (max-width: 768px) {
  .modal-body {
    padding: 1.5rem;
  }
}
.modal-footer {
  padding: 1.5rem 2rem;
  border-top: 2px solid #e2e8f0;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}
.modal-footer button {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.modal-footer button.btn-secondary {
  background: #f7fafc;
  color: #2d3748;
}
.modal-footer button.btn-secondary:hover {
  background: #e2e8f0;
}
.modal-footer button.btn-primary {
  background: #667eea;
  color: white;
}
.modal-footer button.btn-primary:hover {
  background: #5568d3;
}
.modal-footer button.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.modal-loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.95);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 1rem;
  z-index: 10;
}
.modal-loading-overlay .modal-spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e2e8f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.modal-loading-overlay p {
  margin-top: 1rem;
  color: #718096;
  font-weight: 500;
}
.modal-notification {
  padding: 1rem 1.5rem;
  border-radius: 0.75rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  animation: slideDown 0.3s ease;
}
.modal-notification .notification-icon {
  font-size: 1.5rem;
  line-height: 1;
}
.modal-notification .notification-message {
  flex: 1;
  font-weight: 500;
}
.modal-notification .notification-close {
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 1.25rem;
  opacity: 0.7;
  transition: opacity 0.2s ease;
}
.modal-notification .notification-close:hover {
  opacity: 1;
}
.modal-notification.success {
  background: rgba(72, 187, 120, 0.1);
  color: #48bb78;
  border-left: 4px solid #48bb78;
}
.modal-notification.error {
  background: rgba(245, 101, 101, 0.1);
  color: #f56565;
  border-left: 4px solid #f56565;
}
.modal-notification.warning {
  background: rgba(237, 137, 54, 0.1);
  color: #ed8936;
  border-left: 4px solid #ed8936;
}
.modal-notification.info {
  background: rgba(66, 153, 225, 0.1);
  color: #4299e1;
  border-left: 4px solid #4299e1;
}
.coach-form .form-section {
  margin-bottom: 2rem;
}
.coach-form .form-section:last-child {
  margin-bottom: 0;
}
.coach-form .form-section h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 1rem 0;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.coach-form .form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}
.coach-form .form-row:last-child {
  margin-bottom: 0;
}
@media (max-width: 768px) {
  .coach-form .form-row {
    grid-template-columns: 1fr;
  }
}
.coach-form .form-group.full-width {
  grid-column: 1/-1;
}
.coach-form .form-group label {
  display: block;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}
.coach-form .form-group input,
.coach-form .form-group select,
.coach-form .form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  font-family: inherit;
}
.coach-form .form-group input:focus,
.coach-form .form-group select:focus,
.coach-form .form-group textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.coach-form .form-group input:disabled,
.coach-form .form-group select:disabled,
.coach-form .form-group textarea:disabled {
  background: #f7fafc;
  cursor: not-allowed;
  opacity: 0.7;
}
.coach-form .form-group input[readonly],
.coach-form .form-group select[readonly],
.coach-form .form-group textarea[readonly] {
  background: #f7fafc;
  cursor: default;
}
.coach-form .form-group textarea {
  resize: vertical;
  min-height: 80px;
}
.photo-upload-container {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}
@media (max-width: 768px) {
  .photo-upload-container {
    flex-direction: column;
  }
}
.photo-upload-container .photo-preview {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #e2e8f0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}
.photo-upload-container .photo-preview .preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.photo-upload-container .upload-controls {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.photo-upload-container .upload-controls .btn-upload,
.photo-upload-container .upload-controls .btn-remove {
  padding: 0.75rem 1.5rem;
  border: 2px solid #e2e8f0;
  background: #ffffff;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.photo-upload-container .upload-controls .btn-upload:hover:not(:disabled),
.photo-upload-container .upload-controls .btn-remove:hover:not(:disabled) {
  background: #667eea;
  color: white;
  border-color: #667eea;
}
.photo-upload-container .upload-controls .btn-upload:disabled,
.photo-upload-container .upload-controls .btn-remove:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.photo-upload-container .upload-controls .btn-remove:hover:not(:disabled) {
  background: #f56565;
  border-color: #f56565;
}
.photo-upload-container .upload-controls .upload-hint {
  font-size: 0.85rem;
  color: #a0aec0;
  margin: 0;
}
.button-loading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.button-loading .button-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
.detail-content .detail-header {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #e2e8f0;
}
@media (max-width: 768px) {
  .detail-content .detail-header {
    flex-direction: column;
    text-align: center;
  }
}
.detail-content .detail-header .detail-photo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #e2e8f0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}
@media (max-width: 768px) {
  .detail-content .detail-header .detail-photo {
    margin: 0 auto;
  }
}
.detail-content .detail-header .detail-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.detail-content .detail-header .detail-title {
  flex: 1;
}
.detail-content .detail-header .detail-title h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.75rem;
  font-weight: 700;
  color: #2d3748;
}
.detail-content .detail-header .detail-title .coach-id {
  color: #a0aec0;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  display: block;
}
.detail-content .detail-header .detail-title .status-badges {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
@media (max-width: 768px) {
  .detail-content .detail-header .detail-title .status-badges {
    justify-content: center;
  }
}
.detail-content .detail-info .detail-section {
  margin-bottom: 2rem;
}
.detail-content .detail-info .detail-section:last-child {
  margin-bottom: 0;
}
.detail-content .detail-info .detail-section h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 1rem 0;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e2e8f0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.detail-content .detail-info .detail-section .detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}
@media (max-width: 768px) {
  .detail-content .detail-info .detail-section .detail-grid {
    grid-template-columns: 1fr;
  }
}
.detail-content .detail-info .detail-section .detail-grid .detail-item.full-width {
  grid-column: 1/-1;
}
.detail-content .detail-info .detail-section .detail-grid .detail-item .label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #a0aec0;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.detail-content .detail-info .detail-section .detail-grid .detail-item .value {
  display: block;
  font-size: 1rem;
  color: #2d3748;
  font-weight: 500;
}
.detail-content .detail-info .detail-section .detail-grid .detail-item .value .email-link,
.detail-content .detail-info .detail-section .detail-grid .detail-item .value .phone-link {
  color: #667eea;
  text-decoration: none;
  transition: color 0.2s ease;
}
.detail-content .detail-info .detail-section .detail-grid .detail-item .value .email-link:hover,
.detail-content .detail-info .detail-section .detail-grid .detail-item .value .phone-link:hover {
  color: #5568d3;
  text-decoration: underline;
}
.toast-notification {
  position: fixed;
  top: 2rem;
  right: 2rem;
  background: #ffffff;
  border-radius: 0.75rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  padding: 1rem 1.5rem;
  min-width: 300px;
  max-width: 500px;
  display: none;
  z-index: 2000;
  animation: slideInRight 0.3s ease;
}
.toast-notification.show {
  display: block;
}
.toast-notification .toast-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.toast-notification .toast-content .toast-icon {
  font-size: 1.5rem;
  line-height: 1;
}
.toast-notification .toast-content .toast-message {
  flex: 1;
  font-weight: 500;
  color: #2d3748;
}
.toast-notification .toast-content .toast-close {
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 1.25rem;
  opacity: 0.5;
  transition: opacity 0.2s ease;
}
.toast-notification .toast-content .toast-close:hover {
  opacity: 1;
}
.toast-notification .toast-progress {
  height: 4px;
  background: #e2e8f0;
  margin: 0.75rem -1.5rem -1rem;
  border-radius: 0 0 0.75rem 0.75rem;
  overflow: hidden;
}
.toast-notification .toast-progress::after {
  content: "";
  display: block;
  height: 100%;
  background: currentColor;
  width: 0%;
}
.toast-notification .toast-progress.animate::after {
  animation: progress 5s linear forwards;
}
.toast-notification.success {
  border-left: 4px solid #48bb78;
}
.toast-notification.success .toast-icon {
  color: #48bb78;
}
.toast-notification.success .toast-progress::after {
  background: #48bb78;
}
.toast-notification.error {
  border-left: 4px solid #f56565;
}
.toast-notification.error .toast-icon {
  color: #f56565;
}
.toast-notification.error .toast-progress::after {
  background: #f56565;
}
.toast-notification.warning {
  border-left: 4px solid #ed8936;
}
.toast-notification.warning .toast-icon {
  color: #ed8936;
}
.toast-notification.warning .toast-progress::after {
  background: #ed8936;
}
.toast-notification.info {
  border-left: 4px solid #4299e1;
}
.toast-notification.info .toast-icon {
  color: #4299e1;
}
.toast-notification.info .toast-progress::after {
  background: #4299e1;
}
@media (max-width: 768px) {
  .toast-notification {
    top: 1rem;
    right: 1rem;
    left: 1rem;
    min-width: auto;
  }
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes slideUp {
  from {
    transform: translateY(2rem);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
@keyframes slideDown {
  from {
    transform: translateY(-1rem);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
@keyframes slideInRight {
  from {
    transform: translateX(2rem);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
@keyframes progress {
  to {
    width: 100%;
  }
}
@media (max-width: 768px) {
  .coaches-container {
    padding: 1rem;
  }
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  .coaches-table {
    font-size: 0.85rem;
  }
  .coaches-table thead th,
  .coaches-table tbody td {
    padding: 0.75rem 0.5rem;
  }
  .modal-content {
    max-height: 95vh;
  }
  .modal-body {
    padding: 1.5rem;
  }
}
@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  .action-buttons {
    flex-direction: column;
  }
  .pagination-controls .page-numbers .btn-page-number {
    min-width: 32px;
    height: 32px;
    font-size: 0.85rem;
  }
}
/*# sourceMappingURL=coaches.css.map */
`] }]
  }], () => [{ type: CoachService }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Coaches, { className: "Coaches", filePath: "src/app/pages/sidebar/coaches/coaches.ts", lineNumber: 20 });
})();
export {
  Coaches
};
//# sourceMappingURL=coaches-TTNDXIYK.js.map
