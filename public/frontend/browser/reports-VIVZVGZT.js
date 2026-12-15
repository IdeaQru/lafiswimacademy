import {
  require_sweetalert2_all
} from "./chunk-MWN2I24X.js";
import {
  AuthService
} from "./chunk-T2FFJF4J.js";
import "./chunk-VEDQZEV6.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  ɵNgSelectMultipleOption
} from "./chunk-QMP6DZHR.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  EventEmitter,
  HttpClient,
  Inject,
  Input,
  NgClass,
  NgForOf,
  NgIf,
  Output,
  PLATFORM_ID,
  Subject,
  __spreadProps,
  __spreadValues,
  __toESM,
  catchError,
  environment,
  finalize,
  isPlatformBrowser,
  of,
  setClassMetadata,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-5EJKFZTC.js";

// src/app/pages/sidebar/reports/student-report/student-report.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
function StudentReport_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function StudentReport_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275text(1, " \u2715 ");
    \u0275\u0275elementEnd();
  }
}
function StudentReport_div_5_small_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u26A1 Loaded in ", ctx_r1.loadDuration);
  }
}
function StudentReport_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span");
    \u0275\u0275text(2, "Menampilkan ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " dari ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, StudentReport_div_5_small_9_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.filteredStudents.length);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.students.length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.loadDuration);
  }
}
function StudentReport_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "div", 14);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat daftar siswa...");
    \u0275\u0275elementEnd()();
  }
}
function StudentReport_div_7_tr_28_button_32_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4F1} WA");
    \u0275\u0275elementEnd();
  }
}
function StudentReport_div_7_tr_28_button_32_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u23F3");
    \u0275\u0275elementEnd();
  }
}
function StudentReport_div_7_tr_28_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function StudentReport_div_7_tr_28_button_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const student_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sendPDFToWhatsApp(student_r4));
    });
    \u0275\u0275template(1, StudentReport_div_7_tr_28_button_32_span_1_Template, 2, 0, "span", 12)(2, StudentReport_div_7_tr_28_button_32_span_2_Template, 2, 0, "span", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const student_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isSendingWhatsApp || !student_r4.phone)("title", !student_r4.phone ? "Nomor HP tidak tersedia" : "Kirim laporan ke WhatsApp siswa");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isSendingWhatsApp);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isSendingWhatsApp);
  }
}
function StudentReport_div_7_tr_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td")(9, "span", 19);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td", 20);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 21);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 22);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 23);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 23);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 20)(22, "div", 24);
    \u0275\u0275element(23, "div", 25);
    \u0275\u0275elementStart(24, "span", 26);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "td")(27, "div", 27)(28, "button", 28);
    \u0275\u0275listener("click", function StudentReport_div_7_tr_28_Template_button_click_28_listener() {
      const student_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewDetail(student_r4));
    });
    \u0275\u0275text(29, " \u{1F441}\uFE0F Detail ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 29);
    \u0275\u0275listener("click", function StudentReport_div_7_tr_28_Template_button_click_30_listener() {
      const student_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.exportPDF(student_r4._id));
    });
    \u0275\u0275text(31, " \u{1F4C4} PDF ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, StudentReport_div_7_tr_28_button_32_Template, 3, 4, "button", 30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const student_r4 = ctx.$implicit;
    const i_r6 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r6 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(student_r4.studentId);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", student_r4.fullName, " (", student_r4.shortName, ")");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.getStatusBadgeClass(student_r4.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", student_r4.status, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(student_r4.totalSessions));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(student_r4.hadir));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(student_r4.tidakHadir));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(student_r4.izin));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(student_r4.sakit));
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", student_r4.attendanceRate, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", student_r4.attendanceRate, "%");
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.isExporting);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isAdmin());
  }
}
function StudentReport_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "table", 17)(3, "thead")(4, "tr")(5, "th");
    \u0275\u0275text(6, "No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "ID Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Nama Lengkap");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Total Sesi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Hadir");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Tidak Hadir");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Izin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th");
    \u0275\u0275text(22, "Sakit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th");
    \u0275\u0275text(24, "Tingkat Kehadiran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "th");
    \u0275\u0275text(26, "Aksi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "tbody");
    \u0275\u0275template(28, StudentReport_div_7_tr_28_Template, 33, 16, "tr", 18);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(28);
    \u0275\u0275property("ngForOf", ctx_r1.filteredStudents);
  }
}
function StudentReport_div_8_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('Tidak ditemukan siswa dengan kata kunci "', ctx_r1.searchQuery, '"');
  }
}
function StudentReport_div_8_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Belum ada data siswa dalam periode ini");
    \u0275\u0275elementEnd();
  }
}
function StudentReport_div_8_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function StudentReport_div_8_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275text(1, " Tampilkan Semua ");
    \u0275\u0275elementEnd();
  }
}
function StudentReport_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33);
    \u0275\u0275text(2, "\u{1F464}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Tidak Ada Data");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, StudentReport_div_8_p_5_Template, 2, 1, "p", 12)(6, StudentReport_div_8_p_6_Template, 2, 0, "p", 12)(7, StudentReport_div_8_button_7_Template, 2, 0, "button", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.searchQuery);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.searchQuery);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.searchQuery);
  }
}
function StudentReport_div_9_div_7_div_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275element(1, "div", 60);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat riwayat latihan...");
    \u0275\u0275elementEnd()();
  }
}
function StudentReport_div_9_div_7_div_53_div_4_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78)(1, "span", 75);
    \u0275\u0275text(2, "Catatan:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 79);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r9.notes);
  }
}
function StudentReport_div_9_div_7_div_53_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 67)(4, "div", 68)(5, "div", 69)(6, "span", 70);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 71);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 72);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 73)(13, "div", 74)(14, "span", 75);
    \u0275\u0275text(15, "Program:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 76);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 74)(19, "span", 75);
    \u0275\u0275text(20, "Lokasi:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 76);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 74)(24, "span", 75);
    \u0275\u0275text(25, "Pelatih:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 76);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(28, StudentReport_div_9_div_7_div_53_div_4_div_28_Template, 5, 1, "div", 77);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    const i_r10 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r10 + 1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(item_r9.date));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.time);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.getAttendanceBadgeClass(item_r9.attendance));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r9.attendance, " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(item_r9.program);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r9.location);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", item_r9.coachName, " (", item_r9.coachSpecialization, ")");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r9.notes && item_r9.notes !== "-");
  }
}
function StudentReport_div_9_div_7_div_53_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80)(1, "p");
    \u0275\u0275text(2, "\u{1F4DD} Belum ada riwayat latihan dalam periode ini");
    \u0275\u0275elementEnd()();
  }
}
function StudentReport_div_9_div_7_div_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61)(1, "h3");
    \u0275\u0275text(2, "\u{1F4CB} Riwayat Latihan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 62);
    \u0275\u0275template(4, StudentReport_div_9_div_7_div_53_div_4_Template, 29, 10, "div", 63)(5, StudentReport_div_9_div_7_div_53_div_5_Template, 3, 0, "div", 64);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.studentDetail.history);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.studentDetail.history.length === 0);
  }
}
function StudentReport_div_9_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 45)(2, "div", 46)(3, "div", 47)(4, "span", 48);
    \u0275\u0275text(5, "Nama:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 49)(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 47)(10, "span", 48);
    \u0275\u0275text(11, "ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 49);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 47)(15, "span", 48);
    \u0275\u0275text(16, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 19);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(19, "div", 50)(20, "div", 51)(21, "span", 52);
    \u0275\u0275text(22, "\u{1F4CA}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 53)(24, "strong");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "small");
    \u0275\u0275text(27, "Total Sesi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 54)(29, "span", 52);
    \u0275\u0275text(30, "\u2705");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 53)(32, "strong");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "small");
    \u0275\u0275text(35, "Hadir");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 55)(37, "span", 52);
    \u0275\u0275text(38, "\u274C");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 53)(40, "strong");
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "small");
    \u0275\u0275text(43, "Tidak Hadir");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "div", 56)(45, "span", 52);
    \u0275\u0275text(46, "\u{1F4C8}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 53)(48, "strong");
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "small");
    \u0275\u0275text(51, "Kehadiran");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(52, StudentReport_div_9_div_7_div_52_Template, 4, 0, "div", 57)(53, StudentReport_div_9_div_7_div_53_Template, 6, 2, "div", 58);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate2("", ctx_r1.selectedStudent.fullName, " (", ctx_r1.selectedStudent.shortName, ") ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedStudent.studentId);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r1.getStatusBadgeClass(ctx_r1.selectedStudent.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedStudent.status, " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.selectedStudent.totalSessions);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.selectedStudent.hadir);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.selectedStudent.tidakHadir);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedStudent.attendanceRate, "%");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.isLoadingDetail);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingDetail && ctx_r1.studentDetail);
  }
}
function StudentReport_div_9_button_13_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4F1} Kirim ke WhatsApp");
    \u0275\u0275elementEnd();
  }
}
function StudentReport_div_9_button_13_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u23F3 Mengirim...");
    \u0275\u0275elementEnd();
  }
}
function StudentReport_div_9_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function StudentReport_div_9_button_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sendPDFToWhatsApp(ctx_r1.selectedStudent));
    });
    \u0275\u0275template(1, StudentReport_div_9_button_13_span_1_Template, 2, 0, "span", 12)(2, StudentReport_div_9_button_13_span_2_Template, 2, 0, "span", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isSendingWhatsApp || !(ctx_r1.selectedStudent == null ? null : ctx_r1.selectedStudent.phone))("title", !(ctx_r1.selectedStudent == null ? null : ctx_r1.selectedStudent.phone) ? "Nomor HP tidak tersedia" : "Kirim laporan ke WhatsApp siswa");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isSendingWhatsApp);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isSendingWhatsApp);
  }
}
function StudentReport_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function StudentReport_div_9_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetail());
    });
    \u0275\u0275elementStart(1, "div", 37);
    \u0275\u0275listener("click", function StudentReport_div_9_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 38)(3, "h2");
    \u0275\u0275text(4, "\u{1F4CB} Detail Riwayat Latihan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 39);
    \u0275\u0275listener("click", function StudentReport_div_9_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetail());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, StudentReport_div_9_div_7_Template, 54, 11, "div", 40);
    \u0275\u0275elementStart(8, "div", 41)(9, "button", 35);
    \u0275\u0275listener("click", function StudentReport_div_9_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetail());
    });
    \u0275\u0275text(10, " Tutup ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 42);
    \u0275\u0275listener("click", function StudentReport_div_9_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportPDF(ctx_r1.selectedStudent._id));
    });
    \u0275\u0275text(12, " \u{1F4C4} Export PDF ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, StudentReport_div_9_button_13_Template, 3, 4, "button", 43);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.selectedStudent);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.isExporting);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isAdmin());
  }
}
var StudentReport = class _StudentReport {
  http;
  cdr;
  dateRange;
  currentUserRole = "";
  // ✅ ADD THIS - Get from parent
  toast = new EventEmitter();
  // Loading states
  isLoading = false;
  isLoadingDetail = false;
  isExporting = false;
  isSendingWhatsApp = false;
  // ✅ ADD THIS
  // Student list with stats
  students = [];
  filteredStudents = [];
  // Search
  searchQuery = "";
  // Selected student detail
  selectedStudent = null;
  studentDetail = null;
  showDetailModal = false;
  // Performance
  loadDuration = "";
  destroy$ = new Subject();
  constructor(http, cdr) {
    this.http = http;
    this.cdr = cdr;
  }
  ngOnInit() {
    console.log("\u{1F465} Student Report Component initialized");
    console.log("   Current user role:", this.currentUserRole);
    this.loadStudentList();
  }
  ngOnChanges(changes) {
    if (changes["dateRange"] && !changes["dateRange"].firstChange) {
      this.loadStudentList();
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  // ==================== ROLE CHECK ====================
  /**
   * ✅ Check if current user is admin (case-insensitive)
   */
  isAdmin() {
    const role = (this.currentUserRole || "").toLowerCase();
    console.log("\u{1F50D} isAdmin check:", { currentUserRole: this.currentUserRole, role, isAdmin: role === "admin" });
    return role === "admin";
  }
  // ==================== LOAD STUDENT LIST ====================
  loadStudentList() {
    const startTime = performance.now();
    this.isLoading = true;
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };
    this.http.get(`${environment.apiUrl}/reports/students/list`, { params }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      const duration = performance.now() - startTime;
      this.loadDuration = `${Math.round(duration)}ms`;
      this.cdr.detectChanges();
    })).subscribe({
      next: (response) => {
        console.log("Student list:", response);
        this.students = response.data || [];
        this.filteredStudents = [...this.students];
      },
      error: (error) => {
        console.error("Error loading student list:", error);
        this.toast.emit({ message: "Gagal memuat daftar siswa", type: "error" });
      }
    });
  }
  // ==================== SEARCH ====================
  onSearchInput() {
    const query = this.searchQuery.toLowerCase().trim();
    if (!query) {
      this.filteredStudents = [...this.students];
      return;
    }
    this.filteredStudents = this.students.filter((student) => student.fullName.toLowerCase().includes(query) || student.studentId.toLowerCase().includes(query));
  }
  clearSearch() {
    this.searchQuery = "";
    this.filteredStudents = [...this.students];
  }
  // ==================== STUDENT DETAIL ====================
  viewDetail(student) {
    this.selectedStudent = student;
    this.loadStudentDetail(student._id);
    this.showDetailModal = true;
  }
  loadStudentDetail(studentId) {
    this.isLoadingDetail = true;
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };
    this.http.get(`${environment.apiUrl}/reports/student/${studentId}`, { params }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoadingDetail = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (response) => {
        console.log("Student detail:", response);
        this.studentDetail = response.data;
      },
      error: (error) => {
        console.error("Error loading student detail:", error);
        this.toast.emit({ message: "Gagal memuat detail siswa", type: "error" });
      }
    });
  }
  closeDetail() {
    this.showDetailModal = false;
    this.selectedStudent = null;
    this.studentDetail = null;
  }
  // ==================== EXPORT PDF ====================
  exportPDF(studentId) {
    if (this.isExporting)
      return;
    this.isExporting = true;
    this.toast.emit({ message: "Mengekspor laporan ke PDF...", type: "info" });
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate,
      format: "pdf",
      reportType: "student-individual",
      studentId
    };
    this.http.get(`${environment.apiUrl}/reports/export`, {
      params,
      responseType: "blob"
    }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isExporting = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (blob) => {
        const student = this.students.find((s) => s._id === studentId);
        this.downloadFile(blob, `laporan-siswa-${student?.studentId}-${Date.now()}.pdf`);
        this.toast.emit({ message: "Laporan PDF berhasil diunduh!", type: "success" });
      },
      error: () => {
        this.toast.emit({ message: "Gagal mengekspor PDF", type: "error" });
      }
    });
  }
  // ==================== ✅ SEND PDF TO WHATSAPP ====================
  /**
   * ✅ Send PDF report to student's WhatsApp
   * Only accessible by admin
   */
  async sendPDFToWhatsApp(student) {
    if (!this.isAdmin()) {
      import_sweetalert2.default.fire({
        icon: "error",
        title: "Akses Ditolak",
        text: "Hanya admin yang dapat mengirim laporan ke WhatsApp.",
        confirmButtonColor: "#3b6fad"
      });
      return;
    }
    if (!student.phone) {
      import_sweetalert2.default.fire({
        icon: "error",
        title: "Nomor HP Tidak Tersedia",
        html: `
          <p>Siswa <strong>${student.fullName}</strong> belum memiliki nomor HP.</p>
          <p>Silakan update data siswa terlebih dahulu.</p>
        `,
        confirmButtonColor: "#3b6fad"
      });
      return;
    }
    const result = await import_sweetalert2.default.fire({
      title: "Kirim Laporan ke WhatsApp?",
      html: `
        <div style="text-align: left; padding: 10px;">
          <p style="margin-bottom: 10px;">Laporan akan dikirim ke:</p>
          <div style="background: #f0f9ff; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
            <strong style="font-size: 16px;">${student.fullName}</strong><br>
            <small style="color: #666;">ID: ${student.studentId}</small><br>
            <span style="color: #25D366; font-weight: 600;">\u{1F4F1} ${student.phone}</span>
          </div>
          <div style="background: #f9fafb; padding: 10px; border-radius: 8px; font-size: 13px;">
            <strong>Periode:</strong><br>
            ${this.formatDateFull(this.dateRange.startDate)} - ${this.formatDateFull(this.dateRange.endDate)}
          </div>
        </div>
      `,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "\u{1F4F1} Kirim Sekarang",
      cancelButtonText: "Batal",
      confirmButtonColor: "#25D366",
      // WhatsApp green
      cancelButtonColor: "#d33",
      width: "500px"
    });
    if (!result.isConfirmed)
      return;
    this.isSendingWhatsApp = true;
    this.toast.emit({
      message: `Mengirim laporan ke ${student.fullName}...`,
      type: "info"
    });
    const body = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };
    this.http.post(`${environment.apiUrl}/reports/student/${student._id}/send-whatsapp`, body).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isSendingWhatsApp = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (response) => {
        console.log("\u2705 PDF sent to WhatsApp:", response);
        import_sweetalert2.default.fire({
          icon: "success",
          title: "Berhasil Dikirim!",
          html: `
              <div style="text-align: left; padding: 10px;">
                <p style="margin-bottom: 10px;">Laporan berhasil dikirim ke:</p>
                <div style="background: #f0fdf4; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                  <strong style="font-size: 16px;">${student.fullName}</strong><br>
                  <span style="color: #25D366; font-weight: 600;">\u{1F4F1} ${student.phone}</span>
                </div>
                <div style="background: #f0f9ff; padding: 10px; border-radius: 8px; font-size: 13px;">
                  <strong>\u{1F4CA} Statistik:</strong><br>
                  \u2705 Total Sesi: ${response.data?.stats?.total || 0}<br>
                  \u2705 Hadir: ${response.data?.stats?.hadir || 0}<br>
                  \u{1F4C8} Tingkat Kehadiran: ${student.attendanceRate}%
                </div>
              </div>
            `,
          timer: 5e3,
          showConfirmButton: true,
          confirmButtonText: "OK",
          confirmButtonColor: "#25D366"
        });
        this.toast.emit({
          message: `Laporan berhasil dikirim ke ${student.fullName}!`,
          type: "success"
        });
      },
      error: (error) => {
        console.error("\u274C Error sending PDF:", error);
        const errorMsg = error?.error?.message || error?.message || "Gagal mengirim laporan ke WhatsApp";
        import_sweetalert2.default.fire({
          icon: "error",
          title: "Gagal Mengirim",
          html: `
              <p>${errorMsg}</p>
              ${error?.error?.error ? `<small style="color: #666;">${error.error.error}</small>` : ""}
            `,
          confirmButtonColor: "#3b6fad"
        });
        this.toast.emit({
          message: errorMsg,
          type: "error"
        });
      }
    });
  }
  // ==================== UTILITIES ====================
  downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }
  /**
   * ✅ Format date (full version for display)
   */
  formatDateFull(date) {
    if (!date)
      return "-";
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
  formatNumber(num) {
    return num.toString();
  }
  getAttendanceBadgeClass(attendance) {
    switch (attendance) {
      case "Hadir":
        return "badge-success";
      case "Tidak Hadir":
        return "badge-danger";
      case "Izin":
        return "badge-warning";
      case "Sakit":
        return "badge-info";
      default:
        return "";
    }
  }
  getStatusBadgeClass(status) {
    switch (status) {
      case "Aktif":
        return "badge-success";
      case "Non-Aktif":
        return "badge-danger";
      case "Cuti":
        return "badge-warning";
      default:
        return "";
    }
  }
  static \u0275fac = function StudentReport_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StudentReport)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StudentReport, selectors: [["app-student-report"]], inputs: { dateRange: "dateRange", currentUserRole: "currentUserRole" }, outputs: { toast: "toast" }, features: [\u0275\u0275NgOnChangesFeature], decls: 10, vars: 8, consts: [[1, "student-report-container"], [1, "search-bar"], [1, "search-input-wrapper"], ["type", "text", "placeholder", "\u{1F50D} Cari siswa berdasarkan nama, ID...", 1, "search-input", 3, "ngModelChange", "input", "ngModel", "disabled"], ["class", "clear-btn", 3, "click", 4, "ngIf"], ["class", "search-info", 4, "ngIf"], ["class", "loading-overlay", 4, "ngIf"], ["class", "table-container", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "clear-btn", 3, "click"], [1, "search-info"], [4, "ngIf"], [1, "loading-overlay"], [1, "spinner"], [1, "table-container"], [1, "table-wrapper"], [1, "student-table"], [4, "ngFor", "ngForOf"], [1, "badge", 3, "ngClass"], [1, "text-center"], [1, "text-center", "text-success"], [1, "text-center", "text-danger"], [1, "text-center", "text-warning"], [1, "progress-bar"], [1, "progress-fill"], [1, "progress-text"], [1, "action-buttons"], [1, "btn-small", "btn-info", 3, "click"], [1, "btn-small", "btn-primary", 3, "click", "disabled"], ["class", "btn-small btn-whatsapp", 3, "disabled", "title", "click", 4, "ngIf"], [1, "btn-small", "btn-whatsapp", 3, "click", "disabled", "title"], [1, "empty-state"], [1, "empty-icon"], ["class", "btn-secondary", 3, "click", 4, "ngIf"], [1, "btn-secondary", 3, "click"], [1, "modal-overlay", 3, "click"], [1, "modal-container", "detail-modal", 3, "click"], [1, "modal-header"], [1, "btn-close", 3, "click"], ["class", "modal-body", 4, "ngIf"], [1, "modal-footer"], [1, "btn-primary", 3, "click", "disabled"], ["class", "btn-whatsapp", 3, "disabled", "title", "click", 4, "ngIf"], [1, "modal-body"], [1, "student-info-card"], [1, "info-grid"], [1, "info-item"], [1, "info-label"], [1, "info-value"], [1, "stats-mini-grid"], [1, "stat-mini-card"], [1, "stat-mini-icon"], [1, "stat-mini-info"], [1, "stat-mini-card", "success"], [1, "stat-mini-card", "danger"], [1, "stat-mini-card", "info"], ["class", "loading-detail", 4, "ngIf"], ["class", "history-section", 4, "ngIf"], [1, "loading-detail"], [1, "spinner-small"], [1, "history-section"], [1, "history-list"], ["class", "history-item", 4, "ngFor", "ngForOf"], ["class", "empty-history", 4, "ngIf"], [1, "history-item"], [1, "history-number"], [1, "history-content"], [1, "history-header"], [1, "history-date"], [1, "date-label"], [1, "time-label"], [1, "attendance-badge", 3, "ngClass"], [1, "history-details"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"], ["class", "detail-row notes", 4, "ngIf"], [1, "detail-row", "notes"], [1, "detail-value", "notes-text"], [1, "empty-history"], [1, "btn-whatsapp", 3, "click", "disabled", "title"]], template: function StudentReport_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "input", 3);
      \u0275\u0275twoWayListener("ngModelChange", function StudentReport_Template_input_ngModelChange_3_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
        return $event;
      });
      \u0275\u0275listener("input", function StudentReport_Template_input_input_3_listener() {
        return ctx.onSearchInput();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(4, StudentReport_button_4_Template, 2, 0, "button", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275template(5, StudentReport_div_5_Template, 10, 3, "div", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275template(6, StudentReport_div_6_Template, 4, 0, "div", 6)(7, StudentReport_div_7_Template, 29, 1, "div", 7)(8, StudentReport_div_8_Template, 8, 3, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275template(9, StudentReport_div_9_Template, 14, 3, "div", 9);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
      \u0275\u0275property("disabled", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.searchQuery);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.filteredStudents.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.filteredStudents.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showDetailModal);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.student-report-container[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn-whatsapp[_ngcontent-%COMP%] {\n  background-color: #25D366;\n  color: white;\n  border: none;\n  padding: 8px 16px;\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 500;\n  transition: all 0.3s ease;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.btn-whatsapp[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: #20BA5A;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);\n}\n.btn-whatsapp[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(0);\n}\n.btn-whatsapp[_ngcontent-%COMP%]:disabled {\n  background-color: #ccc;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.btn-small.btn-whatsapp[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.search-bar[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.search-bar[_ngcontent-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  margin-bottom: 1rem;\n}\n.search-bar[_ngcontent-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1rem 3rem 1rem 1rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 12px;\n  font-size: 1rem;\n  transition: all 0.2s ease;\n}\n.search-bar[_ngcontent-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);\n}\n.search-bar[_ngcontent-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%]   .search-input[_ngcontent-%COMP%]:disabled {\n  background: #f8fafc;\n  cursor: not-allowed;\n}\n.search-bar[_ngcontent-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%]   .clear-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #64748b;\n  font-size: 1.2rem;\n  cursor: pointer;\n  padding: 0.25rem;\n  transition: all 0.2s ease;\n}\n.search-bar[_ngcontent-%COMP%]   .search-input-wrapper[_ngcontent-%COMP%]   .clear-btn[_ngcontent-%COMP%]:hover {\n  color: #ef4444;\n}\n.search-bar[_ngcontent-%COMP%]   .search-info[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.search-bar[_ngcontent-%COMP%]   .search-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #0ea5e9;\n  font-weight: 600;\n}\n.search-bar[_ngcontent-%COMP%]   .search-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #10b981;\n  font-weight: 600;\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  gap: 1rem;\n}\n.loading-overlay[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  text-align: center;\n  background: #ffffff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  margin-bottom: 1rem;\n  opacity: 0.5;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  color: #64748b;\n}\n.empty-state[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  background: #f8fafc;\n  color: #1e293b;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.empty-state[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgb(237.29, 242.35, 247.41);\n  border-color: #0ea5e9;\n}\n.table-container[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  overflow: hidden;\n}\n.table-wrapper[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n  height: 8px;\n}\n.table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f8fafc;\n}\n.table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #e2e8f0;\n  border-radius: 4px;\n}\n.table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #64748b;\n}\n.student-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.875rem;\n}\n.student-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      rgb(11.1093117409, 130.9311740891, 184.8906882591));\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}\n.student-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 1rem;\n  text-align: left;\n  font-weight: 600;\n  color: white;\n  white-space: nowrap;\n  border-bottom: 2px solid rgb(9.6639676113, 113.8967611336, 160.8360323887);\n}\n.student-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:first-child {\n  border-top-left-radius: 12px;\n}\n.student-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:last-child {\n  border-top-right-radius: 12px;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e2e8f0;\n  transition: all 0.2s ease;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: rgba(14, 165, 233, 0.03);\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem;\n  color: #1e293b;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.text-center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.text-success[_ngcontent-%COMP%] {\n  color: #10b981;\n  font-weight: 600;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.text-danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n  font-weight: 600;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-level[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-danger[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-warning[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 120px;\n  height: 24px;\n  background: #f8fafc;\n  border-radius: 12px;\n  overflow: hidden;\n  margin: 0 auto;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%]   .progress-fill[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #10b981,\n      rgb(20.0597014925, 231.9402985075, 161.7313432836));\n  transition: width 0.5s ease;\n  border-radius: 12px;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%]   .progress-text[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #1e293b;\n  z-index: 1;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: center;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-small[_ngcontent-%COMP%] {\n  padding: 0.5rem 1rem;\n  font-size: 0.75rem;\n  border-radius: 6px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n  white-space: nowrap;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-small.btn-info[_ngcontent-%COMP%] {\n  background: #3b82f6;\n  color: white;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-small.btn-info[_ngcontent-%COMP%]:hover {\n  background: rgb(11.1512195122, 99.1219512195, 242.8487804878);\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-small.btn-primary[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n  color: white;\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-small.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n.student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-small.btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 1rem;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  max-width: 900px;\n  width: 100%;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  animation: _ngcontent-%COMP%_slideUp 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.modal-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  border-bottom: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #64748b;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  transition: all 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  overflow-y: auto;\n  flex: 1;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .student-info-card[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(14, 165, 233, 0.1),\n      rgba(14, 165, 233, 0.05));\n  border-radius: 8px;\n  padding: 1.5rem;\n  margin-bottom: 1.5rem;\n  border: 2px solid rgba(14, 165, 233, 0.2);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .student-info-card[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .student-info-card[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .student-info-card[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   .info-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .student-info-card[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   .info-value[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border-radius: 8px;\n  padding: 1rem;\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  border: 2px solid transparent;\n  transition: all 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card[_ngcontent-%COMP%]:hover {\n  border-color: #0ea5e9;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card[_ngcontent-%COMP%]   .stat-mini-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card[_ngcontent-%COMP%]   .stat-mini-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card[_ngcontent-%COMP%]   .stat-mini-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card[_ngcontent-%COMP%]   .stat-mini-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card.success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.05);\n  border-color: rgba(16, 185, 129, 0.2);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card.success[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card.danger[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.05);\n  border-color: rgba(239, 68, 68, 0.2);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card.danger[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card.info[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.05);\n  border-color: rgba(59, 130, 246, 0.2);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .stats-mini-grid[_ngcontent-%COMP%]   .stat-mini-card.info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #3b82f6;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .loading-detail[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n  gap: 1rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .loading-detail[_ngcontent-%COMP%]   .spinner-small[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .loading-detail[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.875rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1e293b;\n  padding-bottom: 0.75rem;\n  border-bottom: 2px solid #e2e8f0;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  padding: 1rem;\n  background: #f8fafc;\n  border-radius: 8px;\n  border: 2px solid transparent;\n  transition: all 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]:hover {\n  border-color: #0ea5e9;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-number[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background: #0ea5e9;\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.875rem;\n  flex-shrink: 0;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   .history-date[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   .history-date[_ngcontent-%COMP%]   .date-label[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   .history-date[_ngcontent-%COMP%]   .time-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   .attendance-badge[_ngcontent-%COMP%] {\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   .attendance-badge.badge-success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   .attendance-badge.badge-danger[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   .attendance-badge.badge-warning[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-header[_ngcontent-%COMP%]   .attendance-badge.badge-info[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-details[_ngcontent-%COMP%]   .detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  font-size: 0.875rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-details[_ngcontent-%COMP%]   .detail-row[_ngcontent-%COMP%]   .detail-label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #64748b;\n  min-width: 80px;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-details[_ngcontent-%COMP%]   .detail-row[_ngcontent-%COMP%]   .detail-value[_ngcontent-%COMP%] {\n  color: #1e293b;\n  flex: 1;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .history-item[_ngcontent-%COMP%]   .history-content[_ngcontent-%COMP%]   .history-details[_ngcontent-%COMP%]   .detail-row.notes[_ngcontent-%COMP%]   .detail-value[_ngcontent-%COMP%] {\n  background: white;\n  padding: 0.75rem;\n  border-radius: 6px;\n  border-left: 3px solid #0ea5e9;\n  font-style: italic;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .history-section[_ngcontent-%COMP%]   .history-list[_ngcontent-%COMP%]   .empty-history[_ngcontent-%COMP%] {\n  padding: 2rem;\n  text-align: center;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  border-top: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%], \n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover {\n  background: rgb(230.15, 237.25, 244.35);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n  color: white;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n@media (max-width: 768px) {\n  .student-table[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n  }\n  .student-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n   .student-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    padding: 0.75rem 0.5rem;\n  }\n  .student-table[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .student-table[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-small[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=student-report.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StudentReport, [{
    type: Component,
    args: [{ selector: "app-student-report", imports: [CommonModule, FormsModule], template: `<!-- src/app/components/reports/student-report/student-report.html -->\r
\r
<div class="student-report-container">\r
  \r
  <!-- ==================== SEARCH BAR ==================== -->\r
  <div class="search-bar">\r
    <div class="search-input-wrapper">\r
      <input \r
        type="text" \r
        class="search-input"\r
        [(ngModel)]="searchQuery"\r
        (input)="onSearchInput()"\r
        placeholder="\u{1F50D} Cari siswa berdasarkan nama, ID..."\r
        [disabled]="isLoading">\r
      <button \r
        *ngIf="searchQuery" \r
        class="clear-btn" \r
        (click)="clearSearch()">\r
        \u2715\r
      </button>\r
    </div>\r
    <div class="search-info" *ngIf="!isLoading">\r
      <span>Menampilkan <strong>{{ filteredStudents.length }}</strong> dari <strong>{{ students.length }}</strong> siswa</span>\r
      <small *ngIf="loadDuration">\u26A1 Loaded in {{ loadDuration }}</small>\r
    </div>\r
  </div>\r
\r
  <!-- ==================== LOADING STATE ==================== -->\r
  <div *ngIf="isLoading" class="loading-overlay">\r
    <div class="spinner"></div>\r
    <p>Memuat daftar siswa...</p>\r
  </div>\r
\r
  <!-- ==================== STUDENT TABLE ==================== -->\r
  <div *ngIf="!isLoading && filteredStudents.length > 0" class="table-container">\r
    <div class="table-wrapper">\r
      <table class="student-table">\r
        <thead>\r
          <tr>\r
            <th>No</th>\r
            <th>ID Siswa</th>\r
            <th>Nama Lengkap</th>\r
            <th>Status</th>\r
            <th>Total Sesi</th>\r
            <th>Hadir</th>\r
            <th>Tidak Hadir</th>\r
            <th>Izin</th>\r
            <th>Sakit</th>\r
            <th>Tingkat Kehadiran</th>\r
            <th>Aksi</th>\r
          </tr>\r
        </thead>\r
        <tbody>\r
          <tr *ngFor="let student of filteredStudents; let i = index">\r
            <td>{{ i + 1 }}</td>\r
            <td><strong>{{ student.studentId }}</strong></td>\r
            <td>{{ student.fullName }} ({{student.shortName}})</td>\r
            <td>\r
              <span class="badge" [ngClass]="getStatusBadgeClass(student.status)">\r
                {{ student.status }}\r
              </span>\r
            </td>\r
            <td class="text-center">{{ formatNumber(student.totalSessions) }}</td>\r
            <td class="text-center text-success">{{ formatNumber(student.hadir) }}</td>\r
            <td class="text-center text-danger">{{ formatNumber(student.tidakHadir) }}</td>\r
            <td class="text-center text-warning">{{ formatNumber(student.izin) }}</td>\r
            <td class="text-center text-warning">{{ formatNumber(student.sakit) }}</td>\r
            <td class="text-center">\r
              <div class="progress-bar">\r
                <div class="progress-fill" [style.width.%]="student.attendanceRate"></div>\r
                <span class="progress-text">{{ student.attendanceRate }}%</span>\r
              </div>\r
            </td>\r
            <td>\r
              <div class="action-buttons">\r
                <button class="btn-small btn-info" (click)="viewDetail(student)">\r
                  \u{1F441}\uFE0F Detail\r
                </button>\r
                <button \r
                  class="btn-small btn-primary" \r
                  (click)="exportPDF(student._id)" \r
                  [disabled]="isExporting">\r
                  \u{1F4C4} PDF\r
                </button>\r
                <!-- \u2705 WhatsApp Button (Admin Only) -->\r
                <button \r
                  *ngIf="isAdmin()"\r
                  class="btn-small btn-whatsapp" \r
                  (click)="sendPDFToWhatsApp(student)" \r
                  [disabled]="isSendingWhatsApp || !student.phone"\r
                  [title]="!student.phone ? 'Nomor HP tidak tersedia' : 'Kirim laporan ke WhatsApp siswa'">\r
                  <span *ngIf="!isSendingWhatsApp">\u{1F4F1} WA</span>\r
                  <span *ngIf="isSendingWhatsApp">\u23F3</span>\r
                </button>\r
              </div>\r
            </td>\r
          </tr>\r
        </tbody>\r
      </table>\r
    </div>\r
  </div>\r
\r
  <!-- ==================== EMPTY STATE ==================== -->\r
  <div *ngIf="!isLoading && filteredStudents.length === 0" class="empty-state">\r
    <div class="empty-icon">\u{1F464}</div>\r
    <h3>Tidak Ada Data</h3>\r
    <p *ngIf="searchQuery">Tidak ditemukan siswa dengan kata kunci "{{ searchQuery }}"</p>\r
    <p *ngIf="!searchQuery">Belum ada data siswa dalam periode ini</p>\r
    <button *ngIf="searchQuery" class="btn-secondary" (click)="clearSearch()">\r
      Tampilkan Semua\r
    </button>\r
  </div>\r
</div>\r
\r
<!-- ==================== DETAIL MODAL ==================== -->\r
<div class="modal-overlay" *ngIf="showDetailModal" (click)="closeDetail()">\r
  <div class="modal-container detail-modal" (click)="$event.stopPropagation()">\r
    <div class="modal-header">\r
      <h2>\u{1F4CB} Detail Riwayat Latihan</h2>\r
      <button class="btn-close" (click)="closeDetail()">\u2715</button>\r
    </div>\r
\r
    <div class="modal-body" *ngIf="selectedStudent">\r
      <!-- Student Info -->\r
      <div class="student-info-card">\r
        <div class="info-grid">\r
          <div class="info-item">\r
            <span class="info-label">Nama:</span>\r
            <span class="info-value"><strong>{{ selectedStudent.fullName }} ({{selectedStudent.shortName}}) </strong></span>\r
          </div>\r
          <div class="info-item">\r
            <span class="info-label">ID:</span>\r
            <span class="info-value">{{ selectedStudent.studentId }}</span>\r
          </div>\r
          <div class="info-item">\r
            <span class="info-label">Status:</span>\r
            <span class="badge" [ngClass]="getStatusBadgeClass(selectedStudent.status)">\r
              {{ selectedStudent.status }}\r
            </span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Stats Cards -->\r
      <div class="stats-mini-grid">\r
        <div class="stat-mini-card">\r
          <span class="stat-mini-icon">\u{1F4CA}</span>\r
          <div class="stat-mini-info">\r
            <strong>{{ selectedStudent.totalSessions }}</strong>\r
            <small>Total Sesi</small>\r
          </div>\r
        </div>\r
        <div class="stat-mini-card success">\r
          <span class="stat-mini-icon">\u2705</span>\r
          <div class="stat-mini-info">\r
            <strong>{{ selectedStudent.hadir }}</strong>\r
            <small>Hadir</small>\r
          </div>\r
        </div>\r
        <div class="stat-mini-card danger">\r
          <span class="stat-mini-icon">\u274C</span>\r
          <div class="stat-mini-info">\r
            <strong>{{ selectedStudent.tidakHadir }}</strong>\r
            <small>Tidak Hadir</small>\r
          </div>\r
        </div>\r
        <div class="stat-mini-card info">\r
          <span class="stat-mini-icon">\u{1F4C8}</span>\r
          <div class="stat-mini-info">\r
            <strong>{{ selectedStudent.attendanceRate }}%</strong>\r
            <small>Kehadiran</small>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Loading Detail -->\r
      <div *ngIf="isLoadingDetail" class="loading-detail">\r
        <div class="spinner-small"></div>\r
        <p>Memuat riwayat latihan...</p>\r
      </div>\r
\r
      <!-- Training History -->\r
      <div *ngIf="!isLoadingDetail && studentDetail" class="history-section">\r
        <h3>\u{1F4CB} Riwayat Latihan</h3>\r
        \r
        <div class="history-list">\r
          <div class="history-item" *ngFor="let item of studentDetail.history; let i = index">\r
            <div class="history-number">{{ i + 1 }}</div>\r
            <div class="history-content">\r
              <div class="history-header">\r
                <div class="history-date">\r
                  <span class="date-label">{{ formatDate(item.date) }}</span>\r
                  <span class="time-label">{{ item.time }}</span>\r
                </div>\r
                <span class="attendance-badge" [ngClass]="getAttendanceBadgeClass(item.attendance)">\r
                  {{ item.attendance }}\r
                </span>\r
              </div>\r
              <div class="history-details">\r
                <div class="detail-row">\r
                  <span class="detail-label">Program:</span>\r
                  <span class="detail-value">{{ item.program }}</span>\r
                </div>\r
                <div class="detail-row">\r
                  <span class="detail-label">Lokasi:</span>\r
                  <span class="detail-value">{{ item.location }}</span>\r
                </div>\r
                <div class="detail-row">\r
                  <span class="detail-label">Pelatih:</span>\r
                  <span class="detail-value">{{ item.coachName }} ({{ item.coachSpecialization }})</span>\r
                </div>\r
                <div class="detail-row notes" *ngIf="item.notes && item.notes !== '-'">\r
                  <span class="detail-label">Catatan:</span>\r
                  <span class="detail-value notes-text">{{ item.notes }}</span>\r
                </div>\r
              </div>\r
            </div>\r
          </div>\r
\r
          <!-- Empty History -->\r
          <div class="empty-history" *ngIf="studentDetail.history.length === 0">\r
            <p>\u{1F4DD} Belum ada riwayat latihan dalam periode ini</p>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- ==================== MODAL FOOTER ==================== -->\r
    <div class="modal-footer">\r
      <button class="btn-secondary" (click)="closeDetail()">\r
        Tutup\r
      </button>\r
      <button \r
        class="btn-primary" \r
        (click)="exportPDF(selectedStudent!._id)" \r
        [disabled]="isExporting">\r
        \u{1F4C4} Export PDF\r
      </button>\r
      <!-- \u2705 FIXED: WhatsApp Button -->\r
      <button \r
        *ngIf="isAdmin()"\r
        class="btn-whatsapp" \r
        (click)="sendPDFToWhatsApp(selectedStudent!)" \r
        [disabled]="isSendingWhatsApp || !selectedStudent?.phone"\r
        [title]="!selectedStudent?.phone ? 'Nomor HP tidak tersedia' : 'Kirim laporan ke WhatsApp siswa'">\r
        <span *ngIf="!isSendingWhatsApp">\u{1F4F1} Kirim ke WhatsApp</span>\r
        <span *ngIf="isSendingWhatsApp">\u23F3 Mengirim...</span>\r
      </button>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/pages/sidebar/reports/student-report/student-report.scss */\n.student-report-container {\n  animation: fadeIn 0.3s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn-whatsapp {\n  background-color: #25D366;\n  color: white;\n  border: none;\n  padding: 8px 16px;\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 500;\n  transition: all 0.3s ease;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.btn-whatsapp:hover:not(:disabled) {\n  background-color: #20BA5A;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);\n}\n.btn-whatsapp:active:not(:disabled) {\n  transform: translateY(0);\n}\n.btn-whatsapp:disabled {\n  background-color: #ccc;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.btn-small.btn-whatsapp {\n  padding: 6px 12px;\n  font-size: 12px;\n}\n.search-bar {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.search-bar .search-input-wrapper {\n  position: relative;\n  margin-bottom: 1rem;\n}\n.search-bar .search-input-wrapper .search-input {\n  width: 100%;\n  padding: 1rem 3rem 1rem 1rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 12px;\n  font-size: 1rem;\n  transition: all 0.2s ease;\n}\n.search-bar .search-input-wrapper .search-input:focus {\n  outline: none;\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);\n}\n.search-bar .search-input-wrapper .search-input:disabled {\n  background: #f8fafc;\n  cursor: not-allowed;\n}\n.search-bar .search-input-wrapper .clear-btn {\n  position: absolute;\n  right: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #64748b;\n  font-size: 1.2rem;\n  cursor: pointer;\n  padding: 0.25rem;\n  transition: all 0.2s ease;\n}\n.search-bar .search-input-wrapper .clear-btn:hover {\n  color: #ef4444;\n}\n.search-bar .search-info {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.search-bar .search-info strong {\n  color: #0ea5e9;\n  font-weight: 600;\n}\n.search-bar .search-info small {\n  color: #10b981;\n  font-weight: 600;\n}\n.loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  gap: 1rem;\n}\n.loading-overlay .spinner {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-overlay p {\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  text-align: center;\n  background: #ffffff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.empty-state .empty-icon {\n  font-size: 4rem;\n  margin-bottom: 1rem;\n  opacity: 0.5;\n}\n.empty-state h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.empty-state p {\n  margin: 0 0 1rem 0;\n  color: #64748b;\n}\n.empty-state .btn-secondary {\n  padding: 0.75rem 1.5rem;\n  background: #f8fafc;\n  color: #1e293b;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.empty-state .btn-secondary:hover {\n  background: rgb(237.29, 242.35, 247.41);\n  border-color: #0ea5e9;\n}\n.table-container {\n  background: #ffffff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  overflow: hidden;\n}\n.table-wrapper {\n  overflow-x: auto;\n}\n.table-wrapper::-webkit-scrollbar {\n  height: 8px;\n}\n.table-wrapper::-webkit-scrollbar-track {\n  background: #f8fafc;\n}\n.table-wrapper::-webkit-scrollbar-thumb {\n  background: #e2e8f0;\n  border-radius: 4px;\n}\n.table-wrapper::-webkit-scrollbar-thumb:hover {\n  background: #64748b;\n}\n.student-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.875rem;\n}\n.student-table thead {\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      rgb(11.1093117409, 130.9311740891, 184.8906882591));\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}\n.student-table thead th {\n  padding: 1rem;\n  text-align: left;\n  font-weight: 600;\n  color: white;\n  white-space: nowrap;\n  border-bottom: 2px solid rgb(9.6639676113, 113.8967611336, 160.8360323887);\n}\n.student-table thead th:first-child {\n  border-top-left-radius: 12px;\n}\n.student-table thead th:last-child {\n  border-top-right-radius: 12px;\n}\n.student-table tbody tr {\n  border-bottom: 1px solid #e2e8f0;\n  transition: all 0.2s ease;\n}\n.student-table tbody tr:hover {\n  background: rgba(14, 165, 233, 0.03);\n}\n.student-table tbody tr:last-child {\n  border-bottom: none;\n}\n.student-table tbody tr td {\n  padding: 1rem;\n  color: #1e293b;\n}\n.student-table tbody tr td strong {\n  font-weight: 600;\n}\n.student-table tbody tr td.text-center {\n  text-align: center;\n}\n.student-table tbody tr td.text-success {\n  color: #10b981;\n  font-weight: 600;\n}\n.student-table tbody tr td.text-danger {\n  color: #ef4444;\n  font-weight: 600;\n}\n.student-table tbody tr td .badge {\n  display: inline-block;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.student-table tbody tr td .badge.badge-level {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.student-table tbody tr td .badge.badge-success {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.student-table tbody tr td .badge.badge-danger {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.student-table tbody tr td .badge.badge-warning {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.student-table tbody tr td .progress-bar {\n  position: relative;\n  width: 100%;\n  max-width: 120px;\n  height: 24px;\n  background: #f8fafc;\n  border-radius: 12px;\n  overflow: hidden;\n  margin: 0 auto;\n}\n.student-table tbody tr td .progress-bar .progress-fill {\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #10b981,\n      rgb(20.0597014925, 231.9402985075, 161.7313432836));\n  transition: width 0.5s ease;\n  border-radius: 12px;\n}\n.student-table tbody tr td .progress-bar .progress-text {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #1e293b;\n  z-index: 1;\n}\n.student-table tbody tr td .action-buttons {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: center;\n}\n.student-table tbody tr td .action-buttons .btn-small {\n  padding: 0.5rem 1rem;\n  font-size: 0.75rem;\n  border-radius: 6px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n  white-space: nowrap;\n}\n.student-table tbody tr td .action-buttons .btn-small.btn-info {\n  background: #3b82f6;\n  color: white;\n}\n.student-table tbody tr td .action-buttons .btn-small.btn-info:hover {\n  background: rgb(11.1512195122, 99.1219512195, 242.8487804878);\n}\n.student-table tbody tr td .action-buttons .btn-small.btn-primary {\n  background: #0ea5e9;\n  color: white;\n}\n.student-table tbody tr td .action-buttons .btn-small.btn-primary:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n.student-table tbody tr td .action-buttons .btn-small.btn-primary:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 1rem;\n  animation: fadeIn 0.2s ease;\n}\n.modal-container {\n  background: white;\n  border-radius: 12px;\n  max-width: 900px;\n  width: 100%;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  animation: slideUp 0.3s ease;\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.modal-container .modal-header {\n  padding: 1.5rem;\n  border-bottom: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.modal-container .modal-header h2 {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.modal-container .modal-header .btn-close {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #64748b;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  transition: all 0.2s ease;\n}\n.modal-container .modal-header .btn-close:hover {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.modal-container .modal-body {\n  padding: 1.5rem;\n  overflow-y: auto;\n  flex: 1;\n}\n.modal-container .modal-body .student-info-card {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(14, 165, 233, 0.1),\n      rgba(14, 165, 233, 0.05));\n  border-radius: 8px;\n  padding: 1.5rem;\n  margin-bottom: 1.5rem;\n  border: 2px solid rgba(14, 165, 233, 0.2);\n}\n.modal-container .modal-body .student-info-card .info-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n}\n.modal-container .modal-body .student-info-card .info-grid .info-item {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container .modal-body .student-info-card .info-grid .info-item .info-label {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.modal-container .modal-body .student-info-card .info-grid .info-item .info-value {\n  font-size: 0.95rem;\n  color: #1e293b;\n}\n.modal-container .modal-body .stats-mini-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card {\n  background: #f8fafc;\n  border-radius: 8px;\n  padding: 1rem;\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  border: 2px solid transparent;\n  transition: all 0.2s ease;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card:hover {\n  border-color: #0ea5e9;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card .stat-mini-icon {\n  font-size: 1.5rem;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card .stat-mini-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card .stat-mini-info strong {\n  font-size: 1.25rem;\n  color: #1e293b;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card .stat-mini-info small {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card.success {\n  background: rgba(16, 185, 129, 0.05);\n  border-color: rgba(16, 185, 129, 0.2);\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card.success strong {\n  color: #10b981;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card.danger {\n  background: rgba(239, 68, 68, 0.05);\n  border-color: rgba(239, 68, 68, 0.2);\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card.danger strong {\n  color: #ef4444;\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card.info {\n  background: rgba(59, 130, 246, 0.05);\n  border-color: rgba(59, 130, 246, 0.2);\n}\n.modal-container .modal-body .stats-mini-grid .stat-mini-card.info strong {\n  color: #3b82f6;\n}\n.modal-container .modal-body .loading-detail {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n  gap: 1rem;\n}\n.modal-container .modal-body .loading-detail .spinner-small {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.modal-container .modal-body .loading-detail p {\n  color: #64748b;\n  font-size: 0.875rem;\n}\n.modal-container .modal-body .history-section h3 {\n  margin: 0 0 1rem 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1e293b;\n  padding-bottom: 0.75rem;\n  border-bottom: 2px solid #e2e8f0;\n}\n.modal-container .modal-body .history-section .history-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.modal-container .modal-body .history-section .history-list .history-item {\n  display: flex;\n  gap: 1rem;\n  padding: 1rem;\n  background: #f8fafc;\n  border-radius: 8px;\n  border: 2px solid transparent;\n  transition: all 0.2s ease;\n}\n.modal-container .modal-body .history-section .history-list .history-item:hover {\n  border-color: #0ea5e9;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-number {\n  width: 32px;\n  height: 32px;\n  background: #0ea5e9;\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.875rem;\n  flex-shrink: 0;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content {\n  flex: 1;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header .history-date {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header .history-date .date-label {\n  font-size: 0.95rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header .history-date .time-label {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header .attendance-badge {\n  padding: 0.5rem 1rem;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header .attendance-badge.badge-success {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header .attendance-badge.badge-danger {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header .attendance-badge.badge-warning {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-header .attendance-badge.badge-info {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-details {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-details .detail-row {\n  display: flex;\n  gap: 0.5rem;\n  font-size: 0.875rem;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-details .detail-row .detail-label {\n  font-weight: 600;\n  color: #64748b;\n  min-width: 80px;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-details .detail-row .detail-value {\n  color: #1e293b;\n  flex: 1;\n}\n.modal-container .modal-body .history-section .history-list .history-item .history-content .history-details .detail-row.notes .detail-value {\n  background: white;\n  padding: 0.75rem;\n  border-radius: 6px;\n  border-left: 3px solid #0ea5e9;\n  font-style: italic;\n}\n.modal-container .modal-body .history-section .history-list .empty-history {\n  padding: 2rem;\n  text-align: center;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n.modal-container .modal-footer {\n  padding: 1.5rem;\n  border-top: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n}\n.modal-container .modal-footer .btn-secondary,\n.modal-container .modal-footer .btn-primary {\n  padding: 0.75rem 1.5rem;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n}\n.modal-container .modal-footer .btn-secondary {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.modal-container .modal-footer .btn-secondary:hover {\n  background: rgb(230.15, 237.25, 244.35);\n}\n.modal-container .modal-footer .btn-primary {\n  background: #0ea5e9;\n  color: white;\n}\n.modal-container .modal-footer .btn-primary:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n.modal-container .modal-footer .btn-primary:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n@media (max-width: 768px) {\n  .student-table {\n    font-size: 0.75rem;\n  }\n  .student-table thead th,\n  .student-table tbody td {\n    padding: 0.75rem 0.5rem;\n  }\n  .student-table .action-buttons {\n    flex-direction: column;\n  }\n  .student-table .action-buttons .btn-small {\n    width: 100%;\n  }\n  .modal-container .modal-footer {\n    flex-direction: column;\n  }\n  .modal-container .modal-footer button {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=student-report.css.map */\n"] }]
  }], () => [{ type: HttpClient }, { type: ChangeDetectorRef }], { dateRange: [{
    type: Input
  }], currentUserRole: [{
    type: Input
  }], toast: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StudentReport, { className: "StudentReport", filePath: "src/app/pages/sidebar/reports/student-report/student-report.ts", lineNumber: 74 });
})();

// src/app/pages/sidebar/reports/coach-report/coach-report.ts
var _forTrack0 = ($index, $item) => $item.coachId;
var _forTrack1 = ($index, $item) => $item.scheduleId;
var _forTrack2 = ($index, $item) => $item.value;
var _forTrack3 = ($index, $item) => $item._id;
var _forTrack4 = ($index, $item) => $item.studentId;
function CoachReport_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "div", 5);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat laporan pelatih...");
    \u0275\u0275elementEnd()();
  }
}
function CoachReport_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 6);
    \u0275\u0275text(2, "\u{1F3CA}\u200D\u2642\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Tidak Ada Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Tidak ada data laporan pelatih untuk periode yang dipilih");
    \u0275\u0275elementEnd()();
  }
}
function CoachReport_Conditional_3_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 18);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Mengekspor...");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_3_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4C4}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Export PDF");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_3_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 18);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Mengekspor...");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_3_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4CA}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Export Excel");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_17_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 53);
    \u0275\u0275text(1, ", ");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_17_For_2_Conditional_2_Template, 2, 0, "span", 53);
  }
  if (rf & 2) {
    const student_r4 = ctx.$implicit;
    const \u0275$index_218_r5 = ctx.$index;
    const \u0275$count_218_r6 = ctx.$count;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", student_r4.shortName, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!(\u0275$index_218_r5 === \u0275$count_218_r6 - 1) ? 2 : -1);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275repeaterCreate(1, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_17_For_2_Template, 3, 2, null, null, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const session_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("title", ctx_r1.getFullStudentNamesList(session_r7.students));
    \u0275\u0275advance();
    \u0275\u0275repeater(session_r7.students);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275text(1, "-");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r8 = ctx.$implicit;
    \u0275\u0275property("value", opt_r8.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r8.label);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "span", 54);
    \u0275\u0275text(2, "\u2705");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 55);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const session_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", ctx_r1.getEvaluationCount(session_r7), "/", session_r7.students.length);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "span", 54);
    \u0275\u0275text(2, "\u23F3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 55);
    \u0275\u0275text(4, "-");
    \u0275\u0275elementEnd()();
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u270F\uFE0F Edit");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4DD} Input");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const session_r7 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSessionIcon(session_r7.scheduleType), " (Private 1:1) ");
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const session_r7 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSessionIcon(session_r7.scheduleType), " (Semi Private) ");
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const session_r7 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSessionIcon(session_r7.scheduleType), " (Group Class) ");
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_For_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70)(1, "p", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const eval_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(eval_r9.notes);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_For_11_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71)(1, "span");
    \u0275\u0275text(2, "-");
    \u0275\u0275elementEnd()();
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66)(2, "div", 67)(3, "span", 52);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 68);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 69);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_For_11_Conditional_9_Template, 3, 1, "div", 70)(10, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_For_11_Conditional_10_Template, 3, 0, "div", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const eval_r9 = ctx.$implicit;
    const \u0275$index_296_r10 = ctx.$index;
    \u0275\u0275classProp("alt", \u0275$index_296_r10 % 2 === 1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(eval_r9.studentName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(eval_r9.studentLevel);
    \u0275\u0275advance();
    \u0275\u0275classProp("hadir", eval_r9.attendance === "Hadir")("tidak-hadir", eval_r9.attendance === "Tidak Hadir")("izin", eval_r9.attendance === "Izin")("sakit", eval_r9.attendance === "Sakit");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", eval_r9.attendance, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(eval_r9.notes ? 9 : 10);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 56)(1, "td", 57)(2, "div", 58)(3, "div", 59)(4, "strong");
    \u0275\u0275text(5, "\u{1F4CB} Detail Evaluasi");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_Conditional_6_Template, 2, 1, "span", 60);
    \u0275\u0275conditionalCreate(7, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_Conditional_7_Template, 2, 1, "span", 61);
    \u0275\u0275conditionalCreate(8, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_Conditional_8_Template, 2, 1, "span", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 63);
    \u0275\u0275repeaterCreate(10, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_For_11_Template, 11, 14, "div", 64, _forTrack4);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const session_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("group-session", session_r7.scheduleType === "group")("semiprivate-session", session_r7.scheduleType === "semiPrivate")("private-session", session_r7.scheduleType === "private");
    \u0275\u0275advance(6);
    \u0275\u0275conditional(session_r7.scheduleType === "private" ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(session_r7.scheduleType === "semiPrivate" ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(session_r7.scheduleType === "group" ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(session_r7.evaluations);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 32)(4, "span", 40);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td", 33);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 34);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 35)(11, "div", 41)(12, "span", 42);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 43);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "td", 36);
    \u0275\u0275conditionalCreate(17, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_17_Template, 3, 1, "div", 44)(18, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_18_Template, 2, 0, "span", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 37)(20, "select", 46);
    \u0275\u0275listener("change", function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Template_select_change_20_listener($event) {
      const session_r7 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onStatusDropdownChange(session_r7, $event));
    });
    \u0275\u0275repeaterCreate(21, CoachReport_Conditional_3_For_35_Conditional_29_For_23_For_22_Template, 2, 2, "option", 47, _forTrack2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "td", 38);
    \u0275\u0275conditionalCreate(24, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_24_Template, 5, 2, "div", 48)(25, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_25_Template, 5, 0, "div", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "td", 39)(27, "button", 50);
    \u0275\u0275listener("click", function CoachReport_Conditional_3_For_35_Conditional_29_For_23_Template_button_click_27_listener() {
      const session_r7 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.openEvaluationForm(session_r7));
    });
    \u0275\u0275conditionalCreate(28, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_28_Template, 2, 0, "span")(29, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_29_Template, 2, 0, "span");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(30, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Conditional_30_Template, 12, 9, "tr", 51);
  }
  if (rf & 2) {
    const session_r7 = ctx.$implicit;
    const \u0275$index_186_r11 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("group-session", session_r7.scheduleType === "group")("semiprivate-session", session_r7.scheduleType === "semiPrivate")("private-session", session_r7.scheduleType === "private")("completed-session", session_r7.status.toLowerCase() === "completed");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_186_r11 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.formatDate(session_r7.scheduleDate), " - ", ctx_r1.getDayNamed(session_r7.scheduleDate), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r7.scheduleTime);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(session_r7.location);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.getSessionBadgeClass(session_r7.scheduleType));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r1.getSessionIcon(session_r7.scheduleType), " ", ctx_r1.getSessionBadgeLabel(session_r7.scheduleType), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getStudentCountLabel(session_r7));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(session_r7.students && session_r7.students.length > 0 ? 17 : 18);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("status-completed", session_r7.status.toLowerCase() === "completed")("status-scheduled", session_r7.status.toLowerCase() === "scheduled" || session_r7.status.toLowerCase() === "pending" || session_r7.status.toLowerCase() === "active")("status-rescheduled", session_r7.status.toLowerCase() === "rescheduled")("status-cancelled", session_r7.status.toLowerCase() === "cancelled");
    \u0275\u0275property("value", session_r7.status.toLowerCase())("disabled", ctx_r1.isUpdatingStatus);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.statusOptions);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.hasEvaluation(session_r7) ? 24 : 25);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.canEvaluateSession(session_r7))("title", ctx_r1.canEvaluateSession(session_r7) ? "Buka formulir evaluasi" : "Sesi batal tidak bisa dievaluasi");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasEvaluation(session_r7) ? 28 : 29);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.hasEvaluation(session_r7) ? 30 : -1);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 29)(1, "thead")(2, "tr")(3, "th", 31);
    \u0275\u0275text(4, "No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th", 32);
    \u0275\u0275text(6, "Tanggal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 33);
    \u0275\u0275text(8, "Waktu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 34);
    \u0275\u0275text(10, "Lokasi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 35);
    \u0275\u0275text(12, "Tipe");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 36);
    \u0275\u0275text(14, "Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 37);
    \u0275\u0275text(16, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 38);
    \u0275\u0275text(18, "Evaluasi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th", 39);
    \u0275\u0275text(20, "Aksi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "tbody");
    \u0275\u0275repeaterCreate(22, CoachReport_Conditional_3_For_35_Conditional_29_For_23_Template, 31, 33, null, null, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const coach_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(22);
    \u0275\u0275repeater(coach_r12.sessions);
  }
}
function CoachReport_Conditional_3_For_35_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 73);
    \u0275\u0275text(2, "\u{1F4ED}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Tidak ada sesi latihan untuk periode ini");
    \u0275\u0275elementEnd()();
  }
}
function CoachReport_Conditional_3_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 19)(2, "div", 20)(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 21)(8, "div", 22)(9, "span", 23);
    \u0275\u0275text(10, "Selesai");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 24);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 25)(14, "span", 23);
    \u0275\u0275text(15, "Upcoming");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 24);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 26)(19, "span", 23);
    \u0275\u0275text(20, "Batal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 24);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 27)(24, "span", 23);
    \u0275\u0275text(25, "Bensin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 24);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "div", 28);
    \u0275\u0275conditionalCreate(29, CoachReport_Conditional_3_For_35_Conditional_29_Template, 24, 0, "table", 29)(30, CoachReport_Conditional_3_For_35_Conditional_30_Template, 5, 0, "div", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const coach_r12 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(coach_r12.coachName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", coach_r12.coachId, " \u2022 ", coach_r12.specialization);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(coach_r12.completedSessions);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(coach_r12.upcomingSessions);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(coach_r12.cancelledSessions);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(coach_r12.rescheduledSessions || 0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(coach_r12.sessions && coach_r12.sessions.length > 0 ? 29 : 30);
  }
}
function CoachReport_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 7)(2, "div", 8)(3, "div", 9);
    \u0275\u0275text(4, "\u{1F3CA}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 10)(6, "h3");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9, "Total Pelatih");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 11)(11, "div", 9);
    \u0275\u0275text(12, "\u{1F4C5}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 10)(14, "h3");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p");
    \u0275\u0275text(17, "Total Sesi Latihan");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 12)(19, "div", 9);
    \u0275\u0275text(20, "\u{1F4DD}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 10)(22, "h3");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p");
    \u0275\u0275text(25, "Total Evaluasi");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(26, "div", 13)(27, "button", 14);
    \u0275\u0275listener("click", function CoachReport_Conditional_3_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportPDF());
    });
    \u0275\u0275conditionalCreate(28, CoachReport_Conditional_3_Conditional_28_Template, 3, 0)(29, CoachReport_Conditional_3_Conditional_29_Template, 4, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 15);
    \u0275\u0275listener("click", function CoachReport_Conditional_3_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportExcel());
    });
    \u0275\u0275conditionalCreate(31, CoachReport_Conditional_3_Conditional_31_Template, 3, 0)(32, CoachReport_Conditional_3_Conditional_32_Template, 4, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 16);
    \u0275\u0275repeaterCreate(34, CoachReport_Conditional_3_For_35_Template, 31, 8, "div", 17, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(ctx_r1.coachReport.stats.totalCoaches));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(ctx_r1.coachReport.stats.totalSessions));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(ctx_r1.coachReport.stats.totalEvaluations));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.isExporting || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isExporting ? 28 : 29);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isExporting || ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isExporting ? 31 : 32);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.coachReport.coachReports);
  }
}
function CoachReport_Conditional_4_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81)(1, "span", 82);
    \u0275\u0275text(2, "Nama Kelas:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 83);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.selectedSession.groupName);
  }
}
function CoachReport_Conditional_4_For_56_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 113)(1, "div", 114);
    \u0275\u0275text(2, "\u{1F4DA} Catatan Sebelumnya:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 115);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const student_r15 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPreviousNotes(ctx_r1.getPreviousNotes(student_r15._id)), " ");
  }
}
function CoachReport_Conditional_4_For_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 95)(1, "div", 99)(2, "span", 100);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 101)(5, "strong", 52);
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "span", 102);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "small", 103);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 104)(12, "div", 105)(13, "label", 106);
    \u0275\u0275text(14, "Kehadiran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 107)(16, "button", 108);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_For_56_Template_button_click_16_listener() {
      const student_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.evaluationForm[student_r15._id].attendance = "Hadir");
    });
    \u0275\u0275text(17, " \u2713 Hadir ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 109);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_For_56_Template_button_click_18_listener() {
      const student_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.evaluationForm[student_r15._id].attendance = "Tidak Hadir");
    });
    \u0275\u0275text(19, " \u2715 Tidak Hadir ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 110);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_For_56_Template_button_click_20_listener() {
      const student_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.evaluationForm[student_r15._id].attendance = "Izin");
    });
    \u0275\u0275text(21, " \u{1F4DD} Izin ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 111);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_For_56_Template_button_click_22_listener() {
      const student_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.evaluationForm[student_r15._id].attendance = "Sakit");
    });
    \u0275\u0275text(23, " \u{1F912} Sakit ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 105)(25, "label", 106);
    \u0275\u0275text(26, "Catatan Latihan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "textarea", 112);
    \u0275\u0275twoWayListener("ngModelChange", function CoachReport_Conditional_4_For_56_Template_textarea_ngModelChange_27_listener($event) {
      const student_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.evaluationForm[student_r15._id].notes, $event) || (ctx_r1.evaluationForm[student_r15._id].notes = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275text(28, "              ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(29, CoachReport_Conditional_4_For_56_Conditional_29_Template, 5, 1, "div", 113);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const student_r15 = ctx.$implicit;
    const \u0275$index_432_r16 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275$index_432_r16 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", student_r15.fullName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", student_r15.shortName, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", student_r15.studentId, " \u2022 ", student_r15.classLevel, " ");
    \u0275\u0275advance(6);
    \u0275\u0275classProp("active", (ctx_r1.evaluationForm[student_r15._id] == null ? null : ctx_r1.evaluationForm[student_r15._id].attendance) === "Hadir");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", (ctx_r1.evaluationForm[student_r15._id] == null ? null : ctx_r1.evaluationForm[student_r15._id].attendance) === "Tidak Hadir");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", (ctx_r1.evaluationForm[student_r15._id] == null ? null : ctx_r1.evaluationForm[student_r15._id].attendance) === "Izin");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", (ctx_r1.evaluationForm[student_r15._id] == null ? null : ctx_r1.evaluationForm[student_r15._id].attendance) === "Sakit");
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.evaluationForm[student_r15._id].notes);
    \u0275\u0275attribute("aria-label", "Catatan untuk " + student_r15.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.getPreviousNotes(student_r15._id).length > 0 ? 29 : -1);
  }
}
function CoachReport_Conditional_4_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4BE} Simpan Evaluasi");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_4_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "span", 18);
    \u0275\u0275text(2, " \u23F3 Menyimpan...");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEvaluationForm());
    });
    \u0275\u0275elementStart(1, "div", 75);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 76)(3, "h2");
    \u0275\u0275text(4, "\u{1F4DD} Input/Edit Evaluasi Latihan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 77);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEvaluationForm());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 78)(8, "div", 79)(9, "div", 80)(10, "div", 81)(11, "span", 82);
    \u0275\u0275text(12, "Tanggal:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 83);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 81)(16, "span", 82);
    \u0275\u0275text(17, "Waktu:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 83);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 81)(21, "span", 82);
    \u0275\u0275text(22, "Lokasi:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 83);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 81)(26, "span", 82);
    \u0275\u0275text(27, "Tipe:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 83)(29, "span", 84);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(31, CoachReport_Conditional_4_Conditional_31_Template, 5, 1, "div", 81);
    \u0275\u0275elementStart(32, "div", 81)(33, "span", 82);
    \u0275\u0275text(34, "Siswa:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 83);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(37, "div", 85)(38, "span", 86);
    \u0275\u0275text(39, "\u{1F3AF} Set semua kehadiran:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 87)(41, "button", 88);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setAllAttendance("Hadir"));
    });
    \u0275\u0275text(42, " \u2713 Semua Hadir ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "button", 89);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_button_click_43_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setAllAttendance("Tidak Hadir"));
    });
    \u0275\u0275text(44, " \u2715 Semua Tidak Hadir ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "button", 90);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_button_click_45_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setAllAttendance("Izin"));
    });
    \u0275\u0275text(46, " \u{1F4DD} Semua Izin ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "button", 91);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setAllAttendance("Sakit"));
    });
    \u0275\u0275text(48, " \u{1F912} Semua Sakit ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 92)(50, "div", 93)(51, "h3");
    \u0275\u0275text(52, "\u{1F4CB} Input Evaluasi per Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "span", 94);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(55, CoachReport_Conditional_4_For_56_Template, 30, 16, "div", 95, _forTrack3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "div", 96)(58, "button", 97);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_button_click_58_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEvaluationForm());
    });
    \u0275\u0275text(59, " Batal ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "button", 98);
    \u0275\u0275listener("click", function CoachReport_Conditional_4_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveEvaluations());
    });
    \u0275\u0275conditionalCreate(61, CoachReport_Conditional_4_Conditional_61_Template, 2, 0, "span")(62, CoachReport_Conditional_4_Conditional_62_Template, 3, 0, "span");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(ctx_r1.selectedSession.scheduleDate));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedSession.scheduleTime);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.selectedSession.location);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r1.getSessionBadgeClass(ctx_r1.selectedSession.scheduleType));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r1.getSessionIcon(ctx_r1.selectedSession.scheduleType), " ", ctx_r1.getSessionBadgeLabel(ctx_r1.selectedSession.scheduleType), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.selectedSession.groupName && ctx_r1.isGroupOrSemiPrivateSession(ctx_r1.selectedSession) ? 31 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedSession.students.length, " orang");
    \u0275\u0275advance(18);
    \u0275\u0275textInterpolate1("", ctx_r1.selectedSession.students.length, " siswa");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.selectedSession.students);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.isSavingEvaluation);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isSavingEvaluation);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isSavingEvaluation ? 61 : 62);
  }
}
function CoachReport_Conditional_5_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 124);
    \u0275\u0275text(1, " \u26FD Sesi dengan status ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Rescheduled");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " akan dihitung sebagai ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6, "Bensin");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " pada laporan pelatih. ");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_5_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2713 Ya, Ubah Status");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_5_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "span", 18);
    \u0275\u0275text(2, " Menyimpan...");
    \u0275\u0275elementEnd();
  }
}
function CoachReport_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275listener("click", function CoachReport_Conditional_5_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelStatusChange());
    });
    \u0275\u0275elementStart(1, "div", 116);
    \u0275\u0275listener("click", function CoachReport_Conditional_5_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r17);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 76)(3, "h2");
    \u0275\u0275text(4, "\u{1F504} Konfirmasi Ubah Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 117);
    \u0275\u0275listener("click", function CoachReport_Conditional_5_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelStatusChange());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 78)(8, "div", 118)(9, "div", 119)(10, "span", 120);
    \u0275\u0275text(11, "Tanggal:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "strong");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 119)(15, "span", 120);
    \u0275\u0275text(16, "Siswa:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "strong");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 121)(20, "span", 122);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 123);
    \u0275\u0275text(23, "\u2192");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 122);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(26, CoachReport_Conditional_5_Conditional_26_Template, 8, 0, "div", 124);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 96)(28, "button", 97);
    \u0275\u0275listener("click", function CoachReport_Conditional_5_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelStatusChange());
    });
    \u0275\u0275text(29, " Batal ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 98);
    \u0275\u0275listener("click", function CoachReport_Conditional_5_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmStatusChange());
    });
    \u0275\u0275conditionalCreate(31, CoachReport_Conditional_5_Conditional_31_Template, 2, 0, "span")(32, CoachReport_Conditional_5_Conditional_32_Template, 3, 0, "span");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.isUpdatingStatus);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate2("", ctx_r1.formatDate(ctx_r1.pendingStatusSession.scheduleDate), " \u2022 ", ctx_r1.pendingStatusSession.scheduleTime);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getStudentShortNames(ctx_r1.pendingStatusSession.students));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("badge-success", ctx_r1.pendingOldStatus === "completed")("badge-warning", ctx_r1.pendingOldStatus === "scheduled" || ctx_r1.pendingOldStatus === "pending" || ctx_r1.pendingOldStatus === "active")("badge-rescheduled", ctx_r1.pendingOldStatus === "rescheduled")("badge-danger", ctx_r1.pendingOldStatus === "cancelled");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStatusLabel(ctx_r1.pendingOldStatus), " ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("badge-success", ctx_r1.pendingNewStatus === "completed")("badge-warning", ctx_r1.pendingNewStatus === "scheduled")("badge-rescheduled", ctx_r1.pendingNewStatus === "rescheduled")("badge-danger", ctx_r1.pendingNewStatus === "cancelled");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStatusLabel(ctx_r1.pendingNewStatus), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.pendingNewStatus === "rescheduled" ? 26 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isUpdatingStatus);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isUpdatingStatus);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isUpdatingStatus ? 31 : 32);
  }
}
var CoachReport = class _CoachReport {
  http;
  cdr;
  authService;
  dateRange;
  toast = new EventEmitter();
  isLoading = false;
  isSavingEvaluation = false;
  isExporting = false;
  coachReport = null;
  currentUser = null;
  userRole = "guest";
  isCoach = false;
  userCoachId = null;
  selectedSession = null;
  evaluationForm = {};
  showEvaluationModal = false;
  // ==================== INLINE STATUS DROPDOWN & POPUP ====================
  statusOptions = [
    { value: "scheduled", label: "Scheduled" },
    { value: "completed", label: "Completed" },
    { value: "rescheduled", label: "Rescheduled (Bensin)" },
    { value: "cancelled", label: "Cancelled" }
  ];
  showStatusModal = false;
  isUpdatingStatus = false;
  pendingStatusSession = null;
  pendingOldStatus = "";
  pendingNewStatus = "";
  previousCoachNotes = {};
  loadDuration = "";
  // ✅ Map _id → shortName dari /students — diisi sekali saat init
  studentShortNameMap = /* @__PURE__ */ new Map();
  destroy$ = new Subject();
  constructor(http, cdr, authService) {
    this.http = http;
    this.cdr = cdr;
    this.authService = authService;
  }
  // ==================== LIFECYCLE ====================
  ngOnInit() {
    this.currentUser = this.authService.getUser();
    this.userRole = this.currentUser?.role || "guest";
    this.isCoach = this.userRole === "coach";
    if (this.isCoach && this.currentUser?.coachId) {
      this.userCoachId = typeof this.currentUser.coachId === "object" ? this.currentUser.coachId._id : this.currentUser.coachId;
    }
    this.loadStudentShortNames();
  }
  ngOnChanges(changes) {
    if (changes["dateRange"] && !changes["dateRange"].firstChange) {
      this.loadCoachReport();
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  // ==================== STUDENT SHORT NAME MAP ====================
  /**
   * ✅ Fetch semua students dari endpoint yang sudah ada,
   * bangun map _id → shortName.
   * Setelah selesai, baru load coach report.
   */
  loadStudentShortNames() {
    this.http.get(`${environment.apiUrl}/students`, {
      params: { limit: "9999", status: "all" }
    }).pipe(takeUntil(this.destroy$), catchError((err) => {
      console.warn("\u26A0\uFE0F Gagal fetch student list, shortName pakai fallback firstName:", err.message);
      return of(null);
    })).subscribe((response) => {
      const students = response?.data ?? response?.students ?? [];
      students.forEach((s) => {
        const id = s._id?.toString();
        if (id) {
          const short = this.resolveShortName(s.shortName, s.fullName);
          this.studentShortNameMap.set(id, short);
        }
      });
      console.log(`\u2705 studentShortNameMap loaded: ${this.studentShortNameMap.size} students`);
      this.loadCoachReport();
    });
  }
  // ==================== SHORTNAME HELPER ====================
  resolveShortName(shortName, fullName) {
    if (shortName && shortName.trim())
      return shortName.trim();
    if (fullName && fullName.trim())
      return fullName.trim().split(" ")[0];
    return "-";
  }
  /**
   * ✅ Resolve shortName untuk satu student:
   * Cek map dulu → fallback resolveShortName dari data lokal
   */
  getShortNameForStudent(id, shortName, fullName) {
    return this.studentShortNameMap.get(id) ?? this.resolveShortName(shortName, fullName);
  }
  // ==================== NORMALIZE SESSIONS ====================
  normalizeSessionData(sessions) {
    return sessions.map((session) => {
      if (session.scheduleType === "private") {
        if (!session.students || session.students.length === 0) {
          const student = this.extractPrivateStudentFallback(session);
          session.students = student ? [student] : [];
        } else {
          session.students = session.students.map((st) => __spreadProps(__spreadValues({}, st), {
            // ✅ Cek map dulu, baru fallback
            shortName: this.getShortNameForStudent(st._id, st.shortName, st.fullName)
          }));
        }
      }
      if (session.scheduleType === "semiPrivate" || session.scheduleType === "group") {
        session.students = (session.students ?? []).map((st) => __spreadProps(__spreadValues({}, st), {
          // ✅ Ambil dari map student list — pasti ada shortName asli
          shortName: this.getShortNameForStudent(st._id, st.shortName, st.fullName)
        }));
      }
      if (!session.students)
        session.students = [];
      return session;
    });
  }
  extractPrivateStudentFallback(session) {
    if (session.studentId && typeof session.studentId === "object" && session.studentId._id) {
      const s = session.studentId;
      const id = s._id?.toString() || s._id;
      return {
        _id: id,
        studentId: s.studentId || id || "",
        fullName: s.fullName || "Unknown Student",
        shortName: this.getShortNameForStudent(id, s.shortName, s.fullName),
        classLevel: s.classLevel || ""
      };
    }
    if (session.studentId && typeof session.studentId === "string") {
      return {
        _id: session.studentId,
        studentId: session.studentId,
        fullName: session.studentName || "Unknown Student",
        shortName: this.getShortNameForStudent(session.studentId, void 0, session.studentName),
        classLevel: ""
      };
    }
    return null;
  }
  // ==================== LOAD REPORT ====================
  loadCoachReport() {
    const startTime = performance.now();
    this.isLoading = true;
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };
    if (this.isCoach && this.userCoachId) {
      params.coachId = this.userCoachId;
    }
    this.http.get(`${environment.apiUrl}/evaluations/coach-report`, { params }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.loadDuration = `${Math.round(performance.now() - startTime)}ms`;
      this.cdr.detectChanges();
    })).subscribe({
      next: (response) => {
        if (response?.data?.coachReports) {
          response.data.coachReports.forEach((coach) => {
            coach.sessions = this.normalizeSessionData(coach.sessions ?? []);
          });
          const mergedReport = this.mergeAllCoachesIntoOne(response.data.coachReports);
          response.data.coachReports = [mergedReport];
          response.data.stats.totalCoaches = 1;
        }
        this.coachReport = response.data;
      },
      error: (error) => {
        console.error("\u274C Error loadCoachReport:", error);
        this.toast.emit({ message: "Gagal memuat laporan", type: "error" });
      }
    });
  }
  // ==================== MERGE COACHES ====================
  mergeAllCoachesIntoOne(coachReports) {
    if (coachReports.length === 0) {
      return {
        coachId: "",
        coachName: "No Data",
        specialization: "",
        totalSessions: 0,
        completedSessions: 0,
        cancelledSessions: 0,
        rescheduledSessions: 0,
        upcomingSessions: 0,
        sessions: []
      };
    }
    const uniqueSessionsMap = /* @__PURE__ */ new Map();
    coachReports.forEach((coach) => {
      (coach.sessions ?? []).forEach((session) => {
        if (!uniqueSessionsMap.has(session.scheduleId)) {
          uniqueSessionsMap.set(session.scheduleId, session);
        }
      });
    });
    const uniqueSessions = Array.from(uniqueSessionsMap.values()).sort((a, b) => {
      const dateA = new Date(a.scheduleDate).getTime();
      const dateB = new Date(b.scheduleDate).getTime();
      if (dateA !== dateB)
        return dateA - dateB;
      return this.getStartTime(a.scheduleTime).localeCompare(this.getStartTime(b.scheduleTime));
    });
    const allCoachNames = coachReports.map((c) => c.coachName).filter((name, idx, arr) => arr.indexOf(name) === idx).join(" & ");
    const completedSessions = uniqueSessions.filter((s) => ["completed", "selesai"].includes(s.status?.toLowerCase() ?? "")).length;
    const cancelledSessions = uniqueSessions.filter((s) => ["cancelled", "batal"].includes(s.status?.toLowerCase() ?? "")).length;
    const rescheduledSessions = uniqueSessions.filter((s) => (s.status?.toLowerCase() ?? "") === "rescheduled").length;
    const upcomingSessions = uniqueSessions.filter((s) => ["scheduled", "pending", "active"].includes(s.status?.toLowerCase() ?? "")).length;
    const uniqueStudentIds = /* @__PURE__ */ new Set();
    uniqueSessions.forEach((s) => s.students?.forEach((st) => uniqueStudentIds.add(st._id)));
    return {
      coachId: coachReports[0].coachId,
      coachName: allCoachNames,
      specialization: coachReports[0].specialization,
      sessions: uniqueSessions,
      totalSessions: uniqueSessions.length,
      completedSessions,
      cancelledSessions,
      rescheduledSessions,
      upcomingSessions,
      totalStudents: uniqueStudentIds.size
    };
  }
  // ==================== DATE & FORMAT HELPERS ====================
  getStartTime(timeRange) {
    if (!timeRange)
      return "00:00";
    return timeRange.split("-")[0].trim();
  }
  getDayNamed(dateInput) {
    if (!dateInput)
      return "-";
    return new Intl.DateTimeFormat("id-ID", { weekday: "long" }).format(new Date(dateInput));
  }
  formatDateTimeComplete(date, timeRange) {
    const d = new Date(date);
    const dayName = d.toLocaleDateString("id-ID", { weekday: "long" });
    const dateStr = d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    return `${dayName}, ${dateStr} \u2022 ${this.getStartTime(timeRange)}`;
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }
  formatDateTime(date) {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  formatNumber(num) {
    return num?.toString() ?? "0";
  }
  // ==================== STUDENT DISPLAY HELPERS ====================
  getStudentShortNames(students) {
    if (!students || students.length === 0)
      return "-";
    const names = students.map((s) => this.getShortNameForStudent(s._id, s.shortName, s.fullName)).filter((n) => n && n !== "-").join(", ");
    return names.length > 50 ? names.substring(0, 47) + "..." : names || "-";
  }
  getFullStudentNamesList(students) {
    if (!students || students.length === 0)
      return "Tidak ada siswa";
    return students.map((s, idx) => `${idx + 1}. ${s.fullName || "Unknown"} (${s.studentId || "-"})`).join("\n");
  }
  getStudentCountLabel(session) {
    const count = session.students?.length ?? 0;
    if (session.scheduleType === "private")
      return "1 Siswa";
    if (session.scheduleType === "semiPrivate")
      return `${count} Siswa (Semi Private)`;
    return `${count} Siswa (Group)`;
  }
  // ==================== SESSION BADGE HELPERS ====================
  getSessionBadgeLabel(scheduleType) {
    if (scheduleType === "private")
      return "Private 1:1";
    if (scheduleType === "semiPrivate")
      return "Semi Private";
    return "Group Class";
  }
  getSessionBadgeClass(scheduleType) {
    if (scheduleType === "private")
      return "badge-private";
    if (scheduleType === "semiPrivate")
      return "badge-semiprivate";
    return "badge-group";
  }
  getSessionIcon(scheduleType) {
    if (scheduleType === "private")
      return "\u{1F464}";
    if (scheduleType === "semiPrivate")
      return "\u{1F465}";
    return "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}";
  }
  isGroupOrSemiPrivateSession(session) {
    return session.scheduleType === "group" || session.scheduleType === "semiPrivate";
  }
  isPrivateSession(session) {
    return session.scheduleType === "private";
  }
  // ==================== EVALUATION HELPERS ====================
  hasEvaluation(session) {
    return !!(session.evaluations && session.evaluations.length > 0);
  }
  getEvaluationCount(session) {
    return session.evaluations?.length ?? 0;
  }
  canEvaluateSession(session) {
    return !["cancelled", "batal"].includes(session.status?.toLowerCase() ?? "");
  }
  getCoachesDisplay(session) {
    if (!session.evaluations || session.evaluations.length === 0)
      return "-";
    const coachNames = /* @__PURE__ */ new Set();
    session.evaluations.forEach((ev) => {
      ev.coachEvaluations?.forEach((ce) => {
        if (ce.coachName)
          coachNames.add(ce.coachName);
      });
    });
    return Array.from(coachNames).join(", ") || "-";
  }
  // ==================== EVALUATION MODAL ====================
  openEvaluationForm(session) {
    if (!this.canEvaluateSession(session)) {
      this.toast.emit({ message: "Sesi ini sudah dibatalkan", type: "warning" });
      return;
    }
    if (!session.students || session.students.length === 0) {
      this.toast.emit({ message: "Tidak ada siswa dalam sesi ini", type: "error" });
      return;
    }
    this.selectedSession = session;
    this.evaluationForm = {};
    this.previousCoachNotes = {};
    session.students.forEach((student) => {
      const existingEval = session.evaluations?.find((e) => e.studentId === student._id.toString());
      this.evaluationForm[student._id] = {
        attendance: existingEval?.attendance ?? "Hadir",
        notes: existingEval?.notes ?? ""
      };
      if (existingEval?.coachNotesHistory) {
        this.previousCoachNotes[student._id] = existingEval.coachNotesHistory;
      }
    });
    this.showEvaluationModal = true;
    this.cdr.detectChanges();
  }
  closeEvaluationForm() {
    this.showEvaluationModal = false;
    this.selectedSession = null;
    this.evaluationForm = {};
    this.previousCoachNotes = {};
    this.cdr.detectChanges();
  }
  saveEvaluations() {
    if (!this.selectedSession || this.isSavingEvaluation)
      return;
    const evaluations = (this.selectedSession.students ?? []).map((student) => ({
      studentId: student._id,
      attendance: this.evaluationForm[student._id]?.attendance ?? "Hadir",
      notes: this.evaluationForm[student._id]?.notes ?? ""
    }));
    const bulkData = {
      scheduleId: this.selectedSession.scheduleId,
      coachId: this.userCoachId ?? "",
      trainingDate: this.selectedSession.scheduleDate,
      evaluations
    };
    this.isSavingEvaluation = true;
    this.http.post(`${environment.apiUrl}/evaluations/bulk`, bulkData).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isSavingEvaluation = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (response) => {
        this.toast.emit({
          message: response.message ?? "Evaluasi berhasil disimpan",
          type: "success"
        });
        this.closeEvaluationForm();
        this.loadCoachReport();
      },
      error: () => this.toast.emit({ message: "Gagal menyimpan evaluasi", type: "error" })
    });
  }
  setAllAttendance(status) {
    if (!this.selectedSession?.students)
      return;
    this.selectedSession.students.forEach((student) => {
      if (this.evaluationForm[student._id]) {
        this.evaluationForm[student._id].attendance = status;
      }
    });
    this.cdr.detectChanges();
  }
  getPreviousNotes(studentId) {
    return this.previousCoachNotes[studentId] ?? [];
  }
  formatPreviousNotes(notes) {
    if (!notes || notes.length === 0)
      return "";
    return notes.map((n) => {
      const date = new Date(n.addedAt).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
      return `[${n.coachName}] (${date}): ${n.notes}`;
    }).join("\n\n");
  }
  // ==================== INLINE STATUS CHANGE ====================
  getStatusLabel(status) {
    const lower = (status || "").toLowerCase();
    const found = this.statusOptions.find((opt) => opt.value === lower);
    return found ? found.label : status || "-";
  }
  onStatusDropdownChange(session, event) {
    const selectEl = event.target;
    const newStatus = selectEl.value;
    const oldStatus = (session.status || "scheduled").toLowerCase();
    if (newStatus === oldStatus)
      return;
    selectEl.value = oldStatus;
    this.pendingStatusSession = session;
    this.pendingOldStatus = oldStatus;
    this.pendingNewStatus = newStatus;
    this.showStatusModal = true;
    this.cdr.detectChanges();
  }
  cancelStatusChange() {
    if (this.isUpdatingStatus)
      return;
    this.showStatusModal = false;
    this.pendingStatusSession = null;
    this.pendingOldStatus = "";
    this.pendingNewStatus = "";
    this.cdr.detectChanges();
  }
  confirmStatusChange() {
    if (!this.pendingStatusSession || !this.pendingNewStatus || this.isUpdatingStatus)
      return;
    const targetSession = this.pendingStatusSession;
    const newStatus = this.pendingNewStatus;
    this.isUpdatingStatus = true;
    this.http.patch(`${environment.apiUrl}/schedules/${targetSession.scheduleId}/status`, { status: newStatus }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isUpdatingStatus = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: () => {
        targetSession.status = newStatus;
        this.recalculateCoachStats();
        this.toast.emit({
          message: `Status sesi berhasil diubah ke ${this.getStatusLabel(newStatus)}`,
          type: "success"
        });
        this.showStatusModal = false;
        this.pendingStatusSession = null;
        this.pendingOldStatus = "";
        this.pendingNewStatus = "";
      },
      error: (err) => {
        console.error("\u274C Error updating schedule status:", err);
        this.toast.emit({
          message: err.error?.message || "Gagal mengubah status sesi",
          type: "error"
        });
      }
    });
  }
  recalculateCoachStats() {
    if (!this.coachReport?.coachReports)
      return;
    this.coachReport.coachReports.forEach((coach) => {
      const sessions = coach.sessions ?? [];
      coach.completedSessions = sessions.filter((s) => ["completed", "selesai"].includes(s.status?.toLowerCase() ?? "")).length;
      coach.cancelledSessions = sessions.filter((s) => ["cancelled", "batal"].includes(s.status?.toLowerCase() ?? "")).length;
      coach.rescheduledSessions = sessions.filter((s) => (s.status?.toLowerCase() ?? "") === "rescheduled").length;
      coach.upcomingSessions = sessions.filter((s) => ["scheduled", "pending", "active"].includes(s.status?.toLowerCase() ?? "")).length;
    });
  }
  // ==================== EXPORT ====================
  exportPDF() {
    this.exportFile("pdf", `laporan-coach-${Date.now()}.pdf`);
  }
  exportExcel() {
    this.exportFile("excel", `laporan-coach-${Date.now()}.xlsx`);
  }
  exportFile(format, filename) {
    if (this.isExporting || !this.coachReport)
      return;
    this.isExporting = true;
    this.toast.emit({ message: `Mengekspor ${format.toUpperCase()}...`, type: "info" });
    const params = __spreadValues({
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate,
      format,
      reportType: "coach"
    }, this.isCoach && this.userCoachId ? { coachId: this.userCoachId } : {});
    this.http.get(`${environment.apiUrl}/reports/export`, {
      params,
      responseType: "blob"
    }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isExporting = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (blob) => {
        this.downloadFile(blob, filename);
        this.toast.emit({
          message: `${format.toUpperCase()} berhasil diunduh`,
          type: "success"
        });
      },
      error: () => this.toast.emit({
        message: `Gagal export ${format.toUpperCase()}`,
        type: "error"
      })
    });
  }
  downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
  static \u0275fac = function CoachReport_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CoachReport)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(AuthService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CoachReport, selectors: [["app-coach-report"]], inputs: { dateRange: "dateRange" }, outputs: { toast: "toast" }, features: [\u0275\u0275NgOnChangesFeature], decls: 6, vars: 5, consts: [[1, "coach-report-container"], [1, "loading-overlay"], [1, "empty-state"], [1, "report-content"], [1, "modal-overlay"], [1, "spinner"], [1, "empty-icon"], [1, "summary-grid"], [1, "summary-card", "total"], [1, "card-icon"], [1, "card-info"], [1, "summary-card", "active"], [1, "summary-card", "evaluations"], [1, "export-actions"], ["type", "button", 1, "btn-export", "pdf", 3, "click", "disabled"], ["type", "button", 1, "btn-export", "excel", 3, "click", "disabled"], [1, "coach-reports-container"], [1, "coach-report-card"], [1, "spinner-small"], [1, "coach-header"], [1, "coach-info"], [1, "coach-stats"], [1, "stat-badge", "completed"], [1, "stat-label"], [1, "stat-value"], [1, "stat-badge", "upcoming"], [1, "stat-badge", "cancelled"], [1, "stat-badge", "bensin"], [1, "sessions-table-wrapper"], [1, "sessions-table"], [1, "no-sessions"], [1, "col-no"], [1, "col-date"], [1, "col-time"], [1, "col-location"], [1, "col-type"], [1, "col-students"], [1, "col-status"], [1, "col-evaluation"], [1, "col-action"], [1, "date-value"], [1, "type-info"], [1, "badge-session", 3, "ngClass"], [1, "student-count-label"], [1, "student-names-list", 3, "title"], [1, "no-student"], ["aria-label", "Ubah status sesi", 1, "status-select", 3, "change", "value", "disabled"], [3, "value"], [1, "evaluation-status", "completed"], [1, "evaluation-status", "pending"], ["type", "button", 1, "btn-small", "btn-primary", 3, "click", "disabled", "title"], [1, "evaluation-details-row", 3, "group-session", "semiprivate-session", "private-session"], [1, "student-name"], [1, "student-separator"], [1, "eval-icon"], [1, "eval-text"], [1, "evaluation-details-row"], ["colspan", "9"], [1, "evaluation-details"], [1, "details-header"], [1, "type-label", "private-label"], [1, "type-label", "semiprivate-label"], [1, "type-label", "group-label"], [1, "evaluation-grid"], [1, "eval-card", 3, "alt"], [1, "eval-card"], [1, "eval-card-header"], [1, "student-info-header"], [1, "student-level"], [1, "attendance-badge-simple"], [1, "eval-notes-section"], [1, "no-notes"], [1, "eval-notes"], [1, "no-sessions-icon"], [1, "modal-overlay", 3, "click"], [1, "modal-container", "evaluation-modal", 3, "click"], [1, "modal-header"], ["type", "button", "aria-label", "Close modal", 1, "btn-close", 3, "click"], [1, "modal-body"], [1, "session-info"], [1, "info-grid"], [1, "info-row"], [1, "info-label"], [1, "info-value"], [1, "badge", "badge-type", 3, "ngClass"], [1, "quick-actions"], [1, "quick-actions-label"], [1, "quick-action-buttons"], ["type", "button", 1, "btn-quick-action", "success", 3, "click"], ["type", "button", 1, "btn-quick-action", "danger", 3, "click"], ["type", "button", 1, "btn-quick-action", "warning", 3, "click"], ["type", "button", 1, "btn-quick-action", "info", 3, "click"], [1, "evaluation-list"], [1, "evaluation-list-header"], [1, "student-count"], [1, "evaluation-item"], [1, "modal-footer"], ["type", "button", 1, "btn-secondary", 3, "click", "disabled"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], [1, "student-header"], [1, "student-number"], [1, "student-info"], [1, "short-name-badge"], [1, "student-meta"], [1, "evaluation-form"], [1, "form-group"], [1, "form-label"], [1, "attendance-buttons"], ["type", "button", 1, "attendance-btn", "hadir", 3, "click"], ["type", "button", 1, "attendance-btn", "absent", 3, "click"], ["type", "button", 1, "attendance-btn", "excused", 3, "click"], ["type", "button", 1, "attendance-btn", "sick", 3, "click"], ["placeholder", "Tulis catatan progress, evaluasi, atau hal penting lainnya...", "rows", "3", 1, "form-textarea", 3, "ngModelChange", "ngModel"], [1, "previous-notes"], [1, "notes-header"], [1, "notes-content"], [1, "modal-container", "status-confirm-modal", 3, "click"], ["type", "button", "aria-label", "Close modal", 1, "btn-close", 3, "click", "disabled"], [1, "status-session-summary"], [1, "summary-line"], [1, "label"], [1, "status-transition"], [1, "badge", "status-badge"], [1, "transition-arrow"], [1, "bensin-info-note"]], template: function CoachReport_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, CoachReport_Conditional_1_Template, 4, 0, "div", 1);
      \u0275\u0275conditionalCreate(2, CoachReport_Conditional_2_Template, 7, 0, "div", 2);
      \u0275\u0275conditionalCreate(3, CoachReport_Conditional_3_Template, 36, 7, "div", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(4, CoachReport_Conditional_4_Template, 63, 12, "div", 4);
      \u0275\u0275conditionalCreate(5, CoachReport_Conditional_5_Template, 33, 26, "div", 4);
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.coachReport && !ctx.isLoading ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.coachReport && !ctx.isLoading ? 3 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showEvaluationModal && ctx.selectedSession ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showStatusModal && ctx.pendingStatusSession ? 5 : -1);
    }
  }, dependencies: [CommonModule, NgClass, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['@charset "UTF-8";\n\n\n\n.coach-report-container[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  gap: 1rem;\n}\n.loading-overlay[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  text-align: center;\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  margin-bottom: 1rem;\n  opacity: 0.5;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n}\n.export-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n.export-actions[_ngcontent-%COMP%]   .btn-export[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  background: #0ea5e9;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  white-space: nowrap;\n}\n.export-actions[_ngcontent-%COMP%]   .btn-export[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.export-actions[_ngcontent-%COMP%]   .btn-export[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.summary-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 2rem;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  transition: all 0.2s ease;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  width: 60px;\n  height: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  background: rgba(16, 185, 129, 0.1);\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .card-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .card-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card.total[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card.active[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  background: rgba(14, 165, 233, 0.1);\n  color: #0ea5e9;\n}\n.coach-reports-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n.coach-report-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  overflow: hidden;\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      rgb(11.9402985075, 138.0597014925, 96.2686567164));\n  padding: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  color: white;\n  font-size: 1.25rem;\n  font-weight: 700;\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: rgba(255, 255, 255, 0.9);\n  font-size: 0.9rem;\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%]   .stat-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  padding: 0.75rem 1rem;\n  border-radius: 8px;\n  text-align: center;\n  min-width: 80px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%]   .stat-badge.completed[_ngcontent-%COMP%] {\n  border-color: rgba(255, 255, 255, 0.5);\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%]   .stat-badge.upcoming[_ngcontent-%COMP%] {\n  border-color: rgba(245, 158, 11, 0.8);\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%]   .stat-badge.cancelled[_ngcontent-%COMP%] {\n  border-color: rgba(239, 68, 68, 0.8);\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%]   .stat-badge.bensin[_ngcontent-%COMP%] {\n  border-color: rgba(255, 152, 0, 0.9);\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%]   .stat-badge[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  display: block;\n  color: rgba(255, 255, 255, 0.9);\n  font-size: 0.75rem;\n  margin-bottom: 0.25rem;\n}\n.coach-report-card[_ngcontent-%COMP%]   .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%]   .stat-badge[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  display: block;\n  color: white;\n  font-size: 1.5rem;\n  font-weight: 700;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  overflow-x: auto;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.875rem;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background: #f8fafc;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 0.75rem;\n  text-align: left;\n  font-weight: 600;\n  color: #1e293b;\n  border-bottom: 2px solid #e2e8f0;\n  white-space: nowrap;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e2e8f0;\n  transition: all 0.2s ease;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: rgba(14, 165, 233, 0.02);\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.75rem;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .student-count[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #0ea5e9;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .student-names[_ngcontent-%COMP%] {\n  margin-top: 0.25rem;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .student-names[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.75rem;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-warning[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-danger[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-rescheduled[_ngcontent-%COMP%] {\n  background: rgba(255, 152, 0, 0.12);\n  color: #d97706;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .btn-small[_ngcontent-%COMP%] {\n  padding: 0.5rem 1rem;\n  font-size: 0.75rem;\n  border-radius: 6px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n  white-space: nowrap;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .btn-small.btn-primary[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n  color: white;\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .btn-small.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n.coach-report-card[_ngcontent-%COMP%]   .sessions-table-wrapper[_ngcontent-%COMP%]   .sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .btn-small.btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 1rem;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  max-width: 900px;\n  width: 100%;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  animation: _ngcontent-%COMP%_slideUp 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.modal-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  border-bottom: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #64748b;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  transition: all 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  overflow-y: auto;\n  flex: 1;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .session-info[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border-radius: 8px;\n  padding: 1rem;\n  margin-bottom: 1.5rem;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .session-info[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .session-info[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%]   .info-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .session-info[_ngcontent-%COMP%]   .info-row[_ngcontent-%COMP%]   .info-value[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  color: #1e293b;\n  font-weight: 600;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  padding: 1rem;\n  background: rgba(59, 130, 246, 0.05);\n  border-radius: 8px;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.875rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   .btn-quick-action[_ngcontent-%COMP%] {\n  padding: 0.5rem 1rem;\n  border: none;\n  border-radius: 6px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   .btn-quick-action.success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   .btn-quick-action.success[_ngcontent-%COMP%]:hover {\n  background: #10b981;\n  color: white;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   .btn-quick-action.danger[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   .btn-quick-action.danger[_ngcontent-%COMP%]:hover {\n  background: #ef4444;\n  color: white;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   .btn-quick-action.warning[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   .btn-quick-action.warning[_ngcontent-%COMP%]:hover {\n  background: #f59e0b;\n  color: white;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%] {\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1rem;\n  transition: all 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]:hover {\n  border-color: #0ea5e9;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .student-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 1rem;\n  padding-bottom: 1rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .student-header[_ngcontent-%COMP%]   .student-number[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  background: #0ea5e9;\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.875rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .student-header[_ngcontent-%COMP%]   .student-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .student-header[_ngcontent-%COMP%]   .student-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .student-header[_ngcontent-%COMP%]   .student-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .attendance-buttons[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n  gap: 0.5rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .attendance-buttons[_ngcontent-%COMP%]   .attendance-btn[_ngcontent-%COMP%] {\n  padding: 0.75rem;\n  border: 2px solid #e2e8f0;\n  background: white;\n  border-radius: 8px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .attendance-buttons[_ngcontent-%COMP%]   .attendance-btn[_ngcontent-%COMP%]:hover {\n  border-color: #0ea5e9;\n  background: rgba(14, 165, 233, 0.05);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .attendance-buttons[_ngcontent-%COMP%]   .attendance-btn.active[_ngcontent-%COMP%] {\n  border-color: #10b981;\n  background: #10b981;\n  color: white;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .attendance-buttons[_ngcontent-%COMP%]   .attendance-btn.absent.active[_ngcontent-%COMP%] {\n  border-color: #ef4444;\n  background: #ef4444;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .attendance-buttons[_ngcontent-%COMP%]   .attendance-btn.excused.active[_ngcontent-%COMP%] {\n  border-color: #f59e0b;\n  background: #f59e0b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .attendance-buttons[_ngcontent-%COMP%]   .attendance-btn.sick.active[_ngcontent-%COMP%] {\n  border-color: #3b82f6;\n  background: #3b82f6;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 0.75rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.875rem;\n  font-family: inherit;\n  resize: vertical;\n  transition: all 0.2s ease;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .evaluation-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  border-top: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%], \n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(230.15, 237.25, 244.35);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n  color: white;\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n.modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n@media (max-width: 768px) {\n  .coach-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start !important;\n  }\n  .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: space-between;\n  }\n  .coach-header[_ngcontent-%COMP%]   .coach-stats[_ngcontent-%COMP%]   .stat-badge[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: 70px;\n  }\n  .student-info[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    align-items: flex-start;\n    width: 100%;\n  }\n  .student-count[_ngcontent-%COMP%] {\n    font-weight: 600;\n    color: #1e293b;\n    font-size: 0.9rem;\n    padding: 2px 8px;\n    background: #e0e7ff;\n    border-radius: 4px;\n  }\n  .group-name[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n    color: #64748b;\n    font-weight: 500;\n    padding: 2px 8px;\n    background: #f1f5f9;\n    border-radius: 4px;\n    border-left: 3px solid #3b82f6;\n  }\n  .student-names-preview[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    font-size: 0.8rem;\n    color: #475569;\n    max-width: 220px;\n    padding: 4px 8px;\n    background: #f8fafc;\n    border-radius: 4px;\n    border: 1px solid #e2e8f0;\n    cursor: help;\n    position: relative;\n    transition: all 0.2s ease;\n  }\n  .student-names-preview[_ngcontent-%COMP%]:hover {\n    background: #eff6ff;\n    border-color: #3b82f6;\n    box-shadow: 0 2px 4px rgba(59, 130, 246, 0.1);\n  }\n  .preview-icon[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n    flex-shrink: 0;\n  }\n  .preview-text[_ngcontent-%COMP%] {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    flex: 1;\n  }\n  .student-names-preview[_ngcontent-%COMP%]::before {\n    content: attr(title);\n    position: absolute;\n    bottom: calc(100% + 8px);\n    left: 50%;\n    transform: translateX(-50%);\n    background: rgba(15, 23, 42, 0.95);\n    color: white;\n    padding: 10px 14px;\n    border-radius: 8px;\n    font-size: 0.85rem;\n    white-space: pre-line;\n    max-width: 320px;\n    min-width: 200px;\n    opacity: 0;\n    pointer-events: none;\n    transition: opacity 0.3s ease, transform 0.3s ease;\n    z-index: 1000;\n    line-height: 1.6;\n    text-align: left;\n    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);\n  }\n  .student-names-preview[_ngcontent-%COMP%]::after {\n    content: "";\n    position: absolute;\n    bottom: calc(100% + 2px);\n    left: 50%;\n    transform: translateX(-50%);\n    border: 6px solid transparent;\n    border-top-color: rgba(15, 23, 42, 0.95);\n    opacity: 0;\n    pointer-events: none;\n    transition: opacity 0.3s ease;\n    z-index: 1001;\n  }\n  .student-names-preview[_ngcontent-%COMP%]:hover::before, \n   .student-names-preview[_ngcontent-%COMP%]:hover::after {\n    opacity: 1;\n  }\n}\n@media (max-width: 768px) and (max-width: 1024px) {\n  .student-names-preview[_ngcontent-%COMP%] {\n    max-width: 180px;\n  }\n  .student-names-preview[_ngcontent-%COMP%]::before {\n    max-width: 250px;\n    font-size: 0.8rem;\n  }\n}\n@media (max-width: 768px) and (max-width: 768px) {\n  .student-names-preview[_ngcontent-%COMP%] {\n    max-width: 140px;\n    font-size: 0.75rem;\n  }\n  .student-names-preview[_ngcontent-%COMP%]::before {\n    max-width: 200px;\n    left: 0;\n    transform: translateX(0);\n  }\n  .student-names-preview[_ngcontent-%COMP%]::after {\n    left: 20px;\n    transform: translateX(0);\n  }\n}\n@media (max-width: 768px) {\n  .modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .quick-actions[_ngcontent-%COMP%]   .btn-quick-action[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .modal-container[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .evaluation-list[_ngcontent-%COMP%]   .evaluation-item[_ngcontent-%COMP%]   .attendance-buttons[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .modal-container[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.student-names-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0;\n}\n.student-name[_ngcontent-%COMP%] {\n  color: #1e293b;\n  font-size: 0.875rem;\n  font-weight: 500;\n}\n.student-separator[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-weight: 400;\n  font-size: 0.875rem;\n}\n.no-student[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-style: italic;\n  font-size: 0.85rem;\n}\n.status-select[_ngcontent-%COMP%] {\n  appearance: auto;\n  padding: 0.35rem 0.6rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  border: 1.5px solid transparent;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  outline: none;\n  min-width: 130px;\n}\n.status-select[_ngcontent-%COMP%]:focus {\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.2);\n}\n.status-select[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.status-select.status-completed[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.12);\n  color: rgb(11.9402985075, 138.0597014925, 96.2686567164);\n  border-color: rgba(16, 185, 129, 0.35);\n}\n.status-select.status-scheduled[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(187.1307086614, 120.4078740157, 7.6692913386);\n  border-color: rgba(245, 158, 11, 0.35);\n}\n.status-select.status-rescheduled[_ngcontent-%COMP%] {\n  background: rgba(255, 152, 0, 0.14);\n  color: #c2410c;\n  border-color: rgba(255, 152, 0, 0.45);\n}\n.status-select.status-cancelled[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.12);\n  color: #ef4444;\n  border-color: rgba(239, 68, 68, 0.35);\n}\n.status-select[_ngcontent-%COMP%]   option[_ngcontent-%COMP%] {\n  background: #ffffff;\n  color: #1e293b;\n  font-weight: 500;\n}\n.status-confirm-modal[_ngcontent-%COMP%] {\n  max-width: 440px !important;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-session-summary[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.85rem 1rem;\n  margin-bottom: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-session-summary[_ngcontent-%COMP%]   .summary-line[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  font-size: 0.85rem;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-session-summary[_ngcontent-%COMP%]   .summary-line[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-session-summary[_ngcontent-%COMP%]   .summary-line[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #0f172a;\n  text-align: right;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-transition[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.85rem;\n  padding: 0.75rem 0;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-transition[_ngcontent-%COMP%]   .transition-arrow[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-transition[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  padding: 0.35rem 0.85rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  font-weight: 600;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-transition[_ngcontent-%COMP%]   .badge.badge-success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.12);\n  color: rgb(11.9402985075, 138.0597014925, 96.2686567164);\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-transition[_ngcontent-%COMP%]   .badge.badge-warning[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(187.1307086614, 120.4078740157, 7.6692913386);\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-transition[_ngcontent-%COMP%]   .badge.badge-rescheduled[_ngcontent-%COMP%] {\n  background: rgba(255, 152, 0, 0.14);\n  color: #c2410c;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .status-transition[_ngcontent-%COMP%]   .badge.badge-danger[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.12);\n  color: #ef4444;\n}\n.status-confirm-modal[_ngcontent-%COMP%]   .bensin-info-note[_ngcontent-%COMP%] {\n  margin-top: 0.85rem;\n  padding: 0.65rem 0.85rem;\n  border-radius: 6px;\n  background: #fff7ed;\n  border: 1px solid #fed7aa;\n  color: #9a3412;\n  font-size: 0.8rem;\n  line-height: 1.4;\n}\n/*# sourceMappingURL=coach-report.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CoachReport, [{
    type: Component,
    args: [{ selector: "app-coach-report", standalone: true, imports: [CommonModule, FormsModule], template: `<!-- src/app/components/reports/coach-report/coach-report.html -->\r
\r
<div class="coach-report-container">\r
\r
  <!-- ==================== LOADING STATE ==================== -->\r
  @if (isLoading) {\r
  <div class="loading-overlay">\r
    <div class="spinner"></div>\r
    <p>Memuat laporan pelatih...</p>\r
  </div>\r
  }\r
\r
  <!-- ==================== EMPTY STATE ==================== -->\r
  @if (!coachReport && !isLoading) {\r
  <div class="empty-state">\r
    <div class="empty-icon">\u{1F3CA}\u200D\u2642\uFE0F</div>\r
    <h3>Tidak Ada Data</h3>\r
    <p>Tidak ada data laporan pelatih untuk periode yang dipilih</p>\r
  </div>\r
  }\r
\r
  <!-- ==================== REPORT CONTENT ==================== -->\r
  @if (coachReport && !isLoading) {\r
  <div class="report-content">\r
\r
    <!-- ==================== SUMMARY CARDS ==================== -->\r
    <div class="summary-grid">\r
      <div class="summary-card total">\r
        <div class="card-icon">\u{1F3CA}</div>\r
        <div class="card-info">\r
          <h3>{{ formatNumber(coachReport.stats.totalCoaches) }}</h3>\r
          <p>Total Pelatih</p>\r
        </div>\r
      </div>\r
      <div class="summary-card active">\r
        <div class="card-icon">\u{1F4C5}</div>\r
        <div class="card-info">\r
          <h3>{{ formatNumber(coachReport.stats.totalSessions) }}</h3>\r
          <p>Total Sesi Latihan</p>\r
        </div>\r
      </div>\r
      <div class="summary-card evaluations">\r
        <div class="card-icon">\u{1F4DD}</div>\r
        <div class="card-info">\r
          <h3>{{ formatNumber(coachReport.stats.totalEvaluations) }}</h3>\r
          <p>Total Evaluasi</p>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- ==================== EXPORT ACTIONS ==================== -->\r
    <div class="export-actions">\r
      <button class="btn-export pdf" (click)="exportPDF()" [disabled]="isExporting || isLoading" type="button">\r
        @if (isExporting) {\r
          <span class="spinner-small"></span>\r
          <span>Mengekspor...</span>\r
        } @else {\r
          <span>\u{1F4C4}</span>\r
          <span>Export PDF</span>\r
        }\r
      </button>\r
      <button class="btn-export excel" (click)="exportExcel()" [disabled]="isExporting || isLoading" type="button">\r
        @if (isExporting) {\r
          <span class="spinner-small"></span>\r
          <span>Mengekspor...</span>\r
        } @else {\r
          <span>\u{1F4CA}</span>\r
          <span>Export Excel</span>\r
        }\r
      </button>\r
    </div>\r
\r
    <!-- ==================== COACH REPORTS ==================== -->\r
    <div class="coach-reports-container">\r
      @for (coach of coachReport.coachReports; track coach.coachId) {\r
      <div class="coach-report-card">\r
\r
        <!-- ==================== COACH HEADER ==================== -->\r
        <div class="coach-header">\r
          <div class="coach-info">\r
            <h3>{{ coach.coachName }}</h3>\r
            <p>{{ coach.coachId }} \u2022 {{ coach.specialization }}</p>\r
          </div>\r
          <div class="coach-stats">\r
            <div class="stat-badge completed">\r
              <span class="stat-label">Selesai</span>\r
              <span class="stat-value">{{ coach.completedSessions }}</span>\r
            </div>\r
            <div class="stat-badge upcoming">\r
              <span class="stat-label">Upcoming</span>\r
              <span class="stat-value">{{ coach.upcomingSessions }}</span>\r
            </div>\r
            <div class="stat-badge cancelled">\r
              <span class="stat-label">Batal</span>\r
              <span class="stat-value">{{ coach.cancelledSessions }}</span>\r
            </div>\r
            <div class="stat-badge bensin">\r
              <span class="stat-label">Bensin</span>\r
              <span class="stat-value">{{ coach.rescheduledSessions || 0 }}</span>\r
            </div>\r
          </div>\r
        </div>\r
\r
        <!-- ==================== SESSIONS TABLE ==================== -->\r
        <div class="sessions-table-wrapper">\r
          @if (coach.sessions && coach.sessions.length > 0) {\r
          <table class="sessions-table">\r
            <thead>\r
              <tr>\r
                <th class="col-no">No</th>\r
                <th class="col-date">Tanggal</th>\r
                <th class="col-time">Waktu</th>\r
                <th class="col-location">Lokasi</th>\r
                <th class="col-type">Tipe</th>\r
                <!-- \u2705 Header kolom siswa jelas -->\r
                <th class="col-students">Siswa</th>\r
                <th class="col-status">Status</th>\r
                <th class="col-evaluation">Evaluasi</th>\r
                <th class="col-action">Aksi</th>\r
              </tr>\r
            </thead>\r
            <tbody>\r
              @for (session of coach.sessions; track session.scheduleId; let i = $index) {\r
\r
              <!-- SESSION ROW -->\r
              <tr\r
                [class.group-session]="session.scheduleType === 'group'"\r
                [class.semiprivate-session]="session.scheduleType === 'semiPrivate'"\r
                [class.private-session]="session.scheduleType === 'private'"\r
                [class.completed-session]="session.status.toLowerCase() === 'completed'">\r
\r
                <!-- No -->\r
                <td class="col-no">{{ i + 1 }}</td>\r
\r
                <!-- Tanggal -->\r
                <td class="col-date">\r
                  <span class="date-value">\r
                    {{ formatDate(session.scheduleDate) }} - {{ getDayNamed(session.scheduleDate) }}\r
                  </span>\r
                </td>\r
\r
                <!-- Waktu -->\r
                <td class="col-time">{{ session.scheduleTime }}</td>\r
\r
                <!-- Lokasi -->\r
                <td class="col-location">{{ session.location }}</td>\r
\r
                <!-- Tipe Session -->\r
                <td class="col-type">\r
                  <div class="type-info">\r
                    <!-- Badge tipe schedule -->\r
                    <span class="badge-session" [ngClass]="getSessionBadgeClass(session.scheduleType)">\r
                      {{ getSessionIcon(session.scheduleType) }} {{ getSessionBadgeLabel(session.scheduleType) }}\r
                    </span>\r
                    <!-- Jumlah siswa -->\r
                    <span class="student-count-label">{{ getStudentCountLabel(session) }}</span>\r
                  </div>\r
                </td>\r
\r
                <!-- \u2705 FIXED: Kolom Siswa \u2014 tampilkan shortName semua students dengan pemisah koma -->\r
                <td class="col-students">\r
                  @if (session.students && session.students.length > 0) {\r
                  <div\r
                    class="student-names-list"\r
                    [title]="getFullStudentNamesList(session.students)">\r
\r
                    <!-- \u2705 Tampilkan shortName dengan pemisah koma -->\r
                    @for (student of session.students; track student._id; let isLast = $last) {\r
                    <span class="student-name">\r
                      {{ student.shortName }}\r
                    </span>\r
                    @if (!isLast) {\r
                      <span class="student-separator">, </span>\r
                    }\r
                    }\r
\r
                  </div>\r
                  } @else {\r
                  <span class="no-student">-</span>\r
                  }\r
                </td>\r
\r
                <!-- Status (Inline Dropdown) -->\r
                <td class="col-status">\r
                  <select\r
                    class="status-select"\r
                    [value]="session.status.toLowerCase()"\r
                    (change)="onStatusDropdownChange(session, $event)"\r
                    [class.status-completed]="session.status.toLowerCase() === 'completed'"\r
                    [class.status-scheduled]="session.status.toLowerCase() === 'scheduled'\r
                                           || session.status.toLowerCase() === 'pending'\r
                                           || session.status.toLowerCase() === 'active'"\r
                    [class.status-rescheduled]="session.status.toLowerCase() === 'rescheduled'"\r
                    [class.status-cancelled]="session.status.toLowerCase() === 'cancelled'"\r
                    [disabled]="isUpdatingStatus"\r
                    aria-label="Ubah status sesi">\r
                    @for (opt of statusOptions; track opt.value) {\r
                    <option [value]="opt.value">{{ opt.label }}</option>\r
                    }\r
                  </select>\r
                </td>\r
\r
                <!-- Evaluasi Count -->\r
                <td class="col-evaluation">\r
                  @if (hasEvaluation(session)) {\r
                  <div class="evaluation-status completed">\r
                    <span class="eval-icon">\u2705</span>\r
                    <span class="eval-text">{{ getEvaluationCount(session) }}/{{ session.students.length }}</span>\r
                  </div>\r
                  } @else {\r
                  <div class="evaluation-status pending">\r
                    <span class="eval-icon">\u23F3</span>\r
                    <span class="eval-text">-</span>\r
                  </div>\r
                  }\r
                </td>\r
\r
                <!-- Action -->\r
                <td class="col-action">\r
                  <button\r
                    class="btn-small btn-primary"\r
                    (click)="openEvaluationForm(session)"\r
                    [disabled]="!canEvaluateSession(session)"\r
                    type="button"\r
                    [title]="canEvaluateSession(session)\r
                      ? 'Buka formulir evaluasi'\r
                      : 'Sesi batal tidak bisa dievaluasi'">\r
                    @if (hasEvaluation(session)) {\r
                      <span>\u270F\uFE0F Edit</span>\r
                    } @else {\r
                      <span>\u{1F4DD} Input</span>\r
                    }\r
                  </button>\r
                </td>\r
              </tr>\r
\r
              <!-- EVALUATION DETAILS ROW -->\r
              @if (hasEvaluation(session)) {\r
              <tr class="evaluation-details-row"\r
                [class.group-session]="session.scheduleType === 'group'"\r
                [class.semiprivate-session]="session.scheduleType === 'semiPrivate'"\r
                [class.private-session]="session.scheduleType === 'private'">\r
                <td colspan="9">\r
                  <div class="evaluation-details">\r
\r
                    <!-- Header dengan tipe session -->\r
                    <div class="details-header">\r
                      <strong>\u{1F4CB} Detail Evaluasi</strong>\r
                      @if (session.scheduleType === 'private') {\r
                      <span class="type-label private-label">\r
                        {{ getSessionIcon(session.scheduleType) }} (Private 1:1)\r
                      </span>\r
                      }\r
                      @if (session.scheduleType === 'semiPrivate') {\r
                      <span class="type-label semiprivate-label">\r
                        {{ getSessionIcon(session.scheduleType) }} (Semi Private)\r
                      </span>\r
                      }\r
                      @if (session.scheduleType === 'group') {\r
                      <span class="type-label group-label">\r
                        {{ getSessionIcon(session.scheduleType) }} (Group Class)\r
                        \r
                      </span>\r
                      }\r
                    </div>\r
\r
                    <!-- Evaluation Cards per Student -->\r
                    <div class="evaluation-grid">\r
                      @for (eval of session.evaluations; track eval.studentId; let evalIdx = $index) {\r
                      <div class="eval-card" [class.alt]="evalIdx % 2 === 1">\r
\r
                        <!-- Student Header -->\r
                        <div class="eval-card-header">\r
                          <div class="student-info-header">\r
                            <span class="student-name">{{ eval.studentName }}</span>\r
                            <span class="student-level">{{ eval.studentLevel }}</span>\r
                          </div>\r
                          <span class="attendance-badge-simple"\r
                            [class.hadir]="eval.attendance === 'Hadir'"\r
                            [class.tidak-hadir]="eval.attendance === 'Tidak Hadir'"\r
                            [class.izin]="eval.attendance === 'Izin'"\r
                            [class.sakit]="eval.attendance === 'Sakit'">\r
                            {{ eval.attendance }}\r
                          </span>\r
                        </div>\r
\r
                        <!-- Notes -->\r
                        @if (eval.notes) {\r
                        <div class="eval-notes-section">\r
                          <p class="eval-notes">{{ eval.notes }}</p>\r
                        </div>\r
                        } @else {\r
                        <div class="no-notes"><span>-</span></div>\r
                        }\r
\r
                      </div>\r
                      }\r
                    </div>\r
\r
                  </div>\r
                </td>\r
              </tr>\r
              }\r
\r
              }\r
            </tbody>\r
          </table>\r
\r
          } @else {\r
          <div class="no-sessions">\r
            <div class="no-sessions-icon">\u{1F4ED}</div>\r
            <p>Tidak ada sesi latihan untuk periode ini</p>\r
          </div>\r
          }\r
        </div>\r
\r
      </div>\r
      }\r
    </div>\r
\r
  </div>\r
  }\r
\r
</div>\r
\r
\r
<!-- ==================== EVALUATION MODAL ==================== -->\r
@if (showEvaluationModal && selectedSession) {\r
<div class="modal-overlay" (click)="closeEvaluationForm()">\r
  <div class="modal-container evaluation-modal" (click)="$event.stopPropagation()">\r
\r
    <!-- Modal Header -->\r
    <div class="modal-header">\r
      <h2>\u{1F4DD} Input/Edit Evaluasi Latihan</h2>\r
      <button class="btn-close" (click)="closeEvaluationForm()" type="button" aria-label="Close modal">\u2715</button>\r
    </div>\r
\r
    <!-- Modal Body -->\r
    <div class="modal-body">\r
\r
      <!-- Session Info -->\r
      <div class="session-info">\r
        <div class="info-grid">\r
          <div class="info-row">\r
            <span class="info-label">Tanggal:</span>\r
            <span class="info-value">{{ formatDate(selectedSession.scheduleDate) }}</span>\r
          </div>\r
          <div class="info-row">\r
            <span class="info-label">Waktu:</span>\r
            <span class="info-value">{{ selectedSession.scheduleTime }}</span>\r
          </div>\r
          <div class="info-row">\r
            <span class="info-label">Lokasi:</span>\r
            <span class="info-value">{{ selectedSession.location }}</span>\r
          </div>\r
          <div class="info-row">\r
            <span class="info-label">Tipe:</span>\r
            <span class="info-value">\r
              <span class="badge badge-type" [ngClass]="getSessionBadgeClass(selectedSession.scheduleType)">\r
                {{ getSessionIcon(selectedSession.scheduleType) }}\r
                {{ getSessionBadgeLabel(selectedSession.scheduleType) }}\r
              </span>\r
            </span>\r
          </div>\r
          @if (selectedSession.groupName && isGroupOrSemiPrivateSession(selectedSession)) {\r
          <div class="info-row">\r
            <span class="info-label">Nama Kelas:</span>\r
            <span class="info-value">{{ selectedSession.groupName }}</span>\r
          </div>\r
          }\r
          <div class="info-row">\r
            <span class="info-label">Siswa:</span>\r
            <span class="info-value">{{ selectedSession.students.length }} orang</span>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Quick Actions -->\r
      <div class="quick-actions">\r
        <span class="quick-actions-label">\u{1F3AF} Set semua kehadiran:</span>\r
        <div class="quick-action-buttons">\r
          <button class="btn-quick-action success" (click)="setAllAttendance('Hadir')" type="button">\r
            \u2713 Semua Hadir\r
          </button>\r
          <button class="btn-quick-action danger" (click)="setAllAttendance('Tidak Hadir')" type="button">\r
            \u2715 Semua Tidak Hadir\r
          </button>\r
          <button class="btn-quick-action warning" (click)="setAllAttendance('Izin')" type="button">\r
            \u{1F4DD} Semua Izin\r
          </button>\r
          <button class="btn-quick-action info" (click)="setAllAttendance('Sakit')" type="button">\r
            \u{1F912} Semua Sakit\r
          </button>\r
        </div>\r
      </div>\r
\r
      <!-- Student Evaluation Forms -->\r
      <div class="evaluation-list">\r
        <div class="evaluation-list-header">\r
          <h3>\u{1F4CB} Input Evaluasi per Siswa</h3>\r
          <span class="student-count">{{ selectedSession.students.length }} siswa</span>\r
        </div>\r
\r
        @for (student of selectedSession.students; track student._id; let i = $index) {\r
        <div class="evaluation-item">\r
\r
          <!-- Student Header -->\r
          <!-- \u2705 Tampilkan fullName + shortName di modal -->\r
          <div class="student-header">\r
            <span class="student-number">{{ i + 1 }}</span>\r
            <div class="student-info">\r
              <strong class="student-name">\r
                {{ student.fullName }}\r
                <span class="short-name-badge">({{ student.shortName }})</span>\r
              </strong>\r
              <small class="student-meta">\r
                {{ student.studentId }} \u2022 {{ student.classLevel }}\r
              </small>\r
            </div>\r
          </div>\r
\r
          <!-- Evaluation Form -->\r
          <div class="evaluation-form">\r
\r
            <!-- Attendance Selection -->\r
            <div class="form-group">\r
              <label class="form-label">Kehadiran</label>\r
              <div class="attendance-buttons">\r
                <button type="button" class="attendance-btn hadir"\r
                  [class.active]="evaluationForm[student._id]?.attendance === 'Hadir'"\r
                  (click)="evaluationForm[student._id].attendance = 'Hadir'">\r
                  \u2713 Hadir\r
                </button>\r
                <button type="button" class="attendance-btn absent"\r
                  [class.active]="evaluationForm[student._id]?.attendance === 'Tidak Hadir'"\r
                  (click)="evaluationForm[student._id].attendance = 'Tidak Hadir'">\r
                  \u2715 Tidak Hadir\r
                </button>\r
                <button type="button" class="attendance-btn excused"\r
                  [class.active]="evaluationForm[student._id]?.attendance === 'Izin'"\r
                  (click)="evaluationForm[student._id].attendance = 'Izin'">\r
                  \u{1F4DD} Izin\r
                </button>\r
                <button type="button" class="attendance-btn sick"\r
                  [class.active]="evaluationForm[student._id]?.attendance === 'Sakit'"\r
                  (click)="evaluationForm[student._id].attendance = 'Sakit'">\r
                  \u{1F912} Sakit\r
                </button>\r
              </div>\r
            </div>\r
\r
            <!-- Notes -->\r
            <div class="form-group">\r
              <label class="form-label">Catatan Latihan</label>\r
              <textarea\r
                class="form-textarea"\r
                [(ngModel)]="evaluationForm[student._id].notes"\r
                placeholder="Tulis catatan progress, evaluasi, atau hal penting lainnya..."\r
                rows="3"\r
                [attr.aria-label]="'Catatan untuk ' + student.fullName">\r
              </textarea>\r
            </div>\r
\r
            <!-- Previous Notes -->\r
            @if (getPreviousNotes(student._id).length > 0) {\r
            <div class="previous-notes">\r
              <div class="notes-header">\u{1F4DA} Catatan Sebelumnya:</div>\r
              <div class="notes-content">\r
                {{ formatPreviousNotes(getPreviousNotes(student._id)) }}\r
              </div>\r
            </div>\r
            }\r
\r
          </div>\r
        </div>\r
        }\r
      </div>\r
\r
    </div>\r
\r
    <!-- Modal Footer -->\r
    <div class="modal-footer">\r
      <button class="btn-secondary" (click)="closeEvaluationForm()" [disabled]="isSavingEvaluation" type="button">\r
        Batal\r
      </button>\r
      <button class="btn-primary" (click)="saveEvaluations()" [disabled]="isSavingEvaluation" type="button">\r
        @if (!isSavingEvaluation) {\r
          <span>\u{1F4BE} Simpan Evaluasi</span>\r
        } @else {\r
          <span><span class="spinner-small"></span> \u23F3 Menyimpan...</span>\r
        }\r
      </button>\r
    </div>\r
\r
  </div>\r
</div>\r
}\r
\r
<!-- ==================== STATUS CHANGE CONFIRMATION POPUP ==================== -->\r
@if (showStatusModal && pendingStatusSession) {\r
<div class="modal-overlay" (click)="cancelStatusChange()">\r
  <div class="modal-container status-confirm-modal" (click)="$event.stopPropagation()">\r
\r
    <div class="modal-header">\r
      <h2>\u{1F504} Konfirmasi Ubah Status</h2>\r
      <button class="btn-close" (click)="cancelStatusChange()" [disabled]="isUpdatingStatus" type="button" aria-label="Close modal">\u2715</button>\r
    </div>\r
\r
    <div class="modal-body">\r
      <div class="status-session-summary">\r
        <div class="summary-line">\r
          <span class="label">Tanggal:</span>\r
          <strong>{{ formatDate(pendingStatusSession.scheduleDate) }} \u2022 {{ pendingStatusSession.scheduleTime }}</strong>\r
        </div>\r
        <div class="summary-line">\r
          <span class="label">Siswa:</span>\r
          <strong>{{ getStudentShortNames(pendingStatusSession.students) }}</strong>\r
        </div>\r
      </div>\r
\r
      <div class="status-transition">\r
        <span class="badge status-badge"\r
          [class.badge-success]="pendingOldStatus === 'completed'"\r
          [class.badge-warning]="pendingOldStatus === 'scheduled' || pendingOldStatus === 'pending' || pendingOldStatus === 'active'"\r
          [class.badge-rescheduled]="pendingOldStatus === 'rescheduled'"\r
          [class.badge-danger]="pendingOldStatus === 'cancelled'">\r
          {{ getStatusLabel(pendingOldStatus) }}\r
        </span>\r
        <span class="transition-arrow">\u2192</span>\r
        <span class="badge status-badge"\r
          [class.badge-success]="pendingNewStatus === 'completed'"\r
          [class.badge-warning]="pendingNewStatus === 'scheduled'"\r
          [class.badge-rescheduled]="pendingNewStatus === 'rescheduled'"\r
          [class.badge-danger]="pendingNewStatus === 'cancelled'">\r
          {{ getStatusLabel(pendingNewStatus) }}\r
        </span>\r
      </div>\r
\r
      @if (pendingNewStatus === 'rescheduled') {\r
      <div class="bensin-info-note">\r
        \u26FD Sesi dengan status <strong>Rescheduled</strong> akan dihitung sebagai <strong>Bensin</strong> pada laporan pelatih.\r
      </div>\r
      }\r
    </div>\r
\r
    <div class="modal-footer">\r
      <button class="btn-secondary" (click)="cancelStatusChange()" [disabled]="isUpdatingStatus" type="button">\r
        Batal\r
      </button>\r
      <button class="btn-primary" (click)="confirmStatusChange()" [disabled]="isUpdatingStatus" type="button">\r
        @if (!isUpdatingStatus) {\r
          <span>\u2713 Ya, Ubah Status</span>\r
        } @else {\r
          <span><span class="spinner-small"></span> Menyimpan...</span>\r
        }\r
      </button>\r
    </div>\r
\r
  </div>\r
</div>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/sidebar/reports/coach-report/coach-report.scss */\n.coach-report-container {\n  animation: fadeIn 0.3s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  gap: 1rem;\n}\n.loading-overlay .spinner {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-overlay p {\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  text-align: center;\n}\n.empty-state .empty-icon {\n  font-size: 4rem;\n  margin-bottom: 1rem;\n  opacity: 0.5;\n}\n.empty-state h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.empty-state p {\n  margin: 0;\n  color: #64748b;\n}\n.export-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n.export-actions .btn-export {\n  padding: 0.75rem 1.5rem;\n  background: #0ea5e9;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  white-space: nowrap;\n}\n.export-actions .btn-export:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.export-actions .btn-export:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.summary-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 2rem;\n}\n.summary-grid .summary-card {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  transition: all 0.2s ease;\n}\n.summary-grid .summary-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.summary-grid .summary-card .card-icon {\n  font-size: 2.5rem;\n  width: 60px;\n  height: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  background: rgba(16, 185, 129, 0.1);\n}\n.summary-grid .summary-card .card-info h3 {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.summary-grid .summary-card .card-info p {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.summary-grid .summary-card.total .card-icon {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.summary-grid .summary-card.active .card-icon {\n  background: rgba(14, 165, 233, 0.1);\n  color: #0ea5e9;\n}\n.coach-reports-container {\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n.coach-report-card {\n  background: #ffffff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  overflow: hidden;\n}\n.coach-report-card .coach-header {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      rgb(11.9402985075, 138.0597014925, 96.2686567164));\n  padding: 1.5rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.coach-report-card .coach-header .coach-info h3 {\n  margin: 0 0 0.5rem 0;\n  color: white;\n  font-size: 1.25rem;\n  font-weight: 700;\n}\n.coach-report-card .coach-header .coach-info p {\n  margin: 0;\n  color: rgba(255, 255, 255, 0.9);\n  font-size: 0.9rem;\n}\n.coach-report-card .coach-header .coach-stats {\n  display: flex;\n  gap: 1rem;\n}\n.coach-report-card .coach-header .coach-stats .stat-badge {\n  background: rgba(255, 255, 255, 0.2);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  padding: 0.75rem 1rem;\n  border-radius: 8px;\n  text-align: center;\n  min-width: 80px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n}\n.coach-report-card .coach-header .coach-stats .stat-badge.completed {\n  border-color: rgba(255, 255, 255, 0.5);\n}\n.coach-report-card .coach-header .coach-stats .stat-badge.upcoming {\n  border-color: rgba(245, 158, 11, 0.8);\n}\n.coach-report-card .coach-header .coach-stats .stat-badge.cancelled {\n  border-color: rgba(239, 68, 68, 0.8);\n}\n.coach-report-card .coach-header .coach-stats .stat-badge.bensin {\n  border-color: rgba(255, 152, 0, 0.9);\n}\n.coach-report-card .coach-header .coach-stats .stat-badge .stat-label {\n  display: block;\n  color: rgba(255, 255, 255, 0.9);\n  font-size: 0.75rem;\n  margin-bottom: 0.25rem;\n}\n.coach-report-card .coach-header .coach-stats .stat-badge .stat-value {\n  display: block;\n  color: white;\n  font-size: 1.5rem;\n  font-weight: 700;\n}\n.coach-report-card .sessions-table-wrapper {\n  padding: 1.5rem;\n  overflow-x: auto;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.875rem;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table thead {\n  background: #f8fafc;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table thead th {\n  padding: 0.75rem;\n  text-align: left;\n  font-weight: 600;\n  color: #1e293b;\n  border-bottom: 2px solid #e2e8f0;\n  white-space: nowrap;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr {\n  border-bottom: 1px solid #e2e8f0;\n  transition: all 0.2s ease;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr:hover {\n  background: rgba(14, 165, 233, 0.02);\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr:last-child {\n  border-bottom: none;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td {\n  padding: 0.75rem;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .student-count {\n  font-weight: 600;\n  color: #0ea5e9;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .student-names {\n  margin-top: 0.25rem;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .student-names small {\n  color: #64748b;\n  font-size: 0.75rem;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .badge {\n  display: inline-block;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .badge.badge-success {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .badge.badge-warning {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .badge.badge-danger {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .badge.badge-rescheduled {\n  background: rgba(255, 152, 0, 0.12);\n  color: #d97706;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .btn-small {\n  padding: 0.5rem 1rem;\n  font-size: 0.75rem;\n  border-radius: 6px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n  white-space: nowrap;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .btn-small.btn-primary {\n  background: #0ea5e9;\n  color: white;\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .btn-small.btn-primary:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n.coach-report-card .sessions-table-wrapper .sessions-table tbody tr td .btn-small.btn-primary:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 1rem;\n  animation: fadeIn 0.2s ease;\n}\n.modal-container {\n  background: white;\n  border-radius: 12px;\n  max-width: 900px;\n  width: 100%;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  animation: slideUp 0.3s ease;\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.modal-container .modal-header {\n  padding: 1.5rem;\n  border-bottom: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.modal-container .modal-header h2 {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.modal-container .modal-header .btn-close {\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  cursor: pointer;\n  color: #64748b;\n  width: 36px;\n  height: 36px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  transition: all 0.2s ease;\n}\n.modal-container .modal-header .btn-close:hover {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.modal-container .modal-body {\n  padding: 1.5rem;\n  overflow-y: auto;\n  flex: 1;\n}\n.modal-container .modal-body .session-info {\n  background: #f8fafc;\n  border-radius: 8px;\n  padding: 1rem;\n  margin-bottom: 1.5rem;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n}\n.modal-container .modal-body .session-info .info-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container .modal-body .session-info .info-row .info-label {\n  font-size: 0.75rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.modal-container .modal-body .session-info .info-row .info-value {\n  font-size: 0.95rem;\n  color: #1e293b;\n  font-weight: 600;\n}\n.modal-container .modal-body .quick-actions {\n  display: flex;\n  gap: 0.75rem;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  padding: 1rem;\n  background: rgba(59, 130, 246, 0.05);\n  border-radius: 8px;\n}\n.modal-container .modal-body .quick-actions span {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.875rem;\n}\n.modal-container .modal-body .quick-actions .btn-quick-action {\n  padding: 0.5rem 1rem;\n  border: none;\n  border-radius: 6px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.modal-container .modal-body .quick-actions .btn-quick-action.success {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.modal-container .modal-body .quick-actions .btn-quick-action.success:hover {\n  background: #10b981;\n  color: white;\n}\n.modal-container .modal-body .quick-actions .btn-quick-action.danger {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.modal-container .modal-body .quick-actions .btn-quick-action.danger:hover {\n  background: #ef4444;\n  color: white;\n}\n.modal-container .modal-body .quick-actions .btn-quick-action.warning {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.modal-container .modal-body .quick-actions .btn-quick-action.warning:hover {\n  background: #f59e0b;\n  color: white;\n}\n.modal-container .modal-body .evaluation-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item {\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 1rem;\n  transition: all 0.2s ease;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item:hover {\n  border-color: #0ea5e9;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .student-header {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 1rem;\n  padding-bottom: 1rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .student-header .student-number {\n  width: 32px;\n  height: 32px;\n  background: #0ea5e9;\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 0.875rem;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .student-header .student-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .student-header .student-info strong {\n  font-size: 1rem;\n  color: #1e293b;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .student-header .student-info small {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group label {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group .attendance-buttons {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n  gap: 0.5rem;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group .attendance-buttons .attendance-btn {\n  padding: 0.75rem;\n  border: 2px solid #e2e8f0;\n  background: white;\n  border-radius: 8px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  color: #1e293b;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group .attendance-buttons .attendance-btn:hover {\n  border-color: #0ea5e9;\n  background: rgba(14, 165, 233, 0.05);\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group .attendance-buttons .attendance-btn.active {\n  border-color: #10b981;\n  background: #10b981;\n  color: white;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group .attendance-buttons .attendance-btn.absent.active {\n  border-color: #ef4444;\n  background: #ef4444;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group .attendance-buttons .attendance-btn.excused.active {\n  border-color: #f59e0b;\n  background: #f59e0b;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group .attendance-buttons .attendance-btn.sick.active {\n  border-color: #3b82f6;\n  background: #3b82f6;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group textarea {\n  padding: 0.75rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.875rem;\n  font-family: inherit;\n  resize: vertical;\n  transition: all 0.2s ease;\n}\n.modal-container .modal-body .evaluation-list .evaluation-item .evaluation-form .form-group textarea:focus {\n  outline: none;\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);\n}\n.modal-container .modal-footer {\n  padding: 1.5rem;\n  border-top: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n}\n.modal-container .modal-footer .btn-secondary,\n.modal-container .modal-footer .btn-primary {\n  padding: 0.75rem 1.5rem;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  border: none;\n}\n.modal-container .modal-footer .btn-secondary {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.modal-container .modal-footer .btn-secondary:hover:not(:disabled) {\n  background: rgb(230.15, 237.25, 244.35);\n}\n.modal-container .modal-footer .btn-primary {\n  background: #0ea5e9;\n  color: white;\n}\n.modal-container .modal-footer .btn-primary:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n.modal-container .modal-footer .btn-primary:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n@media (max-width: 768px) {\n  .coach-header {\n    flex-direction: column;\n    align-items: flex-start !important;\n  }\n  .coach-header .coach-stats {\n    width: 100%;\n    justify-content: space-between;\n  }\n  .coach-header .coach-stats .stat-badge {\n    flex: 1;\n    min-width: 70px;\n  }\n  .student-info {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    align-items: flex-start;\n    width: 100%;\n  }\n  .student-count {\n    font-weight: 600;\n    color: #1e293b;\n    font-size: 0.9rem;\n    padding: 2px 8px;\n    background: #e0e7ff;\n    border-radius: 4px;\n  }\n  .group-name {\n    font-size: 0.85rem;\n    color: #64748b;\n    font-weight: 500;\n    padding: 2px 8px;\n    background: #f1f5f9;\n    border-radius: 4px;\n    border-left: 3px solid #3b82f6;\n  }\n  .student-names-preview {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    font-size: 0.8rem;\n    color: #475569;\n    max-width: 220px;\n    padding: 4px 8px;\n    background: #f8fafc;\n    border-radius: 4px;\n    border: 1px solid #e2e8f0;\n    cursor: help;\n    position: relative;\n    transition: all 0.2s ease;\n  }\n  .student-names-preview:hover {\n    background: #eff6ff;\n    border-color: #3b82f6;\n    box-shadow: 0 2px 4px rgba(59, 130, 246, 0.1);\n  }\n  .preview-icon {\n    font-size: 0.9rem;\n    flex-shrink: 0;\n  }\n  .preview-text {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    flex: 1;\n  }\n  .student-names-preview::before {\n    content: attr(title);\n    position: absolute;\n    bottom: calc(100% + 8px);\n    left: 50%;\n    transform: translateX(-50%);\n    background: rgba(15, 23, 42, 0.95);\n    color: white;\n    padding: 10px 14px;\n    border-radius: 8px;\n    font-size: 0.85rem;\n    white-space: pre-line;\n    max-width: 320px;\n    min-width: 200px;\n    opacity: 0;\n    pointer-events: none;\n    transition: opacity 0.3s ease, transform 0.3s ease;\n    z-index: 1000;\n    line-height: 1.6;\n    text-align: left;\n    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);\n  }\n  .student-names-preview::after {\n    content: "";\n    position: absolute;\n    bottom: calc(100% + 2px);\n    left: 50%;\n    transform: translateX(-50%);\n    border: 6px solid transparent;\n    border-top-color: rgba(15, 23, 42, 0.95);\n    opacity: 0;\n    pointer-events: none;\n    transition: opacity 0.3s ease;\n    z-index: 1001;\n  }\n  .student-names-preview:hover::before,\n  .student-names-preview:hover::after {\n    opacity: 1;\n  }\n}\n@media (max-width: 768px) and (max-width: 1024px) {\n  .student-names-preview {\n    max-width: 180px;\n  }\n  .student-names-preview::before {\n    max-width: 250px;\n    font-size: 0.8rem;\n  }\n}\n@media (max-width: 768px) and (max-width: 768px) {\n  .student-names-preview {\n    max-width: 140px;\n    font-size: 0.75rem;\n  }\n  .student-names-preview::before {\n    max-width: 200px;\n    left: 0;\n    transform: translateX(0);\n  }\n  .student-names-preview::after {\n    left: 20px;\n    transform: translateX(0);\n  }\n}\n@media (max-width: 768px) {\n  .modal-container .modal-body .quick-actions {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .modal-container .modal-body .quick-actions .btn-quick-action {\n    width: 100%;\n  }\n  .modal-container .modal-body .evaluation-list .evaluation-item .attendance-buttons {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .modal-container .modal-footer {\n    flex-direction: column;\n  }\n  .modal-container .modal-footer button {\n    width: 100%;\n  }\n}\n.student-names-list {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0;\n}\n.student-name {\n  color: #1e293b;\n  font-size: 0.875rem;\n  font-weight: 500;\n}\n.student-separator {\n  color: #64748b;\n  font-weight: 400;\n  font-size: 0.875rem;\n}\n.no-student {\n  color: #94a3b8;\n  font-style: italic;\n  font-size: 0.85rem;\n}\n.status-select {\n  appearance: auto;\n  padding: 0.35rem 0.6rem;\n  border-radius: 6px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  border: 1.5px solid transparent;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  outline: none;\n  min-width: 130px;\n}\n.status-select:focus {\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.2);\n}\n.status-select:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.status-select.status-completed {\n  background: rgba(16, 185, 129, 0.12);\n  color: rgb(11.9402985075, 138.0597014925, 96.2686567164);\n  border-color: rgba(16, 185, 129, 0.35);\n}\n.status-select.status-scheduled {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(187.1307086614, 120.4078740157, 7.6692913386);\n  border-color: rgba(245, 158, 11, 0.35);\n}\n.status-select.status-rescheduled {\n  background: rgba(255, 152, 0, 0.14);\n  color: #c2410c;\n  border-color: rgba(255, 152, 0, 0.45);\n}\n.status-select.status-cancelled {\n  background: rgba(239, 68, 68, 0.12);\n  color: #ef4444;\n  border-color: rgba(239, 68, 68, 0.35);\n}\n.status-select option {\n  background: #ffffff;\n  color: #1e293b;\n  font-weight: 500;\n}\n.status-confirm-modal {\n  max-width: 440px !important;\n}\n.status-confirm-modal .status-session-summary {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  padding: 0.85rem 1rem;\n  margin-bottom: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.status-confirm-modal .status-session-summary .summary-line {\n  display: flex;\n  justify-content: space-between;\n  gap: 0.75rem;\n  font-size: 0.85rem;\n}\n.status-confirm-modal .status-session-summary .summary-line .label {\n  color: #64748b;\n}\n.status-confirm-modal .status-session-summary .summary-line strong {\n  color: #0f172a;\n  text-align: right;\n}\n.status-confirm-modal .status-transition {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.85rem;\n  padding: 0.75rem 0;\n}\n.status-confirm-modal .status-transition .transition-arrow {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #64748b;\n}\n.status-confirm-modal .status-transition .badge {\n  padding: 0.35rem 0.85rem;\n  border-radius: 6px;\n  font-size: 0.82rem;\n  font-weight: 600;\n}\n.status-confirm-modal .status-transition .badge.badge-success {\n  background: rgba(16, 185, 129, 0.12);\n  color: rgb(11.9402985075, 138.0597014925, 96.2686567164);\n}\n.status-confirm-modal .status-transition .badge.badge-warning {\n  background: rgba(245, 158, 11, 0.12);\n  color: rgb(187.1307086614, 120.4078740157, 7.6692913386);\n}\n.status-confirm-modal .status-transition .badge.badge-rescheduled {\n  background: rgba(255, 152, 0, 0.14);\n  color: #c2410c;\n}\n.status-confirm-modal .status-transition .badge.badge-danger {\n  background: rgba(239, 68, 68, 0.12);\n  color: #ef4444;\n}\n.status-confirm-modal .bensin-info-note {\n  margin-top: 0.85rem;\n  padding: 0.65rem 0.85rem;\n  border-radius: 6px;\n  background: #fff7ed;\n  border: 1px solid #fed7aa;\n  color: #9a3412;\n  font-size: 0.8rem;\n  line-height: 1.4;\n}\n/*# sourceMappingURL=coach-report.css.map */\n'] }]
  }], () => [{ type: HttpClient }, { type: ChangeDetectorRef }, { type: AuthService }], { dateRange: [{
    type: Input
  }], toast: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CoachReport, { className: "CoachReport", filePath: "src/app/pages/sidebar/reports/coach-report/coach-report.ts", lineNumber: 118 });
})();

// src/app/pages/sidebar/reports/financial-report/financial-report.ts
function FinancialReport_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "div", 5);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat laporan keuangan...");
    \u0275\u0275elementEnd()();
  }
}
function FinancialReport_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7);
    \u0275\u0275text(2, "\u{1F4B0}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Tidak Ada Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Tidak ada data laporan keuangan untuk periode yang dipilih");
    \u0275\u0275elementEnd()();
  }
}
function FinancialReport_div_3_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 33)(4, "div", 34)(5, "span", 35);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 36);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const method_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(method_r3.method);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", method_r3.percentage, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatCurrency(method_r3.total));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPercentage(method_r3.percentage));
  }
}
function FinancialReport_div_3_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 33)(4, "div", 37)(5, "span", 35);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 36);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const month_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(month_r4.month);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.getMaxRevenue() > 0 ? month_r4.revenue / ctx_r1.getMaxRevenue() * 100 : 0, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(month_r4.count);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatCurrency(month_r4.revenue));
  }
}
function FinancialReport_div_3_small_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u26A1 Loaded in ", ctx_r1.loadDuration);
  }
}
function FinancialReport_div_3_tr_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td")(11, "strong", 38);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td")(16, "span", 39);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const payment_r5 = ctx.$implicit;
    const i_r6 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r6 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(payment_r5.paymentDate));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(payment_r5.studentName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(payment_r5.month);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatCurrency(payment_r5.amount));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(payment_r5.method);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("badge-success", payment_r5.status === "Paid")("badge-warning", payment_r5.status === "Late");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", payment_r5.status, " ");
  }
}
function FinancialReport_div_3_div_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "p");
    \u0275\u0275text(2, "\u{1F4DD} Tidak ada transaksi pembayaran dalam periode ini");
    \u0275\u0275elementEnd()();
  }
}
function FinancialReport_div_3_div_78_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td")(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td")(9, "span", 42);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "td")(12, "strong", 43);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const overdue_r7 = ctx.$implicit;
    const i_r8 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r8 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(overdue_r7.studentId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(overdue_r7.fullName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", overdue_r7.monthsUnpaid, " bulan");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatCurrency(overdue_r7.totalUnpaid));
  }
}
function FinancialReport_div_3_div_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "div", 24)(2, "h3");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 26)(5, "table", 27)(6, "thead")(7, "tr")(8, "th");
    \u0275\u0275text(9, "No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Nama Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Bulan Tertunggak");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Total Tunggakan");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, FinancialReport_div_3_div_78_tr_19_Template, 14, 5, "tr", 28);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u26A0\uFE0F Daftar Tunggakan (", ctx_r1.financialReport.overdueList.length, ")");
    \u0275\u0275advance(16);
    \u0275\u0275property("ngForOf", ctx_r1.financialReport.overdueList);
  }
}
function FinancialReport_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "button", 10);
    \u0275\u0275listener("click", function FinancialReport_div_3_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportPDF());
    });
    \u0275\u0275text(3, " \u{1F4C4} Export PDF ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 10);
    \u0275\u0275listener("click", function FinancialReport_div_3_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.exportExcel());
    });
    \u0275\u0275text(5, " \u{1F4CA} Export Excel ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 11)(7, "div", 12)(8, "div", 13);
    \u0275\u0275text(9, "\u{1F4B0}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 14)(11, "h3");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p");
    \u0275\u0275text(14, "Total Pendapatan");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 15)(16, "div", 13);
    \u0275\u0275text(17, "\u{1F4CA}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 14)(19, "h3");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p");
    \u0275\u0275text(22, "Total Transaksi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 16)(24, "div", 13);
    \u0275\u0275text(25, "\u26A0\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 14)(27, "h3");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "p");
    \u0275\u0275text(30, "Total Tunggakan");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 17)(32, "div", 13);
    \u0275\u0275text(33, "\u{1F4C8}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 14)(35, "h3");
    \u0275\u0275text(36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "p");
    \u0275\u0275text(38, "Rata-rata Pembayaran");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(39, "div", 18)(40, "div", 19)(41, "h3");
    \u0275\u0275text(42, "\u{1F4B3} Metode Pembayaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "div", 20)(44, "div", 21);
    \u0275\u0275template(45, FinancialReport_div_3_div_45_Template, 9, 5, "div", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 19)(47, "h3");
    \u0275\u0275text(48, "\u{1F4C8} Pendapatan Bulanan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "div", 20)(50, "div", 21);
    \u0275\u0275template(51, FinancialReport_div_3_div_51_Template, 9, 5, "div", 22);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(52, "div", 23)(53, "div", 24)(54, "h3");
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275template(56, FinancialReport_div_3_small_56_Template, 2, 1, "small", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "div", 26)(58, "table", 27)(59, "thead")(60, "tr")(61, "th");
    \u0275\u0275text(62, "No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "th");
    \u0275\u0275text(64, "Tanggal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "th");
    \u0275\u0275text(66, "Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "th");
    \u0275\u0275text(68, "Bulan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "th");
    \u0275\u0275text(70, "Jumlah");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "th");
    \u0275\u0275text(72, "Metode");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "th");
    \u0275\u0275text(74, "Status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(75, "tbody");
    \u0275\u0275template(76, FinancialReport_div_3_tr_76_Template, 18, 11, "tr", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(77, FinancialReport_div_3_div_77_Template, 3, 0, "div", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(78, FinancialReport_div_3_div_78_Template, 20, 2, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isExporting);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isExporting);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.formatCurrency(ctx_r1.financialReport.summary.totalRevenue));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.formatNumber(ctx_r1.financialReport.summary.totalPayments));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.formatCurrency(ctx_r1.financialReport.summary.totalUnpaid));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.formatCurrency(ctx_r1.financialReport.summary.averagePayment));
    \u0275\u0275advance(9);
    \u0275\u0275property("ngForOf", ctx_r1.financialReport.byMethod);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.financialReport.monthlyRevenue.slice(0, 6));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u{1F4CB} Detail Pembayaran (", ctx_r1.financialReport.paymentDetails.length, ")");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loadDuration);
    \u0275\u0275advance(20);
    \u0275\u0275property("ngForOf", ctx_r1.financialReport.paymentDetails);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.financialReport.paymentDetails.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.financialReport.overdueList && ctx_r1.financialReport.overdueList.length > 0);
  }
}
var FinancialReport = class _FinancialReport {
  http;
  cdr;
  dateRange;
  toast = new EventEmitter();
  // Loading states
  isLoading = false;
  isExporting = false;
  // Report data
  financialReport = null;
  // Performance
  loadDuration = "";
  destroy$ = new Subject();
  constructor(http, cdr) {
    this.http = http;
    this.cdr = cdr;
  }
  ngOnInit() {
    console.log("\u{1F4B0} Financial Report Component initialized");
    this.loadFinancialReport();
  }
  ngOnChanges(changes) {
    if (changes["dateRange"] && !changes["dateRange"].firstChange) {
      this.loadFinancialReport();
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  // ==================== LOAD REPORT ====================
  loadFinancialReport() {
    const startTime = performance.now();
    this.isLoading = true;
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate
    };
    this.http.get(`${environment.apiUrl}/reports/financial`, { params }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      const duration = performance.now() - startTime;
      this.loadDuration = `${Math.round(duration)}ms`;
      console.log(`\u2705 Financial report loaded in ${this.loadDuration}`);
      this.cdr.detectChanges();
    })).subscribe({
      next: (response) => {
        console.log("Financial report:", response);
        this.financialReport = response.data;
      },
      error: (error) => {
        console.error("Error loading financial report:", error);
        this.toast.emit({ message: "Gagal memuat laporan keuangan", type: "error" });
      }
    });
  }
  // ==================== EXPORT ====================
  exportPDF() {
    if (this.isExporting)
      return;
    this.isExporting = true;
    this.toast.emit({ message: "Mengekspor laporan ke PDF...", type: "info" });
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate,
      format: "pdf",
      reportType: "financial"
    };
    this.http.get(`${environment.apiUrl}/reports/export`, {
      params,
      responseType: "blob"
    }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isExporting = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (blob) => {
        this.downloadFile(blob, `laporan-keuangan-${Date.now()}.pdf`);
        this.toast.emit({ message: "Laporan PDF berhasil diunduh!", type: "success" });
      },
      error: () => {
        this.toast.emit({ message: "Gagal mengekspor PDF", type: "error" });
      }
    });
  }
  exportExcel() {
    if (this.isExporting)
      return;
    this.isExporting = true;
    this.toast.emit({ message: "Mengekspor laporan ke Excel...", type: "info" });
    const params = {
      startDate: this.dateRange.startDate,
      endDate: this.dateRange.endDate,
      format: "excel",
      reportType: "financial"
    };
    this.http.get(`${environment.apiUrl}/reports/export`, {
      params,
      responseType: "blob"
    }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isExporting = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (blob) => {
        this.downloadFile(blob, `laporan-keuangan-${Date.now()}.xlsx`);
        this.toast.emit({ message: "Laporan Excel berhasil diunduh!", type: "success" });
      },
      error: () => {
        this.toast.emit({ message: "Gagal mengekspor Excel", type: "error" });
      }
    });
  }
  downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
  // ==================== UTILITIES ====================
  formatCurrency(amount) {
    if (!amount || isNaN(amount))
      return "Rp 0";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0
    }).format(amount);
  }
  formatNumber(num) {
    if (!num || isNaN(num))
      return "0";
    return new Intl.NumberFormat("id-ID").format(num);
  }
  formatPercentage(value) {
    if (!value || isNaN(value))
      return "0.0%";
    return `${value.toFixed(1)}%`;
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }
  getMaxRevenue() {
    if (!this.financialReport || !this.financialReport.monthlyRevenue.length)
      return 0;
    return Math.max(...this.financialReport.monthlyRevenue.map((m) => m.revenue));
  }
  static \u0275fac = function FinancialReport_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FinancialReport)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FinancialReport, selectors: [["app-financial-report"]], inputs: { dateRange: "dateRange" }, outputs: { toast: "toast" }, features: [\u0275\u0275NgOnChangesFeature], decls: 4, vars: 3, consts: [[1, "financial-report-container"], ["class", "loading-overlay", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], ["class", "report-content", 4, "ngIf"], [1, "loading-overlay"], [1, "spinner"], [1, "empty-state"], [1, "empty-icon"], [1, "report-content"], [1, "export-actions"], [1, "btn-export", 3, "click", "disabled"], [1, "summary-grid"], [1, "summary-card", "success"], [1, "card-icon"], [1, "card-info"], [1, "summary-card", "info"], [1, "summary-card", "danger"], [1, "summary-card", "warning"], [1, "charts-row"], [1, "chart-card"], [1, "chart-content"], [1, "bar-chart"], ["class", "bar-item", 4, "ngFor", "ngForOf"], [1, "data-table-card"], [1, "card-header"], [4, "ngIf"], [1, "table-wrapper"], [1, "data-table"], [4, "ngFor", "ngForOf"], ["class", "empty-table", 4, "ngIf"], ["class", "data-table-card danger-card", 4, "ngIf"], [1, "bar-item"], [1, "bar-label"], [1, "bar-wrapper"], [1, "bar-fill", "bar-warning"], [1, "bar-value"], [1, "bar-percentage"], [1, "bar-fill", "bar-success"], [1, "text-success"], [1, "badge"], [1, "empty-table"], [1, "data-table-card", "danger-card"], [1, "badge", "badge-danger"], [1, "text-danger"]], template: function FinancialReport_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275template(1, FinancialReport_div_1_Template, 4, 0, "div", 1)(2, FinancialReport_div_2_Template, 7, 0, "div", 2)(3, FinancialReport_div_3_Template, 79, 13, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.financialReport && !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.financialReport && !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule], styles: ["\n\n.financial-report-container[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  gap: 1rem;\n}\n.loading-overlay[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  text-align: center;\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  margin-bottom: 1rem;\n  opacity: 0.5;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n}\n.report-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.export-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.export-actions[_ngcontent-%COMP%]   .btn-export[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  background: #0ea5e9;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  white-space: nowrap;\n}\n.export-actions[_ngcontent-%COMP%]   .btn-export[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.export-actions[_ngcontent-%COMP%]   .btn-export[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.summary-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1.5rem;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  transition: all 0.2s ease;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  width: 60px;\n  height: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .card-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .card-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .card-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card.success[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card.info[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card.danger[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.summary-grid[_ngcontent-%COMP%]   .summary-card.warning[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.charts-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));\n  gap: 1.5rem;\n}\n.chart-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.chart-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1.5rem 0;\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 120px 1fr 100px;\n  align-items: center;\n  gap: 1rem;\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%]   .bar-label[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%]   .bar-wrapper[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border-radius: 8px;\n  height: 32px;\n  overflow: hidden;\n  position: relative;\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%]   .bar-wrapper[_ngcontent-%COMP%]   .bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding: 0 0.75rem;\n  border-radius: 8px;\n  transition: width 0.5s ease;\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%]   .bar-wrapper[_ngcontent-%COMP%]   .bar-fill.bar-success[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #10b981,\n      rgb(20.0597014925, 231.9402985075, 161.7313432836));\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%]   .bar-wrapper[_ngcontent-%COMP%]   .bar-fill.bar-warning[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f59e0b,\n      rgb(247.0078740157, 177.4763779528, 59.9921259843));\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%]   .bar-wrapper[_ngcontent-%COMP%]   .bar-fill[_ngcontent-%COMP%]   .bar-value[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: white;\n  white-space: nowrap;\n}\n.chart-card[_ngcontent-%COMP%]   .chart-content[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%]   .bar-percentage[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #64748b;\n  text-align: right;\n}\n.data-table-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.data-table-card.danger-card[_ngcontent-%COMP%] {\n  border: 2px solid rgba(239, 68, 68, 0.2);\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(239, 68, 68, 0.02),\n      #ffffff);\n}\n.data-table-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  padding-bottom: 1rem;\n  border-bottom: 2px solid #e2e8f0;\n}\n.data-table-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.data-table-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #10b981;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.875rem;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background: #f8fafc;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 1rem;\n  text-align: left;\n  font-weight: 600;\n  color: #1e293b;\n  border-bottom: 2px solid #e2e8f0;\n  white-space: nowrap;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e2e8f0;\n  transition: all 0.2s ease;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: rgba(14, 165, 233, 0.02);\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem;\n  color: #1e293b;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.text-success[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td.text-danger[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-warning[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.badge-danger[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.data-table-card[_ngcontent-%COMP%]   .table-wrapper[_ngcontent-%COMP%]   .empty-table[_ngcontent-%COMP%] {\n  padding: 3rem 2rem;\n  text-align: center;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n.text-success[_ngcontent-%COMP%] {\n  color: #10b981 !important;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: #ef4444 !important;\n}\n.text-warning[_ngcontent-%COMP%] {\n  color: #f59e0b !important;\n}\n@media (max-width: 1024px) {\n  .charts-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .summary-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .chart-card[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%] {\n    grid-template-columns: 100px 1fr 80px;\n    gap: 0.5rem;\n  }\n  .chart-card[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-item[_ngcontent-%COMP%]   .bar-label[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n  }\n  .data-table-card[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .data-table-card[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n  }\n  .data-table-card[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n   .data-table-card[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    padding: 0.5rem;\n  }\n  .export-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .export-actions[_ngcontent-%COMP%]   .btn-export[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n.table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f8fafc;\n  border-radius: 4px;\n}\n.table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #e2e8f0;\n  border-radius: 4px;\n}\n.table-wrapper[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #64748b;\n}\n/*# sourceMappingURL=financial-report.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FinancialReport, [{
    type: Component,
    args: [{ selector: "app-financial-report", imports: [CommonModule, FormsModule], template: `<!-- src/app/components/reports/financial-report/financial-report.html -->\r
\r
<div class="financial-report-container">\r
  \r
  <!-- ==================== LOADING STATE ==================== -->\r
  <div *ngIf="isLoading" class="loading-overlay">\r
    <div class="spinner"></div>\r
    <p>Memuat laporan keuangan...</p>\r
  </div>\r
\r
  <!-- ==================== EMPTY STATE ==================== -->\r
  <div *ngIf="!financialReport && !isLoading" class="empty-state">\r
    <div class="empty-icon">\u{1F4B0}</div>\r
    <h3>Tidak Ada Data</h3>\r
    <p>Tidak ada data laporan keuangan untuk periode yang dipilih</p>\r
  </div>\r
\r
  <!-- ==================== REPORT CONTENT ==================== -->\r
  <div *ngIf="financialReport && !isLoading" class="report-content">\r
    \r
    <!-- Export Actions -->\r
    <div class="export-actions">\r
      <button class="btn-export" (click)="exportPDF()" [disabled]="isExporting">\r
        \u{1F4C4} Export PDF\r
      </button>\r
      <button class="btn-export" (click)="exportExcel()" [disabled]="isExporting">\r
        \u{1F4CA} Export Excel\r
      </button>\r
    </div>\r
\r
    <!-- Summary Cards -->\r
    <div class="summary-grid">\r
      <div class="summary-card success">\r
        <div class="card-icon">\u{1F4B0}</div>\r
        <div class="card-info">\r
          <h3>{{ formatCurrency(financialReport.summary.totalRevenue) }}</h3>\r
          <p>Total Pendapatan</p>\r
        </div>\r
      </div>\r
      <div class="summary-card info">\r
        <div class="card-icon">\u{1F4CA}</div>\r
        <div class="card-info">\r
          <h3>{{ formatNumber(financialReport.summary.totalPayments) }}</h3>\r
          <p>Total Transaksi</p>\r
        </div>\r
      </div>\r
      <div class="summary-card danger">\r
        <div class="card-icon">\u26A0\uFE0F</div>\r
        <div class="card-info">\r
          <h3>{{ formatCurrency(financialReport.summary.totalUnpaid) }}</h3>\r
          <p>Total Tunggakan</p>\r
        </div>\r
      </div>\r
      <div class="summary-card warning">\r
        <div class="card-icon">\u{1F4C8}</div>\r
        <div class="card-info">\r
          <h3>{{ formatCurrency(financialReport.summary.averagePayment) }}</h3>\r
          <p>Rata-rata Pembayaran</p>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Charts Row -->\r
    <div class="charts-row">\r
      \r
      <!-- Payment Method Chart -->\r
      <div class="chart-card">\r
        <h3>\u{1F4B3} Metode Pembayaran</h3>\r
        <div class="chart-content">\r
          <div class="bar-chart">\r
            <div class="bar-item" *ngFor="let method of financialReport.byMethod">\r
              <div class="bar-label">{{ method.method }}</div>\r
              <div class="bar-wrapper">\r
                <div class="bar-fill bar-warning" [style.width.%]="method.percentage">\r
                  <span class="bar-value">{{ formatCurrency(method.total) }}</span>\r
                </div>\r
              </div>\r
              <div class="bar-percentage">{{ formatPercentage(method.percentage) }}</div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <!-- Monthly Revenue Chart -->\r
      <div class="chart-card">\r
        <h3>\u{1F4C8} Pendapatan Bulanan</h3>\r
        <div class="chart-content">\r
          <div class="bar-chart">\r
            <div class="bar-item" *ngFor="let month of financialReport.monthlyRevenue.slice(0, 6)">\r
              <div class="bar-label">{{ month.month }}</div>\r
              <div class="bar-wrapper">\r
                <div class="bar-fill bar-success" \r
                     [style.width.%]="getMaxRevenue() > 0 ? (month.revenue / getMaxRevenue() * 100) : 0">\r
                  <span class="bar-value">{{ month.count }}</span>\r
                </div>\r
              </div>\r
              <div class="bar-percentage">{{ formatCurrency(month.revenue) }}</div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Payment Details Table -->\r
    <div class="data-table-card">\r
      <div class="card-header">\r
        <h3>\u{1F4CB} Detail Pembayaran ({{ financialReport.paymentDetails.length }})</h3>\r
        <small *ngIf="loadDuration">\u26A1 Loaded in {{ loadDuration }}</small>\r
      </div>\r
      <div class="table-wrapper">\r
        <table class="data-table">\r
          <thead>\r
            <tr>\r
              <th>No</th>\r
              <th>Tanggal</th>\r
              <th>Siswa</th>\r
              <th>Bulan</th>\r
              <th>Jumlah</th>\r
              <th>Metode</th>\r
              <th>Status</th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            <tr *ngFor="let payment of financialReport.paymentDetails; let i = index">\r
              <td>{{ i + 1 }}</td>\r
              <td>{{ formatDate(payment.paymentDate) }}</td>\r
              <td><strong>{{ payment.studentName }}</strong></td>\r
              <td>{{ payment.month }}</td>\r
              <td><strong class="text-success">{{ formatCurrency(payment.amount) }}</strong></td>\r
              <td>{{ payment.method }}</td>\r
              <td>\r
                <span class="badge" \r
                      [class.badge-success]="payment.status === 'Paid'"\r
                      [class.badge-warning]="payment.status === 'Late'">\r
                  {{ payment.status }}\r
                </span>\r
              </td>\r
            </tr>\r
          </tbody>\r
        </table>\r
\r
        <!-- Empty State -->\r
        <div class="empty-table" *ngIf="financialReport.paymentDetails.length === 0">\r
          <p>\u{1F4DD} Tidak ada transaksi pembayaran dalam periode ini</p>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Overdue List -->\r
    <div class="data-table-card danger-card" *ngIf="financialReport.overdueList && financialReport.overdueList.length > 0">\r
      <div class="card-header">\r
        <h3>\u26A0\uFE0F Daftar Tunggakan ({{ financialReport.overdueList.length }})</h3>\r
      </div>\r
      <div class="table-wrapper">\r
        <table class="data-table">\r
          <thead>\r
            <tr>\r
              <th>No</th>\r
              <th>ID</th>\r
              <th>Nama Siswa</th>\r
              <th>Bulan Tertunggak</th>\r
              <th>Total Tunggakan</th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            <tr *ngFor="let overdue of financialReport.overdueList; let i = index">\r
              <td>{{ i + 1 }}</td>\r
              <td>{{ overdue.studentId }}</td>\r
              <td><strong>{{ overdue.fullName }}</strong></td>\r
              <td><span class="badge badge-danger">{{ overdue.monthsUnpaid }} bulan</span></td>\r
              <td><strong class="text-danger">{{ formatCurrency(overdue.totalUnpaid) }}</strong></td>\r
            </tr>\r
          </tbody>\r
        </table>\r
      </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/pages/sidebar/reports/financial-report/financial-report.scss */\n.financial-report-container {\n  animation: fadeIn 0.3s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  gap: 1rem;\n}\n.loading-overlay .spinner {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-overlay p {\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  text-align: center;\n}\n.empty-state .empty-icon {\n  font-size: 4rem;\n  margin-bottom: 1rem;\n  opacity: 0.5;\n}\n.empty-state h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.empty-state p {\n  margin: 0;\n  color: #64748b;\n}\n.report-content {\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.export-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.export-actions .btn-export {\n  padding: 0.75rem 1.5rem;\n  background: #0ea5e9;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  white-space: nowrap;\n}\n.export-actions .btn-export:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.export-actions .btn-export:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.summary-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1.5rem;\n}\n.summary-grid .summary-card {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  align-items: center;\n  gap: 1.25rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  transition: all 0.2s ease;\n}\n.summary-grid .summary-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.summary-grid .summary-card .card-icon {\n  font-size: 2.5rem;\n  width: 60px;\n  height: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n}\n.summary-grid .summary-card .card-info {\n  flex: 1;\n}\n.summary-grid .summary-card .card-info h3 {\n  margin: 0 0 0.25rem 0;\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.summary-grid .summary-card .card-info p {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.summary-grid .summary-card.success .card-icon {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.summary-grid .summary-card.info .card-icon {\n  background: rgba(59, 130, 246, 0.1);\n  color: #3b82f6;\n}\n.summary-grid .summary-card.danger .card-icon {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.summary-grid .summary-card.warning .card-icon {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.charts-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));\n  gap: 1.5rem;\n}\n.chart-card {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.chart-card h3 {\n  margin: 0 0 1.5rem 0;\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.chart-card .chart-content .bar-chart {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.chart-card .chart-content .bar-chart .bar-item {\n  display: grid;\n  grid-template-columns: 120px 1fr 100px;\n  align-items: center;\n  gap: 1rem;\n}\n.chart-card .chart-content .bar-chart .bar-item .bar-label {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.chart-card .chart-content .bar-chart .bar-item .bar-wrapper {\n  background: #f8fafc;\n  border-radius: 8px;\n  height: 32px;\n  overflow: hidden;\n  position: relative;\n}\n.chart-card .chart-content .bar-chart .bar-item .bar-wrapper .bar-fill {\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding: 0 0.75rem;\n  border-radius: 8px;\n  transition: width 0.5s ease;\n}\n.chart-card .chart-content .bar-chart .bar-item .bar-wrapper .bar-fill.bar-success {\n  background:\n    linear-gradient(\n      90deg,\n      #10b981,\n      rgb(20.0597014925, 231.9402985075, 161.7313432836));\n}\n.chart-card .chart-content .bar-chart .bar-item .bar-wrapper .bar-fill.bar-warning {\n  background:\n    linear-gradient(\n      90deg,\n      #f59e0b,\n      rgb(247.0078740157, 177.4763779528, 59.9921259843));\n}\n.chart-card .chart-content .bar-chart .bar-item .bar-wrapper .bar-fill .bar-value {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: white;\n  white-space: nowrap;\n}\n.chart-card .chart-content .bar-chart .bar-item .bar-percentage {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #64748b;\n  text-align: right;\n}\n.data-table-card {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.data-table-card.danger-card {\n  border: 2px solid rgba(239, 68, 68, 0.2);\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(239, 68, 68, 0.02),\n      #ffffff);\n}\n.data-table-card .card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  padding-bottom: 1rem;\n  border-bottom: 2px solid #e2e8f0;\n}\n.data-table-card .card-header h3 {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.data-table-card .card-header small {\n  color: #10b981;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.data-table-card .table-wrapper {\n  overflow-x: auto;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n}\n.data-table-card .table-wrapper .data-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.875rem;\n}\n.data-table-card .table-wrapper .data-table thead {\n  background: #f8fafc;\n}\n.data-table-card .table-wrapper .data-table thead th {\n  padding: 1rem;\n  text-align: left;\n  font-weight: 600;\n  color: #1e293b;\n  border-bottom: 2px solid #e2e8f0;\n  white-space: nowrap;\n}\n.data-table-card .table-wrapper .data-table tbody tr {\n  border-bottom: 1px solid #e2e8f0;\n  transition: all 0.2s ease;\n}\n.data-table-card .table-wrapper .data-table tbody tr:hover {\n  background: rgba(14, 165, 233, 0.02);\n}\n.data-table-card .table-wrapper .data-table tbody tr:last-child {\n  border-bottom: none;\n}\n.data-table-card .table-wrapper .data-table tbody tr td {\n  padding: 1rem;\n  color: #1e293b;\n}\n.data-table-card .table-wrapper .data-table tbody tr td strong {\n  font-weight: 600;\n}\n.data-table-card .table-wrapper .data-table tbody tr td.text-success {\n  color: #10b981;\n}\n.data-table-card .table-wrapper .data-table tbody tr td.text-danger {\n  color: #ef4444;\n}\n.data-table-card .table-wrapper .data-table tbody tr td .badge {\n  display: inline-block;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.data-table-card .table-wrapper .data-table tbody tr td .badge.badge-success {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.data-table-card .table-wrapper .data-table tbody tr td .badge.badge-warning {\n  background: rgba(245, 158, 11, 0.1);\n  color: #f59e0b;\n}\n.data-table-card .table-wrapper .data-table tbody tr td .badge.badge-danger {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.data-table-card .table-wrapper .empty-table {\n  padding: 3rem 2rem;\n  text-align: center;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n.text-success {\n  color: #10b981 !important;\n}\n.text-danger {\n  color: #ef4444 !important;\n}\n.text-warning {\n  color: #f59e0b !important;\n}\n@media (max-width: 1024px) {\n  .charts-row {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .summary-grid {\n    grid-template-columns: 1fr;\n  }\n  .chart-card .bar-chart .bar-item {\n    grid-template-columns: 100px 1fr 80px;\n    gap: 0.5rem;\n  }\n  .chart-card .bar-chart .bar-item .bar-label {\n    font-size: 0.75rem;\n  }\n  .data-table-card {\n    padding: 1rem;\n  }\n  .data-table-card .data-table {\n    font-size: 0.75rem;\n  }\n  .data-table-card .data-table th,\n  .data-table-card .data-table td {\n    padding: 0.5rem;\n  }\n  .export-actions {\n    flex-direction: column;\n  }\n  .export-actions .btn-export {\n    width: 100%;\n  }\n}\n.table-wrapper::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n.table-wrapper::-webkit-scrollbar-track {\n  background: #f8fafc;\n  border-radius: 4px;\n}\n.table-wrapper::-webkit-scrollbar-thumb {\n  background: #e2e8f0;\n  border-radius: 4px;\n}\n.table-wrapper::-webkit-scrollbar-thumb:hover {\n  background: #64748b;\n}\n/*# sourceMappingURL=financial-report.css.map */\n"] }]
  }], () => [{ type: HttpClient }, { type: ChangeDetectorRef }], { dateRange: [{
    type: Input
  }], toast: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FinancialReport, { className: "FinancialReport", filePath: "src/app/pages/sidebar/reports/financial-report/financial-report.ts", lineNumber: 75 });
})();

// src/app/pages/sidebar/reports/reports.ts
function Reports_app_student_report_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-student-report", 26);
    \u0275\u0275listener("toast", function Reports_app_student_report_51_Template_app_student_report_toast_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onToast($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("dateRange", ctx_r1.dateRange)("currentUserRole", ctx_r1.currentRole || "");
  }
}
function Reports_app_coach_report_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-coach-report", 27);
    \u0275\u0275listener("toast", function Reports_app_coach_report_52_Template_app_coach_report_toast_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onToast($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("dateRange", ctx_r1.dateRange);
  }
}
function Reports_app_financial_report_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-financial-report", 27);
    \u0275\u0275listener("toast", function Reports_app_financial_report_53_Template_app_financial_report_toast_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onToast($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("dateRange", ctx_r1.dateRange);
  }
}
function Reports_span_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2705");
    \u0275\u0275elementEnd();
  }
}
function Reports_span_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u274C");
    \u0275\u0275elementEnd();
  }
}
function Reports_span_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2139\uFE0F");
    \u0275\u0275elementEnd();
  }
}
function Reports_span_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u26A0\uFE0F");
    \u0275\u0275elementEnd();
  }
}
var Reports = class _Reports {
  authService;
  platformId;
  // ==================== AUTH & ROLE ====================
  isBrowser;
  currentRole = null;
  isAdmin = false;
  // Active Tab
  activeTab = "student";
  // Date Range Filter (shared across all tabs)
  dateRange = {
    startDate: this.formatDateForInput(this.getFirstDayOfMonth()),
    endDate: this.formatDateForInput(this.getLastDayOfMonth())
  };
  daterange = this.setThisMonth();
  // Notification
  showNotification = false;
  notificationMessage = "";
  notificationType = "success";
  constructor(authService, platformId) {
    this.authService = authService;
    this.platformId = platformId;
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  ngOnInit() {
    console.log("\u{1F4CA} Reports container initialized");
    if (this.isBrowser) {
      const currentUser = this.authService.getUser();
      this.currentRole = currentUser?.role || null;
      this.isAdmin = this.currentRole === "admin";
      console.log("\u{1F464} Current role:", this.currentRole);
      console.log("\u{1F510} Is admin:", this.isAdmin);
    }
    if (!this.isAdmin) {
      this.activeTab = "student";
      console.log("\u2139\uFE0F Non-admin user - defaulting to student report");
    }
  }
  setToday() {
    this.dateRange = {
      startDate: this.formatDateForInput(/* @__PURE__ */ new Date()),
      endDate: this.formatDateForInput(/* @__PURE__ */ new Date())
    };
  }
  setYesterday() {
    const yesterday = /* @__PURE__ */ new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    this.dateRange = {
      startDate: this.formatDateForInput(yesterday),
      endDate: this.formatDateForInput(yesterday)
    };
  }
  ngOnDestroy() {
  }
  // ==================== TAB MANAGEMENT ====================
  /**
   * ✅ Switch tab dengan role check
   */
  switchTab(tab) {
    if (tab === "financial" && !this.isAdmin) {
      console.warn("\u26D4 Non-admin user attempted to access financial report");
      this.showToast("Anda tidak memiliki akses ke laporan keuangan", "warning");
      return;
    }
    console.log(`\u{1F4D1} Switching to ${tab} tab`);
    this.activeTab = tab;
  }
  // ==================== DATE HELPERS ====================
  getFirstDayOfMonth() {
    const today = /* @__PURE__ */ new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  }
  getLastDayOfMonth() {
    const today = /* @__PURE__ */ new Date();
    return new Date(today.getFullYear(), today.getMonth() + 1, 0);
  }
  formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  getCurrentMonth() {
    const now = /* @__PURE__ */ new Date();
    return now.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  }
  // ==================== DATE FILTER ====================
  applyDateFilter() {
    if (!this.dateRange.startDate || !this.dateRange.endDate) {
      this.showToast("Silakan pilih tanggal mulai dan akhir", "warning");
      return;
    }
    const start = new Date(this.dateRange.startDate);
    const end = new Date(this.dateRange.endDate);
    if (start > end) {
      this.showToast("Tanggal mulai tidak boleh lebih besar dari tanggal akhir", "warning");
      return;
    }
    const daysDiff = Math.floor((end.getTime() - start.getTime()) / (1e3 * 60 * 60 * 24));
    if (daysDiff > 365) {
      this.showToast("Rentang tanggal maksimal 1 tahun", "warning");
      return;
    }
    this.dateRange = __spreadValues({}, this.dateRange);
  }
  setThisMonth() {
    this.dateRange = {
      startDate: this.formatDateForInput(this.getFirstDayOfMonth()),
      endDate: this.formatDateForInput(this.getLastDayOfMonth())
    };
  }
  setLastMonth() {
    const today = /* @__PURE__ */ new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth(), 0);
    this.dateRange = {
      startDate: this.formatDateForInput(firstDay),
      endDate: this.formatDateForInput(lastDay)
    };
  }
  setThisYear() {
    const today = /* @__PURE__ */ new Date();
    this.dateRange = {
      startDate: this.formatDateForInput(new Date(today.getFullYear(), 0, 1)),
      endDate: this.formatDateForInput(new Date(today.getFullYear(), 11, 31))
    };
  }
  // ==================== NOTIFICATION (Shared) ====================
  showToast(message, type = "success") {
    this.notificationMessage = message;
    this.notificationType = type;
    this.showNotification = true;
    setTimeout(() => {
      this.hideToast();
    }, 5e3);
  }
  hideToast() {
    this.showNotification = false;
  }
  // Handle toast from child components
  onToast(event) {
    this.showToast(event.message, event.type);
  }
  static \u0275fac = function Reports_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Reports)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(PLATFORM_ID));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Reports, selectors: [["app-reports"]], decls: 66, vars: 28, consts: [[1, "reports-container"], [1, "page-header"], [1, "header-left"], [1, "filter-section"], [1, "date-range-filter"], [1, "filter-label"], [1, "date-inputs"], [1, "date-group"], ["type", "date", 3, "ngModelChange", "ngModel"], [1, "filter-actions"], [1, "btn-quick", 3, "click"], [1, "btn-apply", 3, "click"], [1, "tab-navigation"], [1, "tab-button", 3, "click"], [1, "tab-icon"], [1, "tab-label"], [1, "tab-content-wrapper"], [3, "dateRange", "currentUserRole", "toast", 4, "ngIf"], [3, "dateRange", "toast", 4, "ngIf"], [1, "toast-notification"], [1, "toast-content"], [1, "toast-icon"], [4, "ngIf"], [1, "toast-message"], [1, "toast-close", 3, "click"], [1, "toast-progress"], [3, "toast", "dateRange", "currentUserRole"], [3, "toast", "dateRange"]], template: function Reports_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
      \u0275\u0275text(4, "\u{1F4CA} Laporan");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Laporan Siswa, Pelatih, dan Keuangan");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(7, "div", 3)(8, "div", 4)(9, "div", 5)(10, "span");
      \u0275\u0275text(11, "\u{1F4C5} Periode Laporan:");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 6)(13, "div", 7)(14, "label");
      \u0275\u0275text(15, "Dari");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function Reports_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dateRange.startDate, $event) || (ctx.dateRange.startDate = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 7)(18, "label");
      \u0275\u0275text(19, "Sampai");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function Reports_Template_input_ngModelChange_20_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dateRange.endDate, $event) || (ctx.dateRange.endDate = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(21, "div", 9)(22, "button", 10);
      \u0275\u0275listener("click", function Reports_Template_button_click_22_listener() {
        return ctx.setThisMonth();
      });
      \u0275\u0275text(23, "Bulan Ini");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "button", 10);
      \u0275\u0275listener("click", function Reports_Template_button_click_24_listener() {
        return ctx.setLastMonth();
      });
      \u0275\u0275text(25, "Bulan Lalu");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "button", 10);
      \u0275\u0275listener("click", function Reports_Template_button_click_26_listener() {
        return ctx.setThisYear();
      });
      \u0275\u0275text(27, "Tahun Ini");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "button", 10);
      \u0275\u0275listener("click", function Reports_Template_button_click_28_listener() {
        return ctx.setToday();
      });
      \u0275\u0275text(29, "Hari Ini");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "button", 10);
      \u0275\u0275listener("click", function Reports_Template_button_click_30_listener() {
        return ctx.setYesterday();
      });
      \u0275\u0275text(31, "Kemarin");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "button", 11);
      \u0275\u0275listener("click", function Reports_Template_button_click_32_listener() {
        return ctx.applyDateFilter();
      });
      \u0275\u0275text(33, "\u{1F50D} Terapkan");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(34, "div", 12)(35, "button", 13);
      \u0275\u0275listener("click", function Reports_Template_button_click_35_listener() {
        return ctx.switchTab("student");
      });
      \u0275\u0275elementStart(36, "span", 14);
      \u0275\u0275text(37, "\u{1F465}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "span", 15);
      \u0275\u0275text(39, "Laporan Siswa");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "button", 13);
      \u0275\u0275listener("click", function Reports_Template_button_click_40_listener() {
        return ctx.switchTab("coach");
      });
      \u0275\u0275elementStart(41, "span", 14);
      \u0275\u0275text(42, "\u{1F3CA}\u200D\u2642\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "span", 15);
      \u0275\u0275text(44, "Laporan Pelatih");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "button", 13);
      \u0275\u0275listener("click", function Reports_Template_button_click_45_listener() {
        return ctx.switchTab("financial");
      });
      \u0275\u0275elementStart(46, "span", 14);
      \u0275\u0275text(47, "\u{1F4B0}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "span", 15);
      \u0275\u0275text(49, "Laporan Keuangan");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(50, "div", 16);
      \u0275\u0275template(51, Reports_app_student_report_51_Template, 1, 2, "app-student-report", 17)(52, Reports_app_coach_report_52_Template, 1, 1, "app-coach-report", 18)(53, Reports_app_financial_report_53_Template, 1, 1, "app-financial-report", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(54, "div", 19)(55, "div", 20)(56, "span", 21);
      \u0275\u0275template(57, Reports_span_57_Template, 2, 0, "span", 22)(58, Reports_span_58_Template, 2, 0, "span", 22)(59, Reports_span_59_Template, 2, 0, "span", 22)(60, Reports_span_60_Template, 2, 0, "span", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "span", 23);
      \u0275\u0275text(62);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "button", 24);
      \u0275\u0275listener("click", function Reports_Template_button_click_63_listener() {
        return ctx.hideToast();
      });
      \u0275\u0275text(64, "\u2715");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(65, "div", 25);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(16);
      \u0275\u0275twoWayProperty("ngModel", ctx.dateRange.startDate);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.dateRange.endDate);
      \u0275\u0275advance(15);
      \u0275\u0275classProp("active", ctx.activeTab === "student");
      \u0275\u0275advance(5);
      \u0275\u0275classProp("active", ctx.activeTab === "coach");
      \u0275\u0275advance(5);
      \u0275\u0275classProp("active", ctx.activeTab === "financial");
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.activeTab === "student");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab === "coach");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab === "financial");
      \u0275\u0275advance();
      \u0275\u0275classProp("show", ctx.showNotification)("success", ctx.notificationType === "success")("error", ctx.notificationType === "error")("info", ctx.notificationType === "info")("warning", ctx.notificationType === "warning");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.notificationType === "success");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.notificationType === "error");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.notificationType === "info");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.notificationType === "warning");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.notificationMessage);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("animate", ctx.showNotification);
    }
  }, dependencies: [
    CommonModule,
    NgIf,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    StudentReport,
    CoachReport,
    FinancialReport
  ], styles: ['\n\n.reports-container[_ngcontent-%COMP%] {\n  padding: 2rem;\n  min-height: 100vh;\n  background: #f8fafc;\n}\n@media (max-width: 768px) {\n  .reports-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 2rem;\n  gap: 1rem;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 2rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@media (max-width: 768px) {\n  .page-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n.filter-section[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .date-inputs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .date-inputs[_ngcontent-%COMP%]   .date-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  flex: 1;\n  min-width: 200px;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .date-inputs[_ngcontent-%COMP%]   .date-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #64748b;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .date-inputs[_ngcontent-%COMP%]   .date-group[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%] {\n  padding: 0.75rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  transition: all 0.2s ease;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .date-inputs[_ngcontent-%COMP%]   .date-group[_ngcontent-%COMP%]   input[type=date][_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-actions[_ngcontent-%COMP%]   .btn-quick[_ngcontent-%COMP%] {\n  padding: 0.5rem 1rem;\n  border: 2px solid #e2e8f0;\n  background: white;\n  color: #1e293b;\n  border-radius: 8px;\n  font-size: 0.875rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-actions[_ngcontent-%COMP%]   .btn-quick[_ngcontent-%COMP%]:hover {\n  border-color: #0ea5e9;\n  color: #0ea5e9;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-actions[_ngcontent-%COMP%]   .btn-apply[_ngcontent-%COMP%] {\n  padding: 0.5rem 1.5rem;\n  background: #0ea5e9;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  margin-left: auto;\n}\n.filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-actions[_ngcontent-%COMP%]   .btn-apply[_ngcontent-%COMP%]:hover {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n@media (max-width: 768px) {\n  .filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .date-inputs[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .date-inputs[_ngcontent-%COMP%]   .date-group[_ngcontent-%COMP%] {\n    min-width: 100%;\n  }\n  .filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-actions[_ngcontent-%COMP%]   .btn-quick[_ngcontent-%COMP%], \n   .filter-section[_ngcontent-%COMP%]   .date-range-filter[_ngcontent-%COMP%]   .filter-actions[_ngcontent-%COMP%]   .btn-apply[_ngcontent-%COMP%] {\n    width: 100%;\n    margin-left: 0;\n  }\n}\n.tab-navigation[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n.tab-navigation[_ngcontent-%COMP%]   .tab-button[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 180px;\n  padding: 1rem 1.5rem;\n  background: #ffffff;\n  border: 2px solid #e2e8f0;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.tab-navigation[_ngcontent-%COMP%]   .tab-button[_ngcontent-%COMP%]   .tab-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.tab-navigation[_ngcontent-%COMP%]   .tab-button[_ngcontent-%COMP%]   .tab-label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.95rem;\n  color: #1e293b;\n}\n.tab-navigation[_ngcontent-%COMP%]   .tab-button[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  border-color: #0ea5e9;\n}\n.tab-navigation[_ngcontent-%COMP%]   .tab-button.active[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n  border-color: #0ea5e9;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.tab-navigation[_ngcontent-%COMP%]   .tab-button.active[_ngcontent-%COMP%]   .tab-label[_ngcontent-%COMP%] {\n  color: white;\n}\n@media (max-width: 768px) {\n  .tab-navigation[_ngcontent-%COMP%]   .tab-button[_ngcontent-%COMP%] {\n    min-width: 100%;\n  }\n}\n.tab-content-wrapper[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toast-notification[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 2rem;\n  right: 2rem;\n  min-width: 320px;\n  max-width: 500px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  transform: translateX(calc(100% + 2rem));\n  transition: transform 0.3s ease;\n  z-index: 1100;\n  overflow: hidden;\n}\n.toast-notification.show[_ngcontent-%COMP%] {\n  transform: translateX(0);\n}\n.toast-notification.success[_ngcontent-%COMP%] {\n  border-left: 4px solid #10b981;\n}\n.toast-notification.error[_ngcontent-%COMP%] {\n  border-left: 4px solid #ef4444;\n}\n.toast-notification.info[_ngcontent-%COMP%] {\n  border-left: 4px solid #3b82f6;\n}\n.toast-notification.warning[_ngcontent-%COMP%] {\n  border-left: 4px solid #f59e0b;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.5rem;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-message[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.95rem;\n  color: #1e293b;\n  font-weight: 500;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-close[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 1.25rem;\n  color: #64748b;\n  cursor: pointer;\n  width: 28px;\n  height: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 6px;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-close[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%] {\n  height: 3px;\n  background: #e2e8f0;\n  position: relative;\n  overflow: hidden;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-progress.animate[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  width: 100%;\n  background: currentColor;\n  animation: _ngcontent-%COMP%_progress 5s linear;\n}\n.toast-notification.success[_ngcontent-%COMP%]   .toast-progress.animate[_ngcontent-%COMP%]::before {\n  background: #10b981;\n}\n.toast-notification.error[_ngcontent-%COMP%]   .toast-progress.animate[_ngcontent-%COMP%]::before {\n  background: #ef4444;\n}\n.toast-notification.info[_ngcontent-%COMP%]   .toast-progress.animate[_ngcontent-%COMP%]::before {\n  background: #3b82f6;\n}\n.toast-notification.warning[_ngcontent-%COMP%]   .toast-progress.animate[_ngcontent-%COMP%]::before {\n  background: #f59e0b;\n}\n@keyframes _ngcontent-%COMP%_progress {\n  from {\n    transform: translateX(-100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@media (max-width: 768px) {\n  .toast-notification[_ngcontent-%COMP%] {\n    top: 1rem;\n    right: 1rem;\n    left: 1rem;\n    min-width: auto;\n  }\n}\n@media print {\n  .reports-container[_ngcontent-%COMP%] {\n    padding: 0;\n    background: white;\n  }\n  .filter-section[_ngcontent-%COMP%], \n   .tab-navigation[_ngcontent-%COMP%], \n   .toast-notification[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=reports.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Reports, [{
    type: Component,
    args: [{ selector: "app-reports", standalone: true, imports: [
      CommonModule,
      FormsModule,
      StudentReport,
      CoachReport,
      FinancialReport
    ], template: `<!-- src/app/components/reports/reports.html -->\r
\r
<div class="reports-container">\r
  <!-- ==================== HEADER ==================== -->\r
  <div class="page-header">\r
    <div class="header-left">\r
      <h1>\u{1F4CA} Laporan</h1>\r
      <p>Laporan Siswa, Pelatih, dan Keuangan</p>\r
    </div>\r
  </div>\r
\r
  <!-- ==================== DATE FILTER ==================== -->\r
  <div class="filter-section">\r
    <div class="date-range-filter">\r
      <div class="filter-label">\r
        <span>\u{1F4C5} Periode Laporan:</span>\r
      </div>\r
      <div class="date-inputs">\r
        <div class="date-group">\r
          <label>Dari</label>\r
          <input type="date" [(ngModel)]="dateRange.startDate">\r
        </div>\r
        <div class="date-group">\r
          <label>Sampai</label>\r
          <input type="date" [(ngModel)]="dateRange.endDate">\r
        </div>\r
      </div>\r
      <div class="filter-actions">\r
        <button class="btn-quick" (click)="setThisMonth()">Bulan Ini</button>\r
        <button class="btn-quick" (click)="setLastMonth()">Bulan Lalu</button>\r
        <button class="btn-quick" (click)="setThisYear()">Tahun Ini</button>\r
        <button class="btn-quick" (click)="setToday()">Hari Ini</button>\r
        <button class="btn-quick" (click)="setYesterday()">Kemarin</button>\r
\r
        <button class="btn-apply" (click)="applyDateFilter()">\u{1F50D} Terapkan</button>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- ==================== TAB NAVIGATION ==================== -->\r
  <div class="tab-navigation">\r
    <button class="tab-button" [class.active]="activeTab === 'student'" (click)="switchTab('student')">\r
      <span class="tab-icon">\u{1F465}</span>\r
      <span class="tab-label">Laporan Siswa</span>\r
    </button>\r
    <button class="tab-button" [class.active]="activeTab === 'coach'" (click)="switchTab('coach')">\r
      <span class="tab-icon">\u{1F3CA}\u200D\u2642\uFE0F</span>\r
      <span class="tab-label">Laporan Pelatih</span>\r
    </button>\r
    <button class="tab-button" [class.active]="activeTab === 'financial'" (click)="switchTab('financial')">\r
      <span class="tab-icon">\u{1F4B0}</span>\r
      <span class="tab-label">Laporan Keuangan</span>\r
    </button>\r
  </div>\r
\r
  <!-- ==================== TAB CONTENT ==================== -->\r
  <div class="tab-content-wrapper">\r
\r
    <!-- Student Report Component -->\r
    <app-student-report *ngIf="activeTab === 'student'" [dateRange]="dateRange" [currentUserRole]="currentRole || ''"\r
      (toast)="onToast($event)">\r
    </app-student-report>\r
\r
    <!-- Coach Report Component -->\r
    <app-coach-report *ngIf="activeTab === 'coach'" [dateRange]="dateRange" (toast)="onToast($event)">\r
    </app-coach-report>\r
\r
    <!-- Financial Report Component -->\r
    <app-financial-report *ngIf="activeTab === 'financial'" [dateRange]="dateRange" (toast)="onToast($event)">\r
    </app-financial-report>\r
  </div>\r
</div>\r
\r
<!-- ==================== TOAST NOTIFICATION ==================== -->\r
<div class="toast-notification" [class.show]="showNotification" [class.success]="notificationType === 'success'"\r
  [class.error]="notificationType === 'error'" [class.info]="notificationType === 'info'"\r
  [class.warning]="notificationType === 'warning'">\r
  <div class="toast-content">\r
    <span class="toast-icon">\r
      <span *ngIf="notificationType === 'success'">\u2705</span>\r
      <span *ngIf="notificationType === 'error'">\u274C</span>\r
      <span *ngIf="notificationType === 'info'">\u2139\uFE0F</span>\r
      <span *ngIf="notificationType === 'warning'">\u26A0\uFE0F</span>\r
    </span>\r
    <span class="toast-message">{{ notificationMessage }}</span>\r
    <button class="toast-close" (click)="hideToast()">\u2715</button>\r
  </div>\r
  <div class="toast-progress" [class.animate]="showNotification"></div>\r
</div>`, styles: ['/* src/app/pages/sidebar/reports/reports.scss */\n.reports-container {\n  padding: 2rem;\n  min-height: 100vh;\n  background: #f8fafc;\n}\n@media (max-width: 768px) {\n  .reports-container {\n    padding: 1rem;\n  }\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 2rem;\n  gap: 1rem;\n}\n.page-header .header-left h1 {\n  margin: 0 0 0.5rem 0;\n  font-size: 2rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.page-header .header-left p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@media (max-width: 768px) {\n  .page-header {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n.filter-section {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin-bottom: 2rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.filter-section .date-range-filter {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.filter-section .date-range-filter .filter-label span {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n.filter-section .date-range-filter .date-inputs {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.filter-section .date-range-filter .date-inputs .date-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  flex: 1;\n  min-width: 200px;\n}\n.filter-section .date-range-filter .date-inputs .date-group label {\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #64748b;\n}\n.filter-section .date-range-filter .date-inputs .date-group input[type=date] {\n  padding: 0.75rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  transition: all 0.2s ease;\n}\n.filter-section .date-range-filter .date-inputs .date-group input[type=date]:focus {\n  outline: none;\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);\n}\n.filter-section .date-range-filter .filter-actions {\n  display: flex;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.filter-section .date-range-filter .filter-actions .btn-quick {\n  padding: 0.5rem 1rem;\n  border: 2px solid #e2e8f0;\n  background: white;\n  color: #1e293b;\n  border-radius: 8px;\n  font-size: 0.875rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.filter-section .date-range-filter .filter-actions .btn-quick:hover {\n  border-color: #0ea5e9;\n  color: #0ea5e9;\n}\n.filter-section .date-range-filter .filter-actions .btn-apply {\n  padding: 0.5rem 1.5rem;\n  background: #0ea5e9;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  margin-left: auto;\n}\n.filter-section .date-range-filter .filter-actions .btn-apply:hover {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n}\n@media (max-width: 768px) {\n  .filter-section .date-range-filter .date-inputs {\n    flex-direction: column;\n  }\n  .filter-section .date-range-filter .date-inputs .date-group {\n    min-width: 100%;\n  }\n  .filter-section .date-range-filter .filter-actions {\n    flex-direction: column;\n  }\n  .filter-section .date-range-filter .filter-actions .btn-quick,\n  .filter-section .date-range-filter .filter-actions .btn-apply {\n    width: 100%;\n    margin-left: 0;\n  }\n}\n.tab-navigation {\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n.tab-navigation .tab-button {\n  flex: 1;\n  min-width: 180px;\n  padding: 1rem 1.5rem;\n  background: #ffffff;\n  border: 2px solid #e2e8f0;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n}\n.tab-navigation .tab-button .tab-icon {\n  font-size: 1.5rem;\n}\n.tab-navigation .tab-button .tab-label {\n  font-weight: 600;\n  font-size: 0.95rem;\n  color: #1e293b;\n}\n.tab-navigation .tab-button:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  border-color: #0ea5e9;\n}\n.tab-navigation .tab-button.active {\n  background: #0ea5e9;\n  border-color: #0ea5e9;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.tab-navigation .tab-button.active .tab-label {\n  color: white;\n}\n@media (max-width: 768px) {\n  .tab-navigation .tab-button {\n    min-width: 100%;\n  }\n}\n.tab-content-wrapper {\n  animation: fadeIn 0.3s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toast-notification {\n  position: fixed;\n  top: 2rem;\n  right: 2rem;\n  min-width: 320px;\n  max-width: 500px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  transform: translateX(calc(100% + 2rem));\n  transition: transform 0.3s ease;\n  z-index: 1100;\n  overflow: hidden;\n}\n.toast-notification.show {\n  transform: translateX(0);\n}\n.toast-notification.success {\n  border-left: 4px solid #10b981;\n}\n.toast-notification.error {\n  border-left: 4px solid #ef4444;\n}\n.toast-notification.info {\n  border-left: 4px solid #3b82f6;\n}\n.toast-notification.warning {\n  border-left: 4px solid #f59e0b;\n}\n.toast-notification .toast-content {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.5rem;\n}\n.toast-notification .toast-content .toast-icon {\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.toast-notification .toast-content .toast-message {\n  flex: 1;\n  font-size: 0.95rem;\n  color: #1e293b;\n  font-weight: 500;\n}\n.toast-notification .toast-content .toast-close {\n  background: none;\n  border: none;\n  font-size: 1.25rem;\n  color: #64748b;\n  cursor: pointer;\n  width: 28px;\n  height: 28px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 6px;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.toast-notification .toast-content .toast-close:hover {\n  background: #f8fafc;\n  color: #1e293b;\n}\n.toast-notification .toast-progress {\n  height: 3px;\n  background: #e2e8f0;\n  position: relative;\n  overflow: hidden;\n}\n.toast-notification .toast-progress.animate::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  width: 100%;\n  background: currentColor;\n  animation: progress 5s linear;\n}\n.toast-notification.success .toast-progress.animate::before {\n  background: #10b981;\n}\n.toast-notification.error .toast-progress.animate::before {\n  background: #ef4444;\n}\n.toast-notification.info .toast-progress.animate::before {\n  background: #3b82f6;\n}\n.toast-notification.warning .toast-progress.animate::before {\n  background: #f59e0b;\n}\n@keyframes progress {\n  from {\n    transform: translateX(-100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@media (max-width: 768px) {\n  .toast-notification {\n    top: 1rem;\n    right: 1rem;\n    left: 1rem;\n    min-width: auto;\n  }\n}\n@media print {\n  .reports-container {\n    padding: 0;\n    background: white;\n  }\n  .filter-section,\n  .tab-navigation,\n  .toast-notification {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=reports.css.map */\n'] }]
  }], () => [{ type: AuthService }, { type: Object, decorators: [{
    type: Inject,
    args: [PLATFORM_ID]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Reports, { className: "Reports", filePath: "src/app/pages/sidebar/reports/reports.ts", lineNumber: 34 });
})();
export {
  Reports
};
//# sourceMappingURL=reports-VIVZVGZT.js.map
