import {
  NewsService
} from "./chunk-B6G2WDGZ.js";
import {
  require_sweetalert2_all
} from "./chunk-SKVDHAIO.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-HT2LR2DM.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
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
  ɵɵattribute,
  ɵɵclassMap,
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
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ESIZJ7JC.js";

// src/app/pages/sidebar/add-news/add-news.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
function AddNews_option_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r1 = ctx.$implicit;
    \u0275\u0275property("value", cat_r1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r1);
  }
}
function AddNews_div_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275element(1, "div", 45);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat data berita...");
    \u0275\u0275elementEnd()();
  }
}
function AddNews_section_71_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275element(1, "div", 58);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Memuat...");
    \u0275\u0275elementEnd()();
  }
}
function AddNews_section_71_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 59)(1, "td", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 60)(4, "div", 61)(5, "img", 62);
    \u0275\u0275listener("error", function AddNews_section_71_tr_21_Template_img_error_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onImageError($event));
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "td", 60)(7, "div", 63)(8, "strong", 64);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small", 65);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "td", 60)(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 60)(16, "time");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 60)(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td", 60)(22, "div", 66)(23, "button", 67);
    \u0275\u0275listener("click", function AddNews_section_71_tr_21_Template_button_click_23_listener() {
      const news_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewDetails(news_r4));
    });
    \u0275\u0275elementStart(24, "span", 41);
    \u0275\u0275text(25, "\u{1F441}\uFE0F");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 68);
    \u0275\u0275listener("click", function AddNews_section_71_tr_21_Template_button_click_26_listener() {
      const news_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openModal(news_r4));
    });
    \u0275\u0275elementStart(27, "span", 41);
    \u0275\u0275text(28, "\u270F\uFE0F");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 69);
    \u0275\u0275listener("click", function AddNews_section_71_tr_21_Template_button_click_29_listener() {
      const news_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.deleteNews(news_r4));
    });
    \u0275\u0275elementStart(30, "span", 41);
    \u0275\u0275text(31, "\u{1F5D1}\uFE0F");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const news_r4 = ctx.$implicit;
    const i_r5 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r2.currentPage - 1) * ctx_r2.itemsPerPage + i_r5 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r2.getCoverImageUrl(news_r4.coverImage), \u0275\u0275sanitizeUrl)("alt", "Cover image untuk " + news_r4.title);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.truncateText(news_r4.title, 50));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(news_r4.author);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275interpolate1("badge category-", news_r4.category.toLowerCase()));
    \u0275\u0275attribute("aria-label", "Kategori: " + news_r4.category);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", news_r4.category, " ");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("datetime", news_r4.publishDate);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatDate(news_r4.publishDate));
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275interpolate1("badge status-", news_r4.status.toLowerCase()));
    \u0275\u0275attribute("aria-label", "Status: " + news_r4.status);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", news_r4.status, " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", "Lihat detail " + news_r4.title);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", "Edit " + news_r4.title);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("aria-label", "Hapus " + news_r4.title);
  }
}
function AddNews_section_71_div_22_p_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('Tidak ada hasil untuk pencarian "', ctx_r2.searchQuery, '"');
  }
}
function AddNews_section_71_div_22_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Mulai tambahkan berita baru");
    \u0275\u0275elementEnd();
  }
}
function AddNews_section_71_div_22_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 73);
    \u0275\u0275listener("click", function AddNews_section_71_div_22_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openModal());
    });
    \u0275\u0275text(1, " Tambah Berita Pertama ");
    \u0275\u0275elementEnd();
  }
}
function AddNews_section_71_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70)(1, "div", 71);
    \u0275\u0275text(2, "\u{1F4ED}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, AddNews_section_71_div_22_p_5_Template, 2, 1, "p", 38)(6, AddNews_section_71_div_22_p_6_Template, 2, 0, "p", 38)(7, AddNews_section_71_div_22_button_7_Template, 2, 0, "button", 72);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.searchQuery ? "Tidak ada hasil" : "Tidak ada berita");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.searchQuery);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.searchQuery);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.searchQuery);
  }
}
function AddNews_section_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 46);
    \u0275\u0275template(1, AddNews_section_71_div_1_Template, 4, 0, "div", 47);
    \u0275\u0275elementStart(2, "div", 48)(3, "table", 49)(4, "thead")(5, "tr")(6, "th", 50);
    \u0275\u0275text(7, "No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 51);
    \u0275\u0275text(9, "Cover");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 52);
    \u0275\u0275text(11, "Judul");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 53);
    \u0275\u0275text(13, "Kategori");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 53);
    \u0275\u0275text(15, "Tanggal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 51);
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 54);
    \u0275\u0275text(19, "Aksi");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, AddNews_section_71_tr_21_Template, 32, 20, "tr", 55);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(22, AddNews_section_71_div_22_Template, 8, 4, "div", 56);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isLoading && !ctx_r2.showModal);
    \u0275\u0275advance(20);
    \u0275\u0275property("ngForOf", ctx_r2.getPaginatedNews())("ngForTrackBy", ctx_r2.trackByNewsId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.filteredNews.length === 0 && !ctx_r2.isLoading);
  }
}
function AddNews_nav_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 74)(1, "button", 75);
    \u0275\u0275listener("click", function AddNews_nav_72_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.changePage(ctx_r2.currentPage - 1));
    });
    \u0275\u0275elementStart(2, "span", 41);
    \u0275\u0275text(3, "\u2039");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Prev ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 76);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 77);
    \u0275\u0275listener("click", function AddNews_nav_72_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.changePage(ctx_r2.currentPage + 1));
    });
    \u0275\u0275text(8, " Next ");
    \u0275\u0275elementStart(9, "span", 41);
    \u0275\u0275text(10, "\u203A");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate3(" Halaman ", ctx_r2.currentPage, " dari ", ctx_r2.totalPages, " (", ctx_r2.filteredNews.length, " berita) ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function AddNews_div_73_div_8_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2705");
    \u0275\u0275elementEnd();
  }
}
function AddNews_div_73_div_8_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u274C");
    \u0275\u0275elementEnd();
  }
}
function AddNews_div_73_div_8_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u26A0\uFE0F");
    \u0275\u0275elementEnd();
  }
}
function AddNews_div_73_div_8_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2139\uFE0F");
    \u0275\u0275elementEnd();
  }
}
function AddNews_div_73_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 124)(1, "span", 125);
    \u0275\u0275template(2, AddNews_div_73_div_8_span_2_Template, 2, 0, "span", 38)(3, AddNews_div_73_div_8_span_3_Template, 2, 0, "span", 38)(4, AddNews_div_73_div_8_span_4_Template, 2, 0, "span", 38)(5, AddNews_div_73_div_8_span_5_Template, 2, 0, "span", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 126);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 127);
    \u0275\u0275listener("click", function AddNews_div_73_div_8_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.hideModalNotification());
    });
    \u0275\u0275elementStart(9, "span", 41);
    \u0275\u0275text(10, "\u2715");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("success", ctx_r2.modalNotificationType === "success")("error", ctx_r2.modalNotificationType === "error")("warning", ctx_r2.modalNotificationType === "warning")("info", ctx_r2.modalNotificationType === "info");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.modalNotificationType === "success");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.modalNotificationType === "error");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.modalNotificationType === "warning");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.modalNotificationType === "info");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.modalNotificationMessage);
  }
}
function AddNews_div_73_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 128);
    \u0275\u0275element(1, "div", 129);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.isEditMode ? "Mengupdate berita..." : "Menyimpan berita...");
  }
}
function AddNews_div_73_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 130);
    \u0275\u0275listener("click", function AddNews_div_73_button_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.clearImagePreview());
    });
    \u0275\u0275elementStart(1, "span", 41);
    \u0275\u0275text(2, "\u{1F5D1}\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Hapus Preview ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
  }
}
function AddNews_div_73_option_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r12 = ctx.$implicit;
    \u0275\u0275property("value", cat_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r12);
  }
}
function AddNews_div_73_span_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isEditMode ? "\u{1F4BE} Update Berita" : "\u{1F4BE} Simpan Berita", " ");
  }
}
function AddNews_div_73_span_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 131);
    \u0275\u0275element(1, "span", 132);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isEditMode ? "Mengupdate..." : "Menyimpan...", " ");
  }
}
function AddNews_div_73_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 78);
    \u0275\u0275listener("click", function AddNews_div_73_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 79);
    \u0275\u0275listener("click", function AddNews_div_73_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 80)(3, "h2", 81);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 82);
    \u0275\u0275listener("click", function AddNews_div_73_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(6, "span", 41);
    \u0275\u0275text(7, "\u2715");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(8, AddNews_div_73_div_8_Template, 11, 13, "div", 83);
    \u0275\u0275elementStart(9, "div", 84);
    \u0275\u0275template(10, AddNews_div_73_div_10_Template, 4, 1, "div", 85);
    \u0275\u0275elementStart(11, "form", 86, 0);
    \u0275\u0275listener("ngSubmit", function AddNews_div_73_Template_form_ngSubmit_11_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveNews());
    });
    \u0275\u0275elementStart(13, "section", 87)(14, "h3");
    \u0275\u0275text(15, "\u{1F5BC}\uFE0F Cover Image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 88)(17, "div", 89)(18, "img", 90);
    \u0275\u0275listener("error", function AddNews_div_73_Template_img_error_18_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onImageError($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 91)(20, "input", 92, 1);
    \u0275\u0275listener("change", function AddNews_div_73_Template_input_change_20_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onFileSelected($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 93);
    \u0275\u0275listener("click", function AddNews_div_73_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r8);
      const fileInput_r10 = \u0275\u0275reference(21);
      return \u0275\u0275resetView(fileInput_r10.click());
    });
    \u0275\u0275elementStart(23, "span", 41);
    \u0275\u0275text(24, "\u{1F4F7}");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25, " Pilih Gambar ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, AddNews_div_73_button_26_Template, 4, 1, "button", 94);
    \u0275\u0275elementStart(27, "p", 95);
    \u0275\u0275text(28, " Format: JPG, PNG, GIF, WEBP (Max 5MB) ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(29, "section", 87)(30, "h3");
    \u0275\u0275text(31, "\u{1F4DD} Informasi Dasar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 96)(33, "div", 97)(34, "label", 98);
    \u0275\u0275text(35, "ID Berita");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "input", 99);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_input_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.newsId, $event) || (ctx_r2.newsForm.newsId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "div", 97)(38, "label", 100);
    \u0275\u0275text(39, "Penulis *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "input", 101);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_input_ngModelChange_40_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.author, $event) || (ctx_r2.newsForm.author = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 96)(42, "div", 102)(43, "label", 103);
    \u0275\u0275text(44, "Judul Berita *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "input", 104);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_input_ngModelChange_45_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.title, $event) || (ctx_r2.newsForm.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 96)(47, "div", 102)(48, "label", 105);
    \u0275\u0275text(49, "Ringkasan (Excerpt) *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "textarea", 106);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_textarea_ngModelChange_50_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.excerpt, $event) || (ctx_r2.newsForm.excerpt = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "div", 96)(52, "div", 102)(53, "label", 107);
    \u0275\u0275text(54, "Konten Berita *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "textarea", 108);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_textarea_ngModelChange_55_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.content, $event) || (ctx_r2.newsForm.content = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(56, "section", 87)(57, "h3");
    \u0275\u0275text(58, "\u{1F3F7}\uFE0F Kategori & Metadata");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 96)(60, "div", 97)(61, "label", 109);
    \u0275\u0275text(62, "Kategori *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "select", 110);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_select_ngModelChange_63_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.category, $event) || (ctx_r2.newsForm.category = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(64, AddNews_div_73_option_64_Template, 2, 2, "option", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 97)(66, "label", 111);
    \u0275\u0275text(67, "Status *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "select", 112);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_select_ngModelChange_68_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.status, $event) || (ctx_r2.newsForm.status = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(69, "option", 27);
    \u0275\u0275text(70, "Draft");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "option", 28);
    \u0275\u0275text(72, "Published");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "option", 29);
    \u0275\u0275text(74, "Archived");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(75, "div", 96)(76, "div", 97)(77, "label", 113);
    \u0275\u0275text(78, "Tanggal Publikasi *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(79, "input", 114);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_input_ngModelChange_79_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.publishDate, $event) || (ctx_r2.newsForm.publishDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 97)(81, "label", 115);
    \u0275\u0275text(82, "Featured");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(83, "div", 116)(84, "input", 117);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_input_ngModelChange_84_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.featured, $event) || (ctx_r2.newsForm.featured = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "label", 115);
    \u0275\u0275text(86, "Tampilkan sebagai berita unggulan");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(87, "div", 96)(88, "div", 102)(89, "label", 118);
    \u0275\u0275text(90, "Meta Description (SEO)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "textarea", 119);
    \u0275\u0275twoWayListener("ngModelChange", function AddNews_div_73_Template_textarea_ngModelChange_91_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newsForm.metaDescription, $event) || (ctx_r2.newsForm.metaDescription = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(92, "div", 120)(93, "button", 121);
    \u0275\u0275listener("click", function AddNews_div_73_Template_button_click_93_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(94, " Batal ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(95, "button", 122);
    \u0275\u0275listener("click", function AddNews_div_73_Template_button_click_95_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveNews());
    });
    \u0275\u0275template(96, AddNews_div_73_span_96_Template, 2, 1, "span", 38)(97, AddNews_div_73_span_97_Template, 3, 1, "span", 123);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", ctx_r2.isEditMode ? "Edit berita" : "Tambah berita baru");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.isEditMode ? "\u270F\uFE0F Edit Berita" : "\u2795 Tambah Berita Baru");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.showModalNotification);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.isLoading);
    \u0275\u0275advance(8);
    \u0275\u0275property("src", ctx_r2.imagePreview || ctx_r2.getCoverImageUrl(ctx_r2.newsForm.coverImage), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r2.imagePreview);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.newsId);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.author);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.title);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.excerpt);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.content);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.category);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.categories);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.status);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(11);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.publishDate);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.featured);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newsForm.metaDescription);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isLoading);
    \u0275\u0275attribute("aria-label", ctx_r2.isEditMode ? "Update berita" : "Simpan berita");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isLoading);
  }
}
function AddNews_div_74_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 155)(1, "span", 41);
    \u0275\u0275text(2, "\u2B50");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Featured ");
    \u0275\u0275elementEnd();
  }
}
function AddNews_div_74_section_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 145)(1, "h3");
    \u0275\u0275text(2, "\u{1F50D} SEO Meta Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 156);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.selectedNews.metaDescription);
  }
}
function AddNews_div_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 133);
    \u0275\u0275listener("click", function AddNews_div_74_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDetails());
    });
    \u0275\u0275elementStart(1, "div", 134);
    \u0275\u0275listener("click", function AddNews_div_74_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 80)(3, "h2", 135);
    \u0275\u0275text(4, "\u{1F441}\uFE0F Detail Berita");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 136);
    \u0275\u0275listener("click", function AddNews_div_74_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDetails());
    });
    \u0275\u0275elementStart(6, "span", 41);
    \u0275\u0275text(7, "\u2715");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 84)(9, "article", 137)(10, "header", 138)(11, "div", 139)(12, "img", 140);
    \u0275\u0275listener("error", function AddNews_div_74_Template_img_error_12_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onImageError($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 141)(14, "h2");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 142)(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, AddNews_div_74_span_21_Template, 4, 0, "span", 143);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 65);
    \u0275\u0275text(23, " Oleh: ");
    \u0275\u0275elementStart(24, "strong");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275text(26, " | ");
    \u0275\u0275elementStart(27, "time");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(29, "div", 144)(30, "section", 145)(31, "h3");
    \u0275\u0275text(32, "\u{1F4CB} Ringkasan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "p", 146);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "section", 145)(36, "h3");
    \u0275\u0275text(37, "\u{1F4C4} Konten Lengkap");
    \u0275\u0275elementEnd();
    \u0275\u0275element(38, "div", 147);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, AddNews_div_74_section_39_Template, 5, 1, "section", 148);
    \u0275\u0275elementStart(40, "section", 145)(41, "h3");
    \u0275\u0275text(42, "\u{1F4CA} Statistik");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "div", 149)(44, "div", 150)(45, "span", 151);
    \u0275\u0275text(46, "Views");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span", 152);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 150)(50, "span", 151);
    \u0275\u0275text(51, "ID Berita");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "span", 152);
    \u0275\u0275text(53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 150)(55, "span", 151);
    \u0275\u0275text(56, "Slug");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "span", 152);
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275elementStart(59, "div", 120)(60, "button", 153);
    \u0275\u0275listener("click", function AddNews_div_74_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDetails());
    });
    \u0275\u0275text(61, " Tutup ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "button", 154);
    \u0275\u0275listener("click", function AddNews_div_74_Template_button_click_62_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.openModal(ctx_r2.selectedNews);
      return \u0275\u0275resetView(ctx_r2.closeDetails());
    });
    \u0275\u0275elementStart(63, "span", 41);
    \u0275\u0275text(64, "\u270F\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275text(65, " Edit Berita ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275property("src", ctx_r2.getCoverImageUrl(ctx_r2.selectedNews.coverImage), \u0275\u0275sanitizeUrl)("alt", "Cover image untuk " + ctx_r2.selectedNews.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.selectedNews.title);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275interpolate1("badge category-", ctx_r2.selectedNews.category.toLowerCase()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.selectedNews.category, " ");
    \u0275\u0275advance();
    \u0275\u0275classMap(\u0275\u0275interpolate1("badge status-", ctx_r2.selectedNews.status.toLowerCase()));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.selectedNews.status, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedNews.featured);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.selectedNews.author);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("datetime", ctx_r2.selectedNews.publishDate);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatDate(ctx_r2.selectedNews.publishDate));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.selectedNews.excerpt);
    \u0275\u0275advance(4);
    \u0275\u0275property("innerHTML", ctx_r2.selectedNews.content, \u0275\u0275sanitizeHtml);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedNews.metaDescription);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r2.selectedNews.views || 0);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.selectedNews.newsId);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.selectedNews.slug);
  }
}
function AddNews_span_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2705");
    \u0275\u0275elementEnd();
  }
}
function AddNews_span_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u274C");
    \u0275\u0275elementEnd();
  }
}
function AddNews_span_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2139\uFE0F");
    \u0275\u0275elementEnd();
  }
}
function AddNews_span_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u26A0\uFE0F");
    \u0275\u0275elementEnd();
  }
}
var AddNews = class _AddNews {
  newsService;
  cdr;
  // Data
  newsList = [];
  filteredNews = [];
  selectedNews = null;
  // UI States
  isLoading = false;
  isInitialLoad = true;
  showModal = false;
  isEditMode = false;
  searchQuery = "";
  filterStatus = "Semua";
  filterCategory = "Semua";
  // Notifications
  showGlobalNotification = false;
  globalNotificationMessage = "";
  globalNotificationType = "success";
  showModalNotification = false;
  modalNotificationMessage = "";
  modalNotificationType = "success";
  // Image upload
  selectedFile = null;
  imagePreview = null;
  // Pagination (lokal)
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;
  // Form
  newsForm = this.initializeForm();
  // Categories
  categories = ["Berita", "Pengumuman", "Event", "Artikel", "Tips"];
  // File constraint
  MAX_FILE_SIZE = 5 * 1024 * 1024;
  ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"];
  // RxJS
  searchSubject = new Subject();
  destroy$ = new Subject();
  constructor(newsService, cdr) {
    this.newsService = newsService;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.setupSearchDebounce();
    this.loadNews();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.searchSubject.complete();
  }
  // ===== INPUT DEBOUNCE / SEARCH =====
  setupSearchDebounce() {
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$)).subscribe((query) => {
      this.searchQuery = query;
      this.currentPage = 1;
      this.applyFilters();
    });
  }
  // ===== IMAGE UPLOAD =====
  onFileSelected(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file)
      return;
    if (!this.ALLOWED_IMAGE_TYPES.includes(file.type)) {
      this.showModalNotificationAlert("Format file tidak didukung. Gunakan JPEG, PNG, GIF, atau WEBP.", "error");
      input.value = "";
      return;
    }
    if (file.size > this.MAX_FILE_SIZE) {
      this.showModalNotificationAlert("Ukuran file terlalu besar. Maksimal 5MB.", "error");
      input.value = "";
      return;
    }
    this.selectedFile = file;
    this.createImagePreview(file);
  }
  createImagePreview(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.imagePreview = e.target?.result;
      this.cdr.markForCheck();
    };
    reader.onerror = () => {
      this.showModalNotificationAlert("Gagal membaca file gambar", "error");
    };
    reader.readAsDataURL(file);
  }
  getCoverImageUrl(imagePath) {
    if (!imagePath)
      return "assets/images/default-news.jpg";
    if (imagePath.startsWith("http") || imagePath.startsWith("data:"))
      return imagePath;
    const baseUrl = environment.apiUrl.replace("/api", "");
    const timestamp = Date.now();
    return `${baseUrl}${imagePath}?t=${timestamp}`;
  }
  onImageError(event) {
    const img = event.target;
    img.src = "assets/images/default-news.jpg";
  }
  clearImagePreview() {
    this.imagePreview = null;
    this.selectedFile = null;
    this.cdr.markForCheck();
  }
  // ===== DATA LOADING (PASTIKAN UNTUK ADMIN DASHBOARD GUNAKAN getAllNewsSimple) =====
  loadNews() {
    if (!this.showModal)
      this.isLoading = true;
    this.newsService.getAllNewsSimple().pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.isInitialLoad = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: (news) => {
        this.newsList = Array.isArray(news) ? news : [];
        this.applyFilters();
        if (this.newsList.length === 0) {
          this.showGlobalToast("Belum ada berita.", "info");
        }
      },
      error: (error) => {
        this.newsList = [];
        this.filteredNews = [];
        this.showGlobalToast("Gagal memuat data berita.", "error");
      }
    });
  }
  // ===== FILTERING =====
  filterByStatus(status) {
    if (!Array.isArray(this.newsList))
      return [];
    if (status === "Semua")
      return this.newsList;
    return this.newsList.filter((news) => news.status === status);
  }
  filterByCategory(category) {
    if (!Array.isArray(this.newsList))
      return [];
    if (category === "Semua")
      return this.newsList;
    return this.newsList.filter((news) => news.category === category);
  }
  applyFilters() {
    if (!Array.isArray(this.newsList)) {
      this.filteredNews = [];
      this.totalPages = 0;
      this.cdr.markForCheck();
      return;
    }
    let filtered = [...this.newsList];
    if (this.searchQuery?.trim()) {
      const query = this.searchQuery.toLowerCase().trim();
      filtered = filtered.filter((news) => news.title?.toLowerCase().includes(query) || news.newsId?.toLowerCase().includes(query) || news.excerpt?.toLowerCase().includes(query) || news.author?.toLowerCase().includes(query));
    }
    if (this.filterStatus && this.filterStatus !== "Semua") {
      filtered = filtered.filter((news) => news.status === this.filterStatus);
    }
    if (this.filterCategory && this.filterCategory !== "Semua") {
      filtered = filtered.filter((news) => news.category === this.filterCategory);
    }
    this.filteredNews = filtered;
    this.totalPages = Math.ceil(filtered.length / this.itemsPerPage) || 1;
    if (this.currentPage > this.totalPages)
      this.currentPage = 1;
    this.cdr.markForCheck();
  }
  onSearchChange(event) {
    const input = event.target;
    this.searchSubject.next(input.value || "");
  }
  onFilterChange() {
    this.currentPage = 1;
    this.applyFilters();
  }
  // ===== PAGINATION (LOKAL, ALL DATA) =====
  getPaginatedNews() {
    if (!Array.isArray(this.filteredNews)) {
      return [];
    }
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredNews.slice(startIndex, endIndex);
  }
  changePage(page) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: "smooth" });
      this.cdr.markForCheck();
    }
  }
  trackByNewsId(index, news) {
    return news._id || news.newsId || index.toString();
  }
  // ===== MODAL MANAGEMENT =====
  openModal(news) {
    this.isEditMode = !!news;
    if (news) {
      this.newsForm = __spreadProps(__spreadValues({}, news), {
        publishDate: this.formatDateForInput(news.publishDate)
      });
      this.imagePreview = null;
    } else {
      this.newsForm = this.initializeForm();
      this.imagePreview = null;
    }
    this.selectedFile = null;
    this.hideModalNotification();
    this.showModal = true;
    this.cdr.markForCheck();
  }
  closeModal() {
    this.showModal = false;
    this.hideModalNotification();
    this.newsForm = this.initializeForm();
    this.selectedFile = null;
    this.imagePreview = null;
    this.cdr.markForCheck();
  }
  viewDetails(news) {
    this.selectedNews = news;
    this.cdr.markForCheck();
  }
  closeDetails() {
    this.selectedNews = null;
    this.cdr.markForCheck();
  }
  // ===== CRUD =====
  saveNews() {
    this.hideModalNotification();
    if (!this.validateForm()) {
      this.showModalNotificationAlert("Mohon lengkapi semua field wajib!", "warning");
      return;
    }
    this.newsForm.slug = this.generateSlug(this.newsForm.title);
    this.isLoading = true;
    this.cdr.markForCheck();
    if (this.isEditMode && this.newsForm._id) {
      this.updateNews();
    } else {
      this.createNews();
    }
  }
  createNews() {
    this.newsService.createNews(this.newsForm).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: (createdNews) => {
        if (this.selectedFile && createdNews._id) {
          this.uploadImageAfterSave(createdNews._id, "create");
        } else {
          this.finishSave("create");
        }
      },
      error: (error) => {
        this.showModalNotificationAlert(`Gagal menambah berita: ${error?.error?.message || error.message}`, "error");
      }
    });
  }
  updateNews() {
    if (!this.newsForm._id)
      return;
    this.newsService.updateNews(this.newsForm._id, this.newsForm).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.cdr.markForCheck();
    })).subscribe({
      next: (updatedNews) => {
        if (this.selectedFile && updatedNews._id) {
          this.uploadImageAfterSave(updatedNews._id, "update");
        } else {
          this.finishSave("update");
        }
      },
      error: (error) => {
        this.showModalNotificationAlert(`Gagal update berita: ${error?.error?.message || error.message}`, "error");
      }
    });
  }
  uploadImageAfterSave(newsId, action) {
    if (!this.selectedFile) {
      this.finishSave(action);
      return;
    }
    this.newsService.uploadCoverImage(newsId, this.selectedFile).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        this.newsForm.coverImage = response?.coverImage || response?.data?.coverImage;
        this.finishSave(action);
      },
      error: (error) => {
        this.showModalNotificationAlert("Data tersimpan, namun gambar gagal diupload", "warning");
        this.finishSave(action);
      }
    });
  }
  finishSave(action) {
    const message = action === "create" ? `Berita "${this.newsForm.title}" berhasil ditambahkan!` : `Berita "${this.newsForm.title}" berhasil diupdate!`;
    this.showModalNotificationAlert(message, "success");
    this.newsService.refreshCache();
    this.loadNews();
    setTimeout(() => {
      this.closeModal();
      this.showGlobalToast(message, "success");
    }, 1200);
  }
  deleteNews(news) {
    import_sweetalert2.default.fire({
      title: "Hapus Berita?",
      html: `Yakin hapus berita <strong>${news.title}</strong>?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "\u{1F5D1}\uFE0F Ya, Hapus",
      confirmButtonColor: "#d33",
      cancelButtonText: "Batal",
      cancelButtonColor: "#6c757d",
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed && news._id) {
        this.performDelete(news);
      }
    });
  }
  performDelete(news) {
    if (!news._id)
      return;
    import_sweetalert2.default.fire({
      title: "Menghapus...",
      allowOutsideClick: false,
      didOpen: () => {
        import_sweetalert2.default.showLoading();
      }
    });
    this.newsService.deleteNews(news._id).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.loadNews();
        import_sweetalert2.default.fire({
          icon: "success",
          title: "Berhasil Dihapus!",
          text: `Berita "${news.title}" telah dihapus`,
          timer: 1500,
          showConfirmButton: false
        });
      },
      error: (error) => {
        import_sweetalert2.default.fire({
          icon: "error",
          title: "Gagal Menghapus",
          text: error?.error?.message || error.message || "Terjadi kesalahan",
          confirmButtonColor: "#667eea"
        });
      }
    });
  }
  // ===== NOTIFICATION =====
  showGlobalToast(message, type = "success") {
    this.globalNotificationMessage = message;
    this.globalNotificationType = type;
    this.showGlobalNotification = true;
    this.cdr.markForCheck();
    setTimeout(() => {
      this.hideGlobalNotification();
    }, 5e3);
  }
  hideGlobalNotification() {
    this.showGlobalNotification = false;
    this.cdr.markForCheck();
  }
  showModalNotificationAlert(message, type = "success") {
    this.modalNotificationMessage = message;
    this.modalNotificationType = type;
    this.showModalNotification = true;
    this.cdr.markForCheck();
    if (type === "success") {
      setTimeout(() => {
        this.hideModalNotification();
      }, 3e3);
    }
  }
  hideModalNotification() {
    this.showModalNotification = false;
    this.cdr.markForCheck();
  }
  // ===== UTILITIES =====
  initializeForm() {
    return {
      newsId: this.generateNewsId(),
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      coverImage: "",
      author: "Admin",
      category: "Berita",
      tags: [],
      status: "Draft",
      publishDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      views: 0,
      featured: false,
      metaDescription: "",
      metaKeywords: []
    };
  }
  validateForm() {
    return !!(this.newsForm.title?.trim() && this.newsForm.excerpt?.trim() && this.newsForm.content?.trim() && this.newsForm.author?.trim() && this.newsForm.category && this.newsForm.publishDate);
  }
  generateNewsId() {
    const prefix = "NEWS";
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1e3).toString().padStart(3, "0");
    return `${prefix}${timestamp}${random}`;
  }
  generateSlug(title) {
    return title.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }
  formatDateForInput(date) {
    if (!date)
      return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const d = new Date(date);
    if (isNaN(d.getTime()))
      return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    return d.toISOString().split("T")[0];
  }
  formatDate(date) {
    if (!date)
      return "-";
    const d = new Date(date);
    if (isNaN(d.getTime()))
      return "-";
    return d.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }
  truncateText(text, maxLength) {
    if (!text)
      return "";
    if (text.length <= maxLength)
      return text;
    return text.substring(0, maxLength) + "...";
  }
  static \u0275fac = function AddNews_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddNews)(\u0275\u0275directiveInject(NewsService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddNews, selectors: [["app-add-news"]], decls: 88, vars: 30, consts: [["newsFormElement", "ngForm"], ["fileInput", ""], [1, "news-container"], [1, "page-header"], [1, "header-left"], [1, "header-right"], ["type", "button", "aria-label", "Tambah berita baru", 1, "btn-primary", 3, "click"], ["aria-hidden", "true", 1, "icon"], ["aria-label", "Statistik berita", 1, "stats-grid"], [1, "stat-card", "draft"], ["aria-hidden", "true", 1, "stat-icon"], [1, "stat-info"], [1, "stat-card", "published"], [1, "stat-card", "archived"], [1, "stat-card", "total"], ["aria-label", "Filter dan pencarian", 1, "filter-section"], [1, "search-box"], ["for", "searchInput", 1, "sr-only"], ["aria-hidden", "true", 1, "search-icon"], ["type", "search", "id", "searchInput", "placeholder", "Cari judul berita, penulis...", "aria-label", "Cari judul berita atau penulis", 3, "input", "value"], [1, "filter-group"], ["for", "filterCategory", 1, "sr-only"], ["id", "filterCategory", "aria-label", "Filter berdasarkan kategori", 3, "ngModelChange", "change", "ngModel"], ["value", "Semua"], [3, "value", 4, "ngFor", "ngForOf"], ["for", "filterStatus", 1, "sr-only"], ["id", "filterStatus", "aria-label", "Filter berdasarkan status", 3, "ngModelChange", "change", "ngModel"], ["value", "Draft"], ["value", "Published"], ["value", "Archived"], ["class", "loading-overlay", "role", "status", "aria-live", "polite", "aria-label", "Memuat data berita", 4, "ngIf"], ["class", "table-container", "aria-label", "Daftar berita", 4, "ngIf"], ["class", "pagination", "aria-label", "Navigasi halaman", "role", "navigation", 4, "ngIf"], ["class", "modal-overlay", "role", "dialog", "aria-modal", "true", 3, "click", 4, "ngIf"], ["class", "modal-overlay", "role", "dialog", "aria-modal", "true", "aria-labelledby", "detailModalTitle", 3, "click", 4, "ngIf"], ["role", "alert", "aria-live", "polite", "aria-atomic", "true", 1, "toast-notification"], [1, "toast-content"], ["aria-hidden", "true", 1, "toast-icon"], [4, "ngIf"], [1, "toast-message"], ["type", "button", "aria-label", "Tutup notifikasi", 1, "toast-close", 3, "click"], ["aria-hidden", "true"], ["aria-hidden", "true", 1, "toast-progress"], [3, "value"], ["role", "status", "aria-live", "polite", "aria-label", "Memuat data berita", 1, "loading-overlay"], ["aria-hidden", "true", 1, "spinner"], ["aria-label", "Daftar berita", 1, "table-container"], ["class", "table-loading", "role", "status", "aria-live", "polite", 4, "ngIf"], [1, "table-wrapper"], ["role", "table", "aria-label", "Tabel berita", 1, "news-table"], ["scope", "col", 2, "width", "50px"], ["scope", "col", 2, "width", "100px"], ["scope", "col", 2, "width", "250px"], ["scope", "col", 2, "width", "120px"], ["scope", "col", 2, "width", "140px"], ["role", "row", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "empty-state", "role", "status", 4, "ngIf"], ["role", "status", "aria-live", "polite", 1, "table-loading"], ["aria-hidden", "true", 1, "small-spinner"], ["role", "row"], ["role", "cell"], [1, "news-cover"], ["loading", "lazy", "width", "80", "height", "60", 3, "error", "src", "alt"], [1, "news-info"], [1, "news-title"], [1, "news-author"], [1, "action-buttons"], ["type", "button", 1, "btn-action", "view", 3, "click"], ["type", "button", 1, "btn-action", "edit", 3, "click"], ["type", "button", 1, "btn-action", "delete", 3, "click"], ["role", "status", 1, "empty-state"], ["aria-hidden", "true", 1, "empty-icon"], ["type", "button", "class", "btn-primary", "aria-label", "Tambah berita pertama", 3, "click", 4, "ngIf"], ["type", "button", "aria-label", "Tambah berita pertama", 1, "btn-primary", 3, "click"], ["aria-label", "Navigasi halaman", "role", "navigation", 1, "pagination"], ["type", "button", "aria-label", "Halaman sebelumnya", 1, "btn-page", 3, "click", "disabled"], ["role", "status", "aria-live", "polite", 1, "page-info"], ["type", "button", "aria-label", "Halaman selanjutnya", 1, "btn-page", 3, "click", "disabled"], ["role", "dialog", "aria-modal", "true", 1, "modal-overlay", 3, "click"], [1, "modal-content", 3, "click"], [1, "modal-header"], ["id", "modalTitle"], ["type", "button", "aria-label", "Tutup modal", 1, "btn-close", 3, "click", "disabled"], ["class", "modal-notification", "role", "alert", "aria-live", "assertive", 3, "success", "error", "warning", "info", 4, "ngIf"], [1, "modal-body"], ["class", "modal-loading-overlay", "role", "status", "aria-live", "polite", 4, "ngIf"], [1, "news-form", 3, "ngSubmit"], [1, "form-section"], [1, "image-upload-container"], [1, "image-preview"], ["alt", "Preview gambar cover", 1, "preview-image", 3, "error", "src"], [1, "upload-controls"], ["type", "file", "id", "fileInput", "accept", "image/jpeg,image/jpg,image/png,image/gif,image/webp", "aria-label", "Pilih file gambar cover", 2, "display", "none", 3, "change", "disabled"], ["type", "button", "aria-label", "Pilih gambar cover", 1, "btn-upload", 3, "click", "disabled"], ["type", "button", "class", "btn-remove", "aria-label", "Hapus preview gambar", 3, "disabled", "click", 4, "ngIf"], ["aria-describedby", "fileInput", 1, "upload-hint"], [1, "form-row"], [1, "form-group"], ["for", "newsId"], ["type", "text", "id", "newsId", "name", "newsId", "readonly", "", "aria-readonly", "true", 3, "ngModelChange", "ngModel"], ["for", "author"], ["type", "text", "id", "author", "name", "author", "placeholder", "Nama penulis", "required", "", "aria-required", "true", 3, "ngModelChange", "ngModel", "disabled"], [1, "form-group", "full-width"], ["for", "title"], ["type", "text", "id", "title", "name", "title", "placeholder", "Masukkan judul berita", "required", "", "aria-required", "true", 3, "ngModelChange", "ngModel", "disabled"], ["for", "excerpt"], ["id", "excerpt", "name", "excerpt", "rows", "3", "placeholder", "Ringkasan singkat berita...", "required", "", "aria-required", "true", 3, "ngModelChange", "ngModel", "disabled"], ["for", "content"], ["id", "content", "name", "content", "rows", "8", "placeholder", "Tulis konten berita lengkap di sini...", "required", "", "aria-required", "true", 3, "ngModelChange", "ngModel", "disabled"], ["for", "category"], ["id", "category", "name", "category", "required", "", "aria-required", "true", 3, "ngModelChange", "ngModel", "disabled"], ["for", "status"], ["id", "status", "name", "status", "required", "", "aria-required", "true", 3, "ngModelChange", "ngModel", "disabled"], ["for", "publishDate"], ["type", "date", "id", "publishDate", "name", "publishDate", "required", "", "aria-required", "true", 3, "ngModelChange", "ngModel", "disabled"], ["for", "featured"], [1, "checkbox-group"], ["type", "checkbox", "id", "featured", "name", "featured", 3, "ngModelChange", "ngModel", "disabled"], ["for", "metaDescription"], ["id", "metaDescription", "name", "metaDescription", "rows", "2", "placeholder", "Deskripsi untuk SEO (opsional)", 3, "ngModelChange", "ngModel", "disabled"], [1, "modal-footer"], ["type", "button", 1, "btn-secondary", 3, "click", "disabled"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], ["class", "button-loading", 4, "ngIf"], ["role", "alert", "aria-live", "assertive", 1, "modal-notification"], ["aria-hidden", "true", 1, "notification-icon"], [1, "notification-message"], ["type", "button", "aria-label", "Tutup notifikasi", 1, "notification-close", 3, "click"], ["role", "status", "aria-live", "polite", 1, "modal-loading-overlay"], ["aria-hidden", "true", 1, "modal-spinner"], ["type", "button", "aria-label", "Hapus preview gambar", 1, "btn-remove", 3, "click", "disabled"], [1, "button-loading"], ["aria-hidden", "true", 1, "button-spinner"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "detailModalTitle", 1, "modal-overlay", 3, "click"], [1, "modal-content", "detail-modal", 3, "click"], ["id", "detailModalTitle"], ["type", "button", "aria-label", "Tutup detail", 1, "btn-close", 3, "click"], [1, "detail-content"], [1, "detail-header"], [1, "detail-cover"], [3, "error", "src", "alt"], [1, "detail-title"], [1, "news-meta"], ["class", "badge featured", 4, "ngIf"], [1, "detail-info"], [1, "detail-section"], [1, "excerpt"], [1, "content", 3, "innerHTML"], ["class", "detail-section", 4, "ngIf"], [1, "stats-row"], [1, "stat-item"], [1, "stat-label"], [1, "stat-value"], ["type", "button", 1, "btn-secondary", 3, "click"], ["type", "button", "aria-label", "Edit berita ini", 1, "btn-primary", 3, "click"], [1, "badge", "featured"], [1, "meta-desc"]], template: function AddNews_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "header", 3)(2, "div", 4)(3, "h1");
      \u0275\u0275text(4, "\u{1F4F0} Kelola Berita");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Kelola berita dan artikel Lafi Swimming Academy");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5)(8, "button", 6);
      \u0275\u0275listener("click", function AddNews_Template_button_click_8_listener() {
        return ctx.openModal();
      });
      \u0275\u0275elementStart(9, "span", 7);
      \u0275\u0275text(10, "\u2795");
      \u0275\u0275elementEnd();
      \u0275\u0275text(11, " Tambah Berita Baru ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "section", 8)(13, "div", 9)(14, "div", 10);
      \u0275\u0275text(15, "\u{1F4DD}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 11)(17, "h3");
      \u0275\u0275text(18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "p");
      \u0275\u0275text(20, "Draft");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(21, "div", 12)(22, "div", 10);
      \u0275\u0275text(23, "\u2705");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 11)(25, "h3");
      \u0275\u0275text(26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "p");
      \u0275\u0275text(28, "Published");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "div", 13)(30, "div", 10);
      \u0275\u0275text(31, "\u{1F4E6}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "div", 11)(33, "h3");
      \u0275\u0275text(34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "p");
      \u0275\u0275text(36, "Archived");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(37, "div", 14)(38, "div", 10);
      \u0275\u0275text(39, "\u{1F4CA}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div", 11)(41, "h3");
      \u0275\u0275text(42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "p");
      \u0275\u0275text(44, "Total Berita");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(45, "section", 15)(46, "div", 16)(47, "label", 17);
      \u0275\u0275text(48, "Cari berita");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "span", 18);
      \u0275\u0275text(50, "\u{1F50D}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "input", 19);
      \u0275\u0275listener("input", function AddNews_Template_input_input_51_listener($event) {
        return ctx.onSearchChange($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "div", 20)(53, "label", 21);
      \u0275\u0275text(54, "Filter kategori");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "select", 22);
      \u0275\u0275twoWayListener("ngModelChange", function AddNews_Template_select_ngModelChange_55_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filterCategory, $event) || (ctx.filterCategory = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AddNews_Template_select_change_55_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(56, "option", 23);
      \u0275\u0275text(57, "Semua Kategori");
      \u0275\u0275elementEnd();
      \u0275\u0275template(58, AddNews_option_58_Template, 2, 2, "option", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "label", 25);
      \u0275\u0275text(60, "Filter status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "select", 26);
      \u0275\u0275twoWayListener("ngModelChange", function AddNews_Template_select_ngModelChange_61_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
        return $event;
      });
      \u0275\u0275listener("change", function AddNews_Template_select_change_61_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(62, "option", 23);
      \u0275\u0275text(63, "Semua Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "option", 27);
      \u0275\u0275text(65, "Draft");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "option", 28);
      \u0275\u0275text(67, "Published");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "option", 29);
      \u0275\u0275text(69, "Archived");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(70, AddNews_div_70_Template, 4, 0, "div", 30)(71, AddNews_section_71_Template, 23, 4, "section", 31)(72, AddNews_nav_72_Template, 11, 5, "nav", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275template(73, AddNews_div_73_Template, 98, 34, "div", 33)(74, AddNews_div_74_Template, 66, 21, "div", 34);
      \u0275\u0275elementStart(75, "div", 35)(76, "div", 36)(77, "span", 37);
      \u0275\u0275template(78, AddNews_span_78_Template, 2, 0, "span", 38)(79, AddNews_span_79_Template, 2, 0, "span", 38)(80, AddNews_span_80_Template, 2, 0, "span", 38)(81, AddNews_span_81_Template, 2, 0, "span", 38);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "span", 39);
      \u0275\u0275text(83);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "button", 40);
      \u0275\u0275listener("click", function AddNews_Template_button_click_84_listener() {
        return ctx.hideGlobalNotification();
      });
      \u0275\u0275elementStart(85, "span", 41);
      \u0275\u0275text(86, "\u2715");
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(87, "div", 42);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(18);
      \u0275\u0275textInterpolate(ctx.filterByStatus("Draft").length);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.filterByStatus("Published").length);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.filterByStatus("Archived").length);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.newsList.length);
      \u0275\u0275advance(9);
      \u0275\u0275property("value", ctx.searchQuery);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterCategory);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.categories);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
      \u0275\u0275advance(9);
      \u0275\u0275property("ngIf", ctx.isInitialLoad && ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isInitialLoad);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.filteredNews.length > 0 && !ctx.isInitialLoad);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedNews);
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
      \u0275\u0275advance(4);
      \u0275\u0275classProp("animate", ctx.showGlobalNotification);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ['\n\n.news-container[_ngcontent-%COMP%] {\n  padding: 2rem;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 2rem;\n}\n.news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  margin: 0 0 0.5rem 0;\n}\n.news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #666;\n  margin: 0;\n}\n.news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  padding: 0.875rem 1.5rem;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 1rem;\n  font-weight: 600;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);\n}\n.news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);\n}\n.news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 2rem;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n  transition: all 0.3s ease;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  width: 60px;\n  height: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  margin: 0 0 0.25rem 0;\n  font-weight: 700;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #666;\n  margin: 0;\n  font-size: 0.9rem;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.draft[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ffc107 0%,\n      #ff9800 100%);\n  color: white;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.draft[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #ff9800;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.published[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  color: white;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.published[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #4caf50;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.archived[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #9e9e9e 0%,\n      #757575 100%);\n  color: white;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.archived[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #757575;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.total[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n}\n.news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%]   .stat-card.total[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n.news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 300px;\n  position: relative;\n}\n.news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  font-size: 1.2rem;\n  color: #999;\n}\n.news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.875rem 1rem 0.875rem 3rem;\n  border: 2px solid #e0e0e0;\n  border-radius: 8px;\n  font-size: 1rem;\n  transition: all 0.3s ease;\n}\n.news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #667eea;\n  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\n}\n.news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n}\n.news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  padding: 0.875rem 1rem;\n  border: 2px solid #e0e0e0;\n  border-radius: 8px;\n  font-size: 1rem;\n  background: white;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n.news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #667eea;\n}\n.news-container[_ngcontent-%COMP%]   .loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 3rem;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n}\n.news-container[_ngcontent-%COMP%]   .loading-overlay[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #667eea;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n.news-container[_ngcontent-%COMP%]   .loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  color: #666;\n  font-weight: 500;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n  overflow-x: auto;\n  position: relative;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .table-loading[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 20px;\n  right: 20px;\n  background: rgba(255, 255, 255, 0.95);\n  padding: 0.5rem 1rem;\n  border-radius: 20px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  z-index: 10;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .table-loading[_ngcontent-%COMP%]   .small-spinner[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  border: 2px solid #f3f3f3;\n  border-top: 2px solid #667eea;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .table-loading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #667eea;\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  table-layout: fixed;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 1rem 0.75rem;\n  text-align: left;\n  font-weight: 600;\n  font-size: 0.9rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  white-space: nowrap;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #f0f0f0;\n  transition: all 0.2s ease;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f8f9ff;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem 0.75rem;\n  font-size: 0.95rem;\n  vertical-align: middle;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .news-cover[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 60px;\n  border-radius: 8px;\n  object-fit: cover;\n  border: 2px solid #e0e0e0;\n  transition: transform 0.2s ease;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .news-cover[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.05);\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .news-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .news-info[_ngcontent-%COMP%]   .news-title[_ngcontent-%COMP%] {\n  color: #333;\n  font-size: 0.95rem;\n  display: block;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .news-info[_ngcontent-%COMP%]   .news-author[_ngcontent-%COMP%] {\n  color: #999;\n  font-size: 0.8rem;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.4rem 0.8rem;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  text-align: center;\n  white-space: nowrap;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.category-berita[_ngcontent-%COMP%] {\n  background: #e3f2fd;\n  color: #1976d2;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.category-pengumuman[_ngcontent-%COMP%] {\n  background: #fff3e0;\n  color: #f57c00;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.category-event[_ngcontent-%COMP%] {\n  background: #f3e5f5;\n  color: #7b1fa2;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.category-artikel[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #388e3c;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.category-tips[_ngcontent-%COMP%] {\n  background: #fce4ec;\n  color: #c2185b;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.status-draft[_ngcontent-%COMP%] {\n  background: #fff3cd;\n  color: #856404;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.status-published[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  color: white;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.status-archived[_ngcontent-%COMP%] {\n  background: #e0e0e0;\n  color: #757575;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .badge.featured[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ffc107 0%,\n      #ff9800 100%);\n  color: white;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: flex-start;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 1.1rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-action.view[_ngcontent-%COMP%] {\n  background: #e3f2fd;\n  color: #1976d2;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-action.view[_ngcontent-%COMP%]:hover {\n  background: #1976d2;\n  color: white;\n  transform: scale(1.1);\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-action.edit[_ngcontent-%COMP%] {\n  background: #fff3e0;\n  color: #f57c00;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-action.edit[_ngcontent-%COMP%]:hover {\n  background: #f57c00;\n  color: white;\n  transform: scale(1.1);\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-action.delete[_ngcontent-%COMP%] {\n  background: #ffebee;\n  color: #c62828;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn-action.delete[_ngcontent-%COMP%]:hover {\n  background: #c62828;\n  color: white;\n  transform: scale(1.1);\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 4rem 2rem;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 5rem;\n  margin-bottom: 1rem;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #333;\n  margin-bottom: 0.5rem;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #666;\n  margin-bottom: 2rem;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  padding: 0.875rem 1.5rem;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 1rem;\n  font-weight: 600;\n  transition: all 0.3s ease;\n}\n.news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);\n}\n.news-container[_ngcontent-%COMP%]   .pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n  margin-top: 2rem;\n}\n.news-container[_ngcontent-%COMP%]   .pagination[_ngcontent-%COMP%]   .btn-page[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.25rem;\n  border: 2px solid #667eea;\n  background: white;\n  color: #667eea;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: all 0.3s ease;\n}\n.news-container[_ngcontent-%COMP%]   .pagination[_ngcontent-%COMP%]   .btn-page[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #667eea;\n  color: white;\n  transform: translateY(-2px);\n}\n.news-container[_ngcontent-%COMP%]   .pagination[_ngcontent-%COMP%]   .btn-page[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.news-container[_ngcontent-%COMP%]   .pagination[_ngcontent-%COMP%]   .page-info[_ngcontent-%COMP%] {\n  color: #666;\n  font-weight: 600;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.6);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 2rem;\n  overflow-y: auto;\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  max-width: 900px;\n  width: 100%;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);\n  animation: _ngcontent-%COMP%_slideUp 0.3s ease;\n  position: relative;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(50px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content.detail-modal[_ngcontent-%COMP%] {\n  max-width: 1000px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.5rem 2rem;\n  border-bottom: 2px solid #f0f0f0;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border-radius: 16px 16px 0 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.5rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  color: white;\n  font-size: 1.5rem;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s ease;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.3);\n  transform: rotate(90deg);\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification[_ngcontent-%COMP%] {\n  margin: 1.5rem 2rem 0;\n  padding: 1rem 1.5rem;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  animation: _ngcontent-%COMP%_slideDown 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_slideDown {\n  from {\n    transform: translateY(-20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification[_ngcontent-%COMP%]   .notification-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification[_ngcontent-%COMP%]   .notification-message[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.95rem;\n  font-weight: 500;\n  line-height: 1.5;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification[_ngcontent-%COMP%]   .notification-close[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  font-size: 1.2rem;\n  cursor: pointer;\n  padding: 0.25rem 0.5rem;\n  border-radius: 4px;\n  transition: all 0.3s ease;\n  flex-shrink: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification[_ngcontent-%COMP%]   .notification-close[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.1);\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification.success[_ngcontent-%COMP%] {\n  background: #d4edda;\n  border-left: 4px solid #28a745;\n  color: #155724;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification.error[_ngcontent-%COMP%] {\n  background: #f8d7da;\n  border-left: 4px solid #dc3545;\n  color: #721c24;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification.warning[_ngcontent-%COMP%] {\n  background: #fff3cd;\n  border-left: 4px solid #ffc107;\n  color: #856404;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-notification.info[_ngcontent-%COMP%] {\n  background: #d1ecf1;\n  border-left: 4px solid #17a2b8;\n  color: #0c5460;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-loading-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(255, 255, 255, 0.95);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  z-index: 10;\n  border-radius: 16px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-loading-overlay[_ngcontent-%COMP%]   .modal-spinner[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #667eea;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  color: #667eea;\n  font-weight: 600;\n  font-size: 1.1rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 2rem;\n  position: relative;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n  padding-bottom: 2rem;\n  border-bottom: 2px solid #f0f0f0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n  margin-bottom: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #667eea;\n  margin-bottom: 1.5rem;\n  font-size: 1.2rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group.full-width[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #333;\n  font-size: 0.95rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 0.875rem;\n  border: 2px solid #e0e0e0;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-family: inherit;\n  transition: all 0.3s ease;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #667eea;\n  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[readonly][_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[readonly][_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[readonly][_ngcontent-%COMP%] {\n  background: #f5f5f5;\n  cursor: not-allowed;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled, \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:disabled, \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:disabled {\n  background: #f5f5f5;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n  min-height: 80px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .checkbox-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .checkbox-group[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  cursor: pointer;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .checkbox-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  margin: 0;\n  cursor: pointer;\n  font-weight: 500;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2rem;\n  align-items: center;\n  padding: 1.5rem;\n  background: #f8f9ff;\n  border-radius: 12px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .image-preview[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .image-preview[_ngcontent-%COMP%]   .preview-image[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 150px;\n  border-radius: 8px;\n  object-fit: cover;\n  border: 4px solid #667eea;\n  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  border: none;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  width: fit-content;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%]:disabled, \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%] {\n  background: #ffebee;\n  color: #c62828;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #c62828;\n  color: white;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .upload-hint[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #666;\n  margin: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-cover[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 300px;\n  border-radius: 12px;\n  overflow: hidden;\n  margin-bottom: 1.5rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-cover[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  font-size: 2rem;\n  color: #333;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-title[_ngcontent-%COMP%]   .news-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  margin-bottom: 1rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-header[_ngcontent-%COMP%]   .detail-title[_ngcontent-%COMP%]   .news-author[_ngcontent-%COMP%] {\n  color: #666;\n  font-size: 0.95rem;\n  margin: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n  padding: 1.5rem;\n  background: #f8f9ff;\n  border-radius: 12px;\n  border-left: 4px solid #667eea;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #667eea;\n  margin: 0 0 1rem 0;\n  font-size: 1.1rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .excerpt[_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%], \n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .meta-desc[_ngcontent-%COMP%] {\n  color: #333;\n  line-height: 1.8;\n  margin: 0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {\n  white-space: pre-wrap;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .stats-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 1rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .stats-row[_ngcontent-%COMP%]   .stat-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .stats-row[_ngcontent-%COMP%]   .stat-item[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #666;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .detail-content[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .detail-section[_ngcontent-%COMP%]   .stats-row[_ngcontent-%COMP%]   .stat-item[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  color: #333;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n  padding: 1.5rem 2rem;\n  border-top: 2px solid #f0f0f0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0.875rem 1.5rem;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-secondary[_ngcontent-%COMP%] {\n  background: white;\n  color: #666;\n  border: 2px solid #e0e0e0;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f5f5f5;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%]   .button-loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%]   .button-spinner[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 14px;\n  height: 14px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  border-top-color: white;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.toast-notification[_ngcontent-%COMP%] {\n  position: fixed;\n  top: -100px;\n  right: 20px;\n  min-width: 300px;\n  max-width: 500px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);\n  overflow: hidden;\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  z-index: 9999;\n  opacity: 0;\n  transform: translateY(-20px);\n}\n.toast-notification.show[_ngcontent-%COMP%] {\n  top: 20px;\n  opacity: 1;\n  transform: translateY(0);\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.5rem;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-message[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 0.95rem;\n  font-weight: 500;\n  color: #333;\n  line-height: 1.5;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-close[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  font-size: 1.2rem;\n  color: #999;\n  cursor: pointer;\n  padding: 0.25rem 0.5rem;\n  border-radius: 4px;\n  transition: all 0.3s ease;\n  flex-shrink: 0;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-content[_ngcontent-%COMP%]   .toast-close[_ngcontent-%COMP%]:hover {\n  background: #f0f0f0;\n  color: #666;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%] {\n  height: 4px;\n  background: rgba(0, 0, 0, 0.1);\n  position: relative;\n  overflow: hidden;\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  width: 0;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n}\n.toast-notification[_ngcontent-%COMP%]   .toast-progress.animate[_ngcontent-%COMP%]::before {\n  animation: _ngcontent-%COMP%_progress 5s linear forwards;\n}\n.toast-notification.success[_ngcontent-%COMP%] {\n  border-left: 4px solid #4caf50;\n}\n.toast-notification.success[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      90deg,\n      #4caf50 0%,\n      #81c784 100%);\n}\n.toast-notification.error[_ngcontent-%COMP%] {\n  border-left: 4px solid #f44336;\n}\n.toast-notification.error[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      90deg,\n      #f44336 0%,\n      #e57373 100%);\n}\n.toast-notification.info[_ngcontent-%COMP%] {\n  border-left: 4px solid #2196f3;\n}\n.toast-notification.info[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      90deg,\n      #2196f3 0%,\n      #64b5f6 100%);\n}\n.toast-notification.warning[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff9800;\n}\n.toast-notification.warning[_ngcontent-%COMP%]   .toast-progress[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      90deg,\n      #ff9800 0%,\n      #ffb74d 100%);\n}\n@keyframes _ngcontent-%COMP%_progress {\n  from {\n    width: 100%;\n  }\n  to {\n    width: 0%;\n  }\n}\n@media (max-width: 1200px) {\n  .news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%] {\n    min-width: 900px;\n  }\n}\n@media (max-width: 768px) {\n  .news-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 1rem;\n  }\n  .news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .news-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   .header-right[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .news-container[_ngcontent-%COMP%]   .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .search-box[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%] {\n    width: 100%;\n    flex-direction: column;\n  }\n  .news-container[_ngcontent-%COMP%]   .filter-section[_ngcontent-%COMP%]   .filter-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%] {\n    overflow-x: auto;\n    -webkit-overflow-scrolling: touch;\n  }\n  .news-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%]   .news-table[_ngcontent-%COMP%] {\n    min-width: 800px;\n  }\n  .modal-overlay[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .news-form[_ngcontent-%COMP%]   .form-section[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n  }\n  .modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%] {\n    align-items: center;\n  }\n  .modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-upload[_ngcontent-%COMP%], \n   .modal-overlay[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .image-upload-container[_ngcontent-%COMP%]   .upload-controls[_ngcontent-%COMP%]   .btn-remove[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .toast-notification[_ngcontent-%COMP%] {\n    right: 10px;\n    left: 10px;\n    min-width: auto;\n    max-width: none;\n  }\n  .toast-notification.show[_ngcontent-%COMP%] {\n    top: 10px;\n  }\n}\n/*# sourceMappingURL=add-news.css.map */'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddNews, [{
    type: Component,
    args: [{ selector: "app-add-news", standalone: true, imports: [CommonModule, FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="news-container">\r
  <!-- Header Section -->\r
  <header class="page-header">\r
    <div class="header-left">\r
      <h1>\u{1F4F0} Kelola Berita</h1>\r
      <p>Kelola berita dan artikel Lafi Swimming Academy</p>\r
    </div>\r
    <div class="header-right">\r
      <button \r
        type="button"\r
        class="btn-primary" \r
        (click)="openModal()"\r
        aria-label="Tambah berita baru">\r
        <span class="icon" aria-hidden="true">\u2795</span>\r
        Tambah Berita Baru\r
      </button>\r
    </div>\r
  </header>\r
\r
  <!-- Statistics Cards -->\r
  <section class="stats-grid" aria-label="Statistik berita">\r
    <div class="stat-card draft">\r
      <div class="stat-icon" aria-hidden="true">\u{1F4DD}</div>\r
      <div class="stat-info">\r
        <h3>{{ filterByStatus('Draft').length }}</h3>\r
        <p>Draft</p>\r
      </div>\r
    </div>\r
    <div class="stat-card published">\r
      <div class="stat-icon" aria-hidden="true">\u2705</div>\r
      <div class="stat-info">\r
        <h3>{{ filterByStatus('Published').length }}</h3>\r
        <p>Published</p>\r
      </div>\r
    </div>\r
    <div class="stat-card archived">\r
      <div class="stat-icon" aria-hidden="true">\u{1F4E6}</div>\r
      <div class="stat-info">\r
        <h3>{{ filterByStatus('Archived').length }}</h3>\r
        <p>Archived</p>\r
      </div>\r
    </div>\r
    <div class="stat-card total">\r
      <div class="stat-icon" aria-hidden="true">\u{1F4CA}</div>\r
      <div class="stat-info">\r
        <h3>{{ newsList.length }}</h3>\r
        <p>Total Berita</p>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Filter and Search Section -->\r
  <section class="filter-section" aria-label="Filter dan pencarian">\r
    <div class="search-box">\r
      <label for="searchInput" class="sr-only">Cari berita</label>\r
      <span class="search-icon" aria-hidden="true">\u{1F50D}</span>\r
      <input \r
        type="search"\r
        id="searchInput"\r
        placeholder="Cari judul berita, penulis..." \r
        [value]="searchQuery"\r
        (input)="onSearchChange($event)"\r
        aria-label="Cari judul berita atau penulis" />\r
    </div>\r
\r
    <div class="filter-group">\r
      <label for="filterCategory" class="sr-only">Filter kategori</label>\r
      <select \r
        id="filterCategory"\r
        [(ngModel)]="filterCategory" \r
        (change)="onFilterChange()"\r
        aria-label="Filter berdasarkan kategori">\r
        <option value="Semua">Semua Kategori</option>\r
        <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>\r
      </select>\r
\r
      <label for="filterStatus" class="sr-only">Filter status</label>\r
      <select \r
        id="filterStatus"\r
        [(ngModel)]="filterStatus" \r
        (change)="onFilterChange()"\r
        aria-label="Filter berdasarkan status">\r
        <option value="Semua">Semua Status</option>\r
        <option value="Draft">Draft</option>\r
        <option value="Published">Published</option>\r
        <option value="Archived">Archived</option>\r
      </select>\r
    </div>\r
  </section>\r
\r
  <!-- Loading State -->\r
  <div \r
    *ngIf="isInitialLoad && isLoading" \r
    class="loading-overlay"\r
    role="status"\r
    aria-live="polite"\r
    aria-label="Memuat data berita">\r
    <div class="spinner" aria-hidden="true"></div>\r
    <p>Memuat data berita...</p>\r
  </div>\r
\r
  <!-- News Table -->\r
  <section class="table-container" *ngIf="!isInitialLoad" aria-label="Daftar berita">\r
    <div \r
      *ngIf="isLoading && !showModal" \r
      class="table-loading"\r
      role="status"\r
      aria-live="polite">\r
      <div class="small-spinner" aria-hidden="true"></div>\r
      <span>Memuat...</span>\r
    </div>\r
\r
    <div class="table-wrapper">\r
      <table class="news-table" role="table" aria-label="Tabel berita">\r
        <thead>\r
          <tr>\r
            <th scope="col" style="width: 50px;">No</th>\r
            <th scope="col" style="width: 100px;">Cover</th>\r
            <th scope="col" style="width: 250px;">Judul</th>\r
            <th scope="col" style="width: 120px;">Kategori</th>\r
            <th scope="col" style="width: 120px;">Tanggal</th>\r
            <th scope="col" style="width: 100px;">Status</th>\r
            <th scope="col" style="width: 140px;">Aksi</th>\r
          </tr>\r
        </thead>\r
        <tbody>\r
          <tr \r
            *ngFor="let news of getPaginatedNews(); let i = index; trackBy: trackByNewsId"\r
            role="row">\r
            <td role="cell">{{ (currentPage - 1) * itemsPerPage + i + 1 }}</td>\r
            <td role="cell">\r
              <div class="news-cover">\r
                <img \r
                  [src]="getCoverImageUrl(news.coverImage)" \r
                  [alt]="'Cover image untuk ' + news.title"\r
                  (error)="onImageError($event)"\r
                  loading="lazy"\r
                  width="80"\r
                  height="60" />\r
              </div>\r
            </td>\r
            <td role="cell">\r
              <div class="news-info">\r
                <strong class="news-title">{{ truncateText(news.title, 50) }}</strong>\r
                <small class="news-author">{{ news.author }}</small>\r
              </div>\r
            </td>\r
            <td role="cell">\r
              <span \r
                class="badge category-{{ news.category.toLowerCase() }}"\r
                [attr.aria-label]="'Kategori: ' + news.category">\r
                {{ news.category }}\r
              </span>\r
            </td>\r
            <td role="cell">\r
              <time [attr.datetime]="news.publishDate">{{ formatDate(news.publishDate) }}</time>\r
            </td>\r
            <td role="cell">\r
              <span \r
                class="badge status-{{ news.status.toLowerCase() }}"\r
                [attr.aria-label]="'Status: ' + news.status">\r
                {{ news.status }}\r
              </span>\r
            </td>\r
            <td role="cell">\r
              <div class="action-buttons">\r
                <button \r
                  type="button"\r
                  class="btn-action view" \r
                  (click)="viewDetails(news)" \r
                  [attr.aria-label]="'Lihat detail ' + news.title">\r
                  <span aria-hidden="true">\u{1F441}\uFE0F</span>\r
                </button>\r
                <button \r
                  type="button"\r
                  class="btn-action edit" \r
                  (click)="openModal(news)" \r
                  [attr.aria-label]="'Edit ' + news.title">\r
                  <span aria-hidden="true">\u270F\uFE0F</span>\r
                </button>\r
                <button \r
                  type="button"\r
                  class="btn-action delete" \r
                  (click)="deleteNews(news)" \r
                  [attr.aria-label]="'Hapus ' + news.title">\r
                  <span aria-hidden="true">\u{1F5D1}\uFE0F</span>\r
                </button>\r
              </div>\r
            </td>\r
          </tr>\r
        </tbody>\r
      </table>\r
    </div>\r
\r
    <!-- Empty State -->\r
    <div \r
      *ngIf="filteredNews.length === 0 && !isLoading" \r
      class="empty-state"\r
      role="status">\r
      <div class="empty-icon" aria-hidden="true">\u{1F4ED}</div>\r
      <h3>{{ searchQuery ? 'Tidak ada hasil' : 'Tidak ada berita' }}</h3>\r
      <p *ngIf="searchQuery">Tidak ada hasil untuk pencarian "{{ searchQuery }}"</p>\r
      <p *ngIf="!searchQuery">Mulai tambahkan berita baru</p>\r
      <button \r
        *ngIf="!searchQuery"\r
        type="button"\r
        class="btn-primary" \r
        (click)="openModal()"\r
        aria-label="Tambah berita pertama">\r
        Tambah Berita Pertama\r
      </button>\r
    </div>\r
  </section>\r
\r
  <!-- Pagination -->\r
  <nav \r
    *ngIf="filteredNews.length > 0 && !isInitialLoad" \r
    class="pagination"\r
    aria-label="Navigasi halaman"\r
    role="navigation">\r
    <button \r
      type="button"\r
      class="btn-page" \r
      [disabled]="currentPage === 1" \r
      (click)="changePage(currentPage - 1)"\r
      aria-label="Halaman sebelumnya">\r
      <span aria-hidden="true">\u2039</span> Prev\r
    </button>\r
\r
    <span class="page-info" role="status" aria-live="polite">\r
      Halaman {{ currentPage }} dari {{ totalPages }} ({{ filteredNews.length }} berita)\r
    </span>\r
\r
    <button \r
      type="button"\r
      class="btn-page" \r
      [disabled]="currentPage === totalPages" \r
      (click)="changePage(currentPage + 1)"\r
      aria-label="Halaman selanjutnya">\r
      Next <span aria-hidden="true">\u203A</span>\r
    </button>\r
  </nav>\r
</div>\r
\r
<!-- Modal Form -->\r
<div \r
  *ngIf="showModal" \r
  class="modal-overlay" \r
  (click)="closeModal()"\r
  role="dialog"\r
  aria-modal="true"\r
  [attr.aria-label]="isEditMode ? 'Edit berita' : 'Tambah berita baru'">\r
  <div class="modal-content" (click)="$event.stopPropagation()">\r
    <!-- Modal Header -->\r
    <div class="modal-header">\r
      <h2 id="modalTitle">{{ isEditMode ? '\u270F\uFE0F Edit Berita' : '\u2795 Tambah Berita Baru' }}</h2>\r
      <button \r
        type="button"\r
        class="btn-close" \r
        (click)="closeModal()" \r
        [disabled]="isLoading"\r
        aria-label="Tutup modal">\r
        <span aria-hidden="true">\u2715</span>\r
      </button>\r
    </div>\r
\r
    <!-- In-Modal Notification -->\r
    <div \r
      *ngIf="showModalNotification"\r
      class="modal-notification" \r
      role="alert"\r
      aria-live="assertive"\r
      [class.success]="modalNotificationType === 'success'"\r
      [class.error]="modalNotificationType === 'error'"\r
      [class.warning]="modalNotificationType === 'warning'"\r
      [class.info]="modalNotificationType === 'info'">\r
      <span class="notification-icon" aria-hidden="true">\r
        <span *ngIf="modalNotificationType === 'success'">\u2705</span>\r
        <span *ngIf="modalNotificationType === 'error'">\u274C</span>\r
        <span *ngIf="modalNotificationType === 'warning'">\u26A0\uFE0F</span>\r
        <span *ngIf="modalNotificationType === 'info'">\u2139\uFE0F</span>\r
      </span>\r
      <span class="notification-message">{{ modalNotificationMessage }}</span>\r
      <button \r
        type="button"\r
        class="notification-close" \r
        (click)="hideModalNotification()"\r
        aria-label="Tutup notifikasi">\r
        <span aria-hidden="true">\u2715</span>\r
      </button>\r
    </div>\r
\r
    <!-- Modal Body -->\r
    <div class="modal-body">\r
      <!-- Loading Overlay -->\r
      <div \r
        *ngIf="isLoading" \r
        class="modal-loading-overlay"\r
        role="status"\r
        aria-live="polite">\r
        <div class="modal-spinner" aria-hidden="true"></div>\r
        <p>{{ isEditMode ? 'Mengupdate berita...' : 'Menyimpan berita...' }}</p>\r
      </div>\r
\r
      <form class="news-form" (ngSubmit)="saveNews()" #newsFormElement="ngForm">\r
        <!-- Cover Image Section -->\r
        <section class="form-section">\r
          <h3>\u{1F5BC}\uFE0F Cover Image</h3>\r
\r
          <div class="image-upload-container">\r
            <div class="image-preview">\r
              <img \r
                [src]="imagePreview || getCoverImageUrl(newsForm.coverImage)" \r
                alt="Preview gambar cover"\r
                class="preview-image"\r
                (error)="onImageError($event)" />\r
            </div>\r
\r
            <div class="upload-controls">\r
              <input \r
                type="file" \r
                #fileInput \r
                id="fileInput"\r
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp" \r
                (change)="onFileSelected($event)"\r
                [disabled]="isLoading"\r
                style="display: none"\r
                aria-label="Pilih file gambar cover" />\r
\r
              <button \r
                type="button"\r
                class="btn-upload" \r
                (click)="fileInput.click()"\r
                [disabled]="isLoading"\r
                aria-label="Pilih gambar cover">\r
                <span aria-hidden="true">\u{1F4F7}</span> Pilih Gambar\r
              </button>\r
\r
              <button \r
                type="button"\r
                class="btn-remove" \r
                *ngIf="imagePreview"\r
                (click)="clearImagePreview()"\r
                [disabled]="isLoading"\r
                aria-label="Hapus preview gambar">\r
                <span aria-hidden="true">\u{1F5D1}\uFE0F</span> Hapus Preview\r
              </button>\r
\r
              <p class="upload-hint" aria-describedby="fileInput">\r
                Format: JPG, PNG, GIF, WEBP (Max 5MB)\r
              </p>\r
            </div>\r
          </div>\r
        </section>\r
\r
        <!-- Basic Information -->\r
        <section class="form-section">\r
          <h3>\u{1F4DD} Informasi Dasar</h3>\r
\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label for="newsId">ID Berita</label>\r
              <input \r
                type="text"\r
                id="newsId"\r
                [(ngModel)]="newsForm.newsId" \r
                name="newsId" \r
                readonly\r
                aria-readonly="true" />\r
            </div>\r
            <div class="form-group">\r
              <label for="author">Penulis *</label>\r
              <input \r
                type="text"\r
                id="author"\r
                [(ngModel)]="newsForm.author" \r
                name="author" \r
                [disabled]="isLoading"\r
                placeholder="Nama penulis"\r
                required\r
                aria-required="true" />\r
            </div>\r
          </div>\r
\r
          <div class="form-row">\r
            <div class="form-group full-width">\r
              <label for="title">Judul Berita *</label>\r
              <input \r
                type="text"\r
                id="title"\r
                [(ngModel)]="newsForm.title" \r
                name="title" \r
                [disabled]="isLoading"\r
                placeholder="Masukkan judul berita"\r
                required\r
                aria-required="true" />\r
            </div>\r
          </div>\r
\r
          <div class="form-row">\r
            <div class="form-group full-width">\r
              <label for="excerpt">Ringkasan (Excerpt) *</label>\r
              <textarea \r
                id="excerpt"\r
                [(ngModel)]="newsForm.excerpt" \r
                name="excerpt" \r
                rows="3" \r
                [disabled]="isLoading"\r
                placeholder="Ringkasan singkat berita..."\r
                required\r
                aria-required="true"></textarea>\r
            </div>\r
          </div>\r
\r
          <div class="form-row">\r
            <div class="form-group full-width">\r
              <label for="content">Konten Berita *</label>\r
              <textarea \r
                id="content"\r
                [(ngModel)]="newsForm.content" \r
                name="content" \r
                rows="8" \r
                [disabled]="isLoading"\r
                placeholder="Tulis konten berita lengkap di sini..."\r
                required\r
                aria-required="true"></textarea>\r
            </div>\r
          </div>\r
        </section>\r
\r
        <!-- Category & Metadata -->\r
        <section class="form-section">\r
          <h3>\u{1F3F7}\uFE0F Kategori & Metadata</h3>\r
\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label for="category">Kategori *</label>\r
              <select \r
                id="category"\r
                [(ngModel)]="newsForm.category" \r
                name="category" \r
                [disabled]="isLoading"\r
                required\r
                aria-required="true">\r
                <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>\r
              </select>\r
            </div>\r
            <div class="form-group">\r
              <label for="status">Status *</label>\r
              <select \r
                id="status"\r
                [(ngModel)]="newsForm.status" \r
                name="status" \r
                [disabled]="isLoading"\r
                required\r
                aria-required="true">\r
                <option value="Draft">Draft</option>\r
                <option value="Published">Published</option>\r
                <option value="Archived">Archived</option>\r
              </select>\r
            </div>\r
          </div>\r
\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label for="publishDate">Tanggal Publikasi *</label>\r
              <input \r
                type="date"\r
                id="publishDate"\r
                [(ngModel)]="newsForm.publishDate" \r
                name="publishDate"\r
                [disabled]="isLoading"\r
                required\r
                aria-required="true" />\r
            </div>\r
            <div class="form-group">\r
              <label for="featured">Featured</label>\r
              <div class="checkbox-group">\r
                <input \r
                  type="checkbox"\r
                  id="featured"\r
                  [(ngModel)]="newsForm.featured" \r
                  name="featured"\r
                  [disabled]="isLoading" />\r
                <label for="featured">Tampilkan sebagai berita unggulan</label>\r
              </div>\r
            </div>\r
          </div>\r
\r
          <div class="form-row">\r
            <div class="form-group full-width">\r
              <label for="metaDescription">Meta Description (SEO)</label>\r
              <textarea \r
                id="metaDescription"\r
                [(ngModel)]="newsForm.metaDescription" \r
                name="metaDescription"\r
                rows="2"\r
                [disabled]="isLoading"\r
                placeholder="Deskripsi untuk SEO (opsional)"></textarea>\r
            </div>\r
          </div>\r
        </section>\r
      </form>\r
    </div>\r
\r
    <!-- Modal Footer -->\r
    <div class="modal-footer">\r
      <button \r
        type="button"\r
        class="btn-secondary" \r
        (click)="closeModal()" \r
        [disabled]="isLoading">\r
        Batal\r
      </button>\r
      <button \r
        type="button"\r
        class="btn-primary" \r
        (click)="saveNews()"\r
        [disabled]="isLoading"\r
        [attr.aria-label]="isEditMode ? 'Update berita' : 'Simpan berita'">\r
        <span *ngIf="!isLoading">\r
          {{ isEditMode ? '\u{1F4BE} Update Berita' : '\u{1F4BE} Simpan Berita' }}\r
        </span>\r
        <span *ngIf="isLoading" class="button-loading">\r
          <span class="button-spinner" aria-hidden="true"></span>\r
          {{ isEditMode ? 'Mengupdate...' : 'Menyimpan...' }}\r
        </span>\r
      </button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- Detail Modal -->\r
<div \r
  *ngIf="selectedNews" \r
  class="modal-overlay" \r
  (click)="closeDetails()"\r
  role="dialog"\r
  aria-modal="true"\r
  aria-labelledby="detailModalTitle">\r
  <div class="modal-content detail-modal" (click)="$event.stopPropagation()">\r
    <div class="modal-header">\r
      <h2 id="detailModalTitle">\u{1F441}\uFE0F Detail Berita</h2>\r
      <button \r
        type="button"\r
        class="btn-close" \r
        (click)="closeDetails()"\r
        aria-label="Tutup detail">\r
        <span aria-hidden="true">\u2715</span>\r
      </button>\r
    </div>\r
\r
    <div class="modal-body">\r
      <article class="detail-content">\r
        <header class="detail-header">\r
          <div class="detail-cover">\r
            <img \r
              [src]="getCoverImageUrl(selectedNews.coverImage)" \r
              [alt]="'Cover image untuk ' + selectedNews.title"\r
              (error)="onImageError($event)" />\r
          </div>\r
          <div class="detail-title">\r
            <h2>{{ selectedNews.title }}</h2>\r
            <p class="news-meta">\r
              <span class="badge category-{{ selectedNews.category.toLowerCase() }}">\r
                {{ selectedNews.category }}\r
              </span>\r
              <span class="badge status-{{ selectedNews.status.toLowerCase() }}">\r
                {{ selectedNews.status }}\r
              </span>\r
              <span *ngIf="selectedNews.featured" class="badge featured">\r
                <span aria-hidden="true">\u2B50</span> Featured\r
              </span>\r
            </p>\r
            <p class="news-author">\r
              Oleh: <strong>{{ selectedNews.author }}</strong> | \r
              <time [attr.datetime]="selectedNews.publishDate">{{ formatDate(selectedNews.publishDate) }}</time>\r
            </p>\r
          </div>\r
        </header>\r
\r
        <div class="detail-info">\r
          <section class="detail-section">\r
            <h3>\u{1F4CB} Ringkasan</h3>\r
            <p class="excerpt">{{ selectedNews.excerpt }}</p>\r
          </section>\r
\r
          <section class="detail-section">\r
            <h3>\u{1F4C4} Konten Lengkap</h3>\r
            <div class="content" [innerHTML]="selectedNews.content"></div>\r
          </section>\r
\r
          <section class="detail-section" *ngIf="selectedNews.metaDescription">\r
            <h3>\u{1F50D} SEO Meta Description</h3>\r
            <p class="meta-desc">{{ selectedNews.metaDescription }}</p>\r
          </section>\r
\r
          <section class="detail-section">\r
            <h3>\u{1F4CA} Statistik</h3>\r
            <div class="stats-row">\r
              <div class="stat-item">\r
                <span class="stat-label">Views</span>\r
                <span class="stat-value">{{ selectedNews.views || 0 }}</span>\r
              </div>\r
              <div class="stat-item">\r
                <span class="stat-label">ID Berita</span>\r
                <span class="stat-value">{{ selectedNews.newsId }}</span>\r
              </div>\r
              <div class="stat-item">\r
                <span class="stat-label">Slug</span>\r
                <span class="stat-value">{{ selectedNews.slug }}</span>\r
              </div>\r
            </div>\r
          </section>\r
        </div>\r
      </article>\r
    </div>\r
\r
    <div class="modal-footer">\r
      <button \r
        type="button"\r
        class="btn-secondary" \r
        (click)="closeDetails()">\r
        Tutup\r
      </button>\r
      <button \r
        type="button"\r
        class="btn-primary" \r
        (click)="openModal(selectedNews); closeDetails()"\r
        aria-label="Edit berita ini">\r
        <span aria-hidden="true">\u270F\uFE0F</span> Edit Berita\r
      </button>\r
    </div>\r
  </div>\r
</div>\r
\r
<!-- Toast Notification -->\r
<div \r
  class="toast-notification" \r
  role="alert"\r
  aria-live="polite"\r
  aria-atomic="true"\r
  [class.show]="showGlobalNotification" \r
  [class.success]="globalNotificationType === 'success'"\r
  [class.error]="globalNotificationType === 'error'" \r
  [class.info]="globalNotificationType === 'info'"\r
  [class.warning]="globalNotificationType === 'warning'">\r
  <div class="toast-content">\r
    <span class="toast-icon" aria-hidden="true">\r
      <span *ngIf="globalNotificationType === 'success'">\u2705</span>\r
      <span *ngIf="globalNotificationType === 'error'">\u274C</span>\r
      <span *ngIf="globalNotificationType === 'info'">\u2139\uFE0F</span>\r
      <span *ngIf="globalNotificationType === 'warning'">\u26A0\uFE0F</span>\r
    </span>\r
    <span class="toast-message">{{ globalNotificationMessage }}</span>\r
    <button \r
      type="button"\r
      class="toast-close" \r
      (click)="hideGlobalNotification()"\r
      aria-label="Tutup notifikasi">\r
      <span aria-hidden="true">\u2715</span>\r
    </button>\r
  </div>\r
  <div class="toast-progress" [class.animate]="showGlobalNotification" aria-hidden="true"></div>\r
</div>\r
`, styles: ['/* src/app/pages/sidebar/add-news/add-news.scss */\n.news-container {\n  padding: 2rem;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.news-container .page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 2rem;\n}\n.news-container .page-header .header-left h1 {\n  font-size: 2rem;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  margin: 0 0 0.5rem 0;\n}\n.news-container .page-header .header-left p {\n  color: #666;\n  margin: 0;\n}\n.news-container .page-header .header-right .btn-primary {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  padding: 0.875rem 1.5rem;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 1rem;\n  font-weight: 600;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);\n}\n.news-container .page-header .header-right .btn-primary:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);\n}\n.news-container .page-header .header-right .btn-primary .icon {\n  font-size: 1.2rem;\n}\n.news-container .stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 2rem;\n}\n.news-container .stats-grid .stat-card {\n  background: white;\n  border-radius: 12px;\n  padding: 1.5rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n  transition: all 0.3s ease;\n}\n.news-container .stats-grid .stat-card:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);\n}\n.news-container .stats-grid .stat-card .stat-icon {\n  font-size: 2.5rem;\n  width: 60px;\n  height: 60px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n}\n.news-container .stats-grid .stat-card .stat-info h3 {\n  font-size: 2rem;\n  margin: 0 0 0.25rem 0;\n  font-weight: 700;\n}\n.news-container .stats-grid .stat-card .stat-info p {\n  color: #666;\n  margin: 0;\n  font-size: 0.9rem;\n}\n.news-container .stats-grid .stat-card.draft .stat-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #ffc107 0%,\n      #ff9800 100%);\n  color: white;\n}\n.news-container .stats-grid .stat-card.draft .stat-info h3 {\n  color: #ff9800;\n}\n.news-container .stats-grid .stat-card.published .stat-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  color: white;\n}\n.news-container .stats-grid .stat-card.published .stat-info h3 {\n  color: #4caf50;\n}\n.news-container .stats-grid .stat-card.archived .stat-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #9e9e9e 0%,\n      #757575 100%);\n  color: white;\n}\n.news-container .stats-grid .stat-card.archived .stat-info h3 {\n  color: #757575;\n}\n.news-container .stats-grid .stat-card.total .stat-icon {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n}\n.news-container .stats-grid .stat-card.total .stat-info h3 {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.news-container .filter-section {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n.news-container .filter-section .search-box {\n  flex: 1;\n  min-width: 300px;\n  position: relative;\n}\n.news-container .filter-section .search-box .search-icon {\n  position: absolute;\n  left: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  font-size: 1.2rem;\n  color: #999;\n}\n.news-container .filter-section .search-box input {\n  width: 100%;\n  padding: 0.875rem 1rem 0.875rem 3rem;\n  border: 2px solid #e0e0e0;\n  border-radius: 8px;\n  font-size: 1rem;\n  transition: all 0.3s ease;\n}\n.news-container .filter-section .search-box input:focus {\n  outline: none;\n  border-color: #667eea;\n  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\n}\n.news-container .filter-section .filter-group {\n  display: flex;\n  gap: 1rem;\n}\n.news-container .filter-section .filter-group select {\n  padding: 0.875rem 1rem;\n  border: 2px solid #e0e0e0;\n  border-radius: 8px;\n  font-size: 1rem;\n  background: white;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n.news-container .filter-section .filter-group select:focus {\n  outline: none;\n  border-color: #667eea;\n}\n.news-container .loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 3rem;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n}\n.news-container .loading-overlay .spinner {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #667eea;\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n}\n.news-container .loading-overlay p {\n  margin-top: 1rem;\n  color: #666;\n  font-weight: 500;\n}\n@keyframes spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.news-container .table-container {\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n  overflow-x: auto;\n  position: relative;\n}\n.news-container .table-container .table-loading {\n  position: absolute;\n  top: 20px;\n  right: 20px;\n  background: rgba(255, 255, 255, 0.95);\n  padding: 0.5rem 1rem;\n  border-radius: 20px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  z-index: 10;\n}\n.news-container .table-container .table-loading .small-spinner {\n  width: 16px;\n  height: 16px;\n  border: 2px solid #f3f3f3;\n  border-top: 2px solid #667eea;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.news-container .table-container .table-loading span {\n  color: #667eea;\n  font-size: 0.9rem;\n  font-weight: 600;\n}\n.news-container .table-container .news-table {\n  width: 100%;\n  border-collapse: collapse;\n  table-layout: fixed;\n}\n.news-container .table-container .news-table thead {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n}\n.news-container .table-container .news-table thead th {\n  padding: 1rem 0.75rem;\n  text-align: left;\n  font-weight: 600;\n  font-size: 0.9rem;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  white-space: nowrap;\n}\n.news-container .table-container .news-table tbody tr {\n  border-bottom: 1px solid #f0f0f0;\n  transition: all 0.2s ease;\n}\n.news-container .table-container .news-table tbody tr:hover {\n  background: #f8f9ff;\n}\n.news-container .table-container .news-table tbody tr td {\n  padding: 1rem 0.75rem;\n  font-size: 0.95rem;\n  vertical-align: middle;\n}\n.news-container .table-container .news-table tbody tr td .news-cover img {\n  width: 80px;\n  height: 60px;\n  border-radius: 8px;\n  object-fit: cover;\n  border: 2px solid #e0e0e0;\n  transition: transform 0.2s ease;\n}\n.news-container .table-container .news-table tbody tr td .news-cover img:hover {\n  transform: scale(1.05);\n}\n.news-container .table-container .news-table tbody tr td .news-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.news-container .table-container .news-table tbody tr td .news-info .news-title {\n  color: #333;\n  font-size: 0.95rem;\n  display: block;\n}\n.news-container .table-container .news-table tbody tr td .news-info .news-author {\n  color: #999;\n  font-size: 0.8rem;\n}\n.news-container .table-container .news-table tbody tr td .badge {\n  display: inline-block;\n  padding: 0.4rem 0.8rem;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  text-align: center;\n  white-space: nowrap;\n}\n.news-container .table-container .news-table tbody tr td .badge.category-berita {\n  background: #e3f2fd;\n  color: #1976d2;\n}\n.news-container .table-container .news-table tbody tr td .badge.category-pengumuman {\n  background: #fff3e0;\n  color: #f57c00;\n}\n.news-container .table-container .news-table tbody tr td .badge.category-event {\n  background: #f3e5f5;\n  color: #7b1fa2;\n}\n.news-container .table-container .news-table tbody tr td .badge.category-artikel {\n  background: #e8f5e9;\n  color: #388e3c;\n}\n.news-container .table-container .news-table tbody tr td .badge.category-tips {\n  background: #fce4ec;\n  color: #c2185b;\n}\n.news-container .table-container .news-table tbody tr td .badge.status-draft {\n  background: #fff3cd;\n  color: #856404;\n}\n.news-container .table-container .news-table tbody tr td .badge.status-published {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  color: white;\n}\n.news-container .table-container .news-table tbody tr td .badge.status-archived {\n  background: #e0e0e0;\n  color: #757575;\n}\n.news-container .table-container .news-table tbody tr td .badge.featured {\n  background:\n    linear-gradient(\n      135deg,\n      #ffc107 0%,\n      #ff9800 100%);\n  color: white;\n}\n.news-container .table-container .news-table tbody tr td .action-buttons {\n  display: flex;\n  gap: 0.5rem;\n  justify-content: flex-start;\n}\n.news-container .table-container .news-table tbody tr td .action-buttons .btn-action {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 1.1rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n}\n.news-container .table-container .news-table tbody tr td .action-buttons .btn-action.view {\n  background: #e3f2fd;\n  color: #1976d2;\n}\n.news-container .table-container .news-table tbody tr td .action-buttons .btn-action.view:hover {\n  background: #1976d2;\n  color: white;\n  transform: scale(1.1);\n}\n.news-container .table-container .news-table tbody tr td .action-buttons .btn-action.edit {\n  background: #fff3e0;\n  color: #f57c00;\n}\n.news-container .table-container .news-table tbody tr td .action-buttons .btn-action.edit:hover {\n  background: #f57c00;\n  color: white;\n  transform: scale(1.1);\n}\n.news-container .table-container .news-table tbody tr td .action-buttons .btn-action.delete {\n  background: #ffebee;\n  color: #c62828;\n}\n.news-container .table-container .news-table tbody tr td .action-buttons .btn-action.delete:hover {\n  background: #c62828;\n  color: white;\n  transform: scale(1.1);\n}\n.news-container .table-container .empty-state {\n  text-align: center;\n  padding: 4rem 2rem;\n}\n.news-container .table-container .empty-state .empty-icon {\n  font-size: 5rem;\n  margin-bottom: 1rem;\n}\n.news-container .table-container .empty-state h3 {\n  color: #333;\n  margin-bottom: 0.5rem;\n}\n.news-container .table-container .empty-state p {\n  color: #666;\n  margin-bottom: 2rem;\n}\n.news-container .table-container .empty-state .btn-primary {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  padding: 0.875rem 1.5rem;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 1rem;\n  font-weight: 600;\n  transition: all 0.3s ease;\n}\n.news-container .table-container .empty-state .btn-primary:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);\n}\n.news-container .pagination {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n  margin-top: 2rem;\n}\n.news-container .pagination .btn-page {\n  padding: 0.75rem 1.25rem;\n  border: 2px solid #667eea;\n  background: white;\n  color: #667eea;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: all 0.3s ease;\n}\n.news-container .pagination .btn-page:hover:not(:disabled) {\n  background: #667eea;\n  color: white;\n  transform: translateY(-2px);\n}\n.news-container .pagination .btn-page:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.news-container .pagination .page-info {\n  color: #666;\n  font-weight: 600;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.6);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 2rem;\n  overflow-y: auto;\n  animation: fadeIn 0.3s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-overlay .modal-content {\n  background: white;\n  border-radius: 16px;\n  max-width: 900px;\n  width: 100%;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);\n  animation: slideUp 0.3s ease;\n  position: relative;\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(50px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.modal-overlay .modal-content.detail-modal {\n  max-width: 1000px;\n}\n.modal-overlay .modal-content .modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.5rem 2rem;\n  border-bottom: 2px solid #f0f0f0;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border-radius: 16px 16px 0 0;\n}\n.modal-overlay .modal-content .modal-header h2 {\n  margin: 0;\n  font-size: 1.5rem;\n}\n.modal-overlay .modal-content .modal-header .btn-close {\n  background: rgba(255, 255, 255, 0.2);\n  border: none;\n  color: white;\n  font-size: 1.5rem;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s ease;\n}\n.modal-overlay .modal-content .modal-header .btn-close:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.3);\n  transform: rotate(90deg);\n}\n.modal-overlay .modal-content .modal-header .btn-close:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.modal-overlay .modal-content .modal-notification {\n  margin: 1.5rem 2rem 0;\n  padding: 1rem 1.5rem;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  animation: slideDown 0.3s ease;\n}\n@keyframes slideDown {\n  from {\n    transform: translateY(-20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.modal-overlay .modal-content .modal-notification .notification-icon {\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.modal-overlay .modal-content .modal-notification .notification-message {\n  flex: 1;\n  font-size: 0.95rem;\n  font-weight: 500;\n  line-height: 1.5;\n}\n.modal-overlay .modal-content .modal-notification .notification-close {\n  background: transparent;\n  border: none;\n  font-size: 1.2rem;\n  cursor: pointer;\n  padding: 0.25rem 0.5rem;\n  border-radius: 4px;\n  transition: all 0.3s ease;\n  flex-shrink: 0;\n}\n.modal-overlay .modal-content .modal-notification .notification-close:hover {\n  background: rgba(0, 0, 0, 0.1);\n}\n.modal-overlay .modal-content .modal-notification.success {\n  background: #d4edda;\n  border-left: 4px solid #28a745;\n  color: #155724;\n}\n.modal-overlay .modal-content .modal-notification.error {\n  background: #f8d7da;\n  border-left: 4px solid #dc3545;\n  color: #721c24;\n}\n.modal-overlay .modal-content .modal-notification.warning {\n  background: #fff3cd;\n  border-left: 4px solid #ffc107;\n  color: #856404;\n}\n.modal-overlay .modal-content .modal-notification.info {\n  background: #d1ecf1;\n  border-left: 4px solid #17a2b8;\n  color: #0c5460;\n}\n.modal-overlay .modal-content .modal-loading-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(255, 255, 255, 0.95);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  z-index: 10;\n  border-radius: 16px;\n}\n.modal-overlay .modal-content .modal-loading-overlay .modal-spinner {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #667eea;\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n}\n.modal-overlay .modal-content .modal-loading-overlay p {\n  margin-top: 1rem;\n  color: #667eea;\n  font-weight: 600;\n  font-size: 1.1rem;\n}\n.modal-overlay .modal-content .modal-body {\n  padding: 2rem;\n  position: relative;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section {\n  margin-bottom: 2rem;\n  padding-bottom: 2rem;\n  border-bottom: 2px solid #f0f0f0;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section:last-child {\n  border-bottom: none;\n  margin-bottom: 0;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section h3 {\n  color: #667eea;\n  margin-bottom: 1.5rem;\n  font-size: 1.2rem;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 1.5rem;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row:last-child {\n  margin-bottom: 0;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group.full-width {\n  grid-column: 1/-1;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group label {\n  font-weight: 600;\n  color: #333;\n  font-size: 0.95rem;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group input,\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group select,\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group textarea {\n  padding: 0.875rem;\n  border: 2px solid #e0e0e0;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-family: inherit;\n  transition: all 0.3s ease;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group input:focus,\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group select:focus,\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group textarea:focus {\n  outline: none;\n  border-color: #667eea;\n  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group input[readonly],\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group select[readonly],\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group textarea[readonly] {\n  background: #f5f5f5;\n  cursor: not-allowed;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group input:disabled,\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group select:disabled,\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group textarea:disabled {\n  background: #f5f5f5;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group textarea {\n  resize: vertical;\n  min-height: 80px;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group .checkbox-group {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group .checkbox-group input[type=checkbox] {\n  width: 20px;\n  height: 20px;\n  cursor: pointer;\n}\n.modal-overlay .modal-content .modal-body .news-form .form-section .form-row .form-group .checkbox-group label {\n  margin: 0;\n  cursor: pointer;\n  font-weight: 500;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container {\n  display: flex;\n  gap: 2rem;\n  align-items: center;\n  padding: 1.5rem;\n  background: #f8f9ff;\n  border-radius: 12px;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .image-preview {\n  flex-shrink: 0;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .image-preview .preview-image {\n  width: 200px;\n  height: 150px;\n  border-radius: 8px;\n  object-fit: cover;\n  border: 4px solid #667eea;\n  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .btn-upload,\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .btn-remove {\n  padding: 0.75rem 1.5rem;\n  border: none;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  width: fit-content;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .btn-upload:disabled,\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .btn-remove:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .btn-upload {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .btn-upload:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .btn-remove {\n  background: #ffebee;\n  color: #c62828;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .btn-remove:hover:not(:disabled) {\n  background: #c62828;\n  color: white;\n}\n.modal-overlay .modal-content .modal-body .news-form .image-upload-container .upload-controls .upload-hint {\n  font-size: 0.85rem;\n  color: #666;\n  margin: 0;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-header {\n  margin-bottom: 2rem;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-header .detail-cover {\n  width: 100%;\n  height: 300px;\n  border-radius: 12px;\n  overflow: hidden;\n  margin-bottom: 1.5rem;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-header .detail-cover img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-header .detail-title h2 {\n  margin: 0 0 1rem 0;\n  font-size: 2rem;\n  color: #333;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-header .detail-title .news-meta {\n  display: flex;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  margin-bottom: 1rem;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-header .detail-title .news-author {\n  color: #666;\n  font-size: 0.95rem;\n  margin: 0;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section {\n  margin-bottom: 2rem;\n  padding: 1.5rem;\n  background: #f8f9ff;\n  border-radius: 12px;\n  border-left: 4px solid #667eea;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section:last-child {\n  margin-bottom: 0;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section h3 {\n  color: #667eea;\n  margin: 0 0 1rem 0;\n  font-size: 1.1rem;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section .excerpt,\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section .content,\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section .meta-desc {\n  color: #333;\n  line-height: 1.8;\n  margin: 0;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section .content {\n  white-space: pre-wrap;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section .stats-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 1rem;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section .stats-row .stat-item {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section .stats-row .stat-item .stat-label {\n  font-size: 0.85rem;\n  color: #666;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.modal-overlay .modal-content .modal-body .detail-content .detail-info .detail-section .stats-row .stat-item .stat-value {\n  color: #333;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.modal-overlay .modal-content .modal-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n  padding: 1.5rem 2rem;\n  border-top: 2px solid #f0f0f0;\n}\n.modal-overlay .modal-content .modal-footer button {\n  padding: 0.875rem 1.5rem;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.modal-overlay .modal-content .modal-footer button:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.modal-overlay .modal-content .modal-footer button.btn-secondary {\n  background: white;\n  color: #666;\n  border: 2px solid #e0e0e0;\n}\n.modal-overlay .modal-content .modal-footer button.btn-secondary:hover:not(:disabled) {\n  background: #f5f5f5;\n}\n.modal-overlay .modal-content .modal-footer button.btn-primary {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);\n}\n.modal-overlay .modal-content .modal-footer button.btn-primary:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);\n}\n.modal-overlay .modal-content .modal-footer button.btn-primary .button-loading {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.modal-overlay .modal-content .modal-footer button.btn-primary .button-spinner {\n  display: inline-block;\n  width: 14px;\n  height: 14px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  border-top-color: white;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.toast-notification {\n  position: fixed;\n  top: -100px;\n  right: 20px;\n  min-width: 300px;\n  max-width: 500px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);\n  overflow: hidden;\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  z-index: 9999;\n  opacity: 0;\n  transform: translateY(-20px);\n}\n.toast-notification.show {\n  top: 20px;\n  opacity: 1;\n  transform: translateY(0);\n}\n.toast-notification .toast-content {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.5rem;\n}\n.toast-notification .toast-content .toast-icon {\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.toast-notification .toast-content .toast-message {\n  flex: 1;\n  font-size: 0.95rem;\n  font-weight: 500;\n  color: #333;\n  line-height: 1.5;\n}\n.toast-notification .toast-content .toast-close {\n  background: transparent;\n  border: none;\n  font-size: 1.2rem;\n  color: #999;\n  cursor: pointer;\n  padding: 0.25rem 0.5rem;\n  border-radius: 4px;\n  transition: all 0.3s ease;\n  flex-shrink: 0;\n}\n.toast-notification .toast-content .toast-close:hover {\n  background: #f0f0f0;\n  color: #666;\n}\n.toast-notification .toast-progress {\n  height: 4px;\n  background: rgba(0, 0, 0, 0.1);\n  position: relative;\n  overflow: hidden;\n}\n.toast-notification .toast-progress::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  height: 100%;\n  width: 0;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n}\n.toast-notification .toast-progress.animate::before {\n  animation: progress 5s linear forwards;\n}\n.toast-notification.success {\n  border-left: 4px solid #4caf50;\n}\n.toast-notification.success .toast-progress::before {\n  background:\n    linear-gradient(\n      90deg,\n      #4caf50 0%,\n      #81c784 100%);\n}\n.toast-notification.error {\n  border-left: 4px solid #f44336;\n}\n.toast-notification.error .toast-progress::before {\n  background:\n    linear-gradient(\n      90deg,\n      #f44336 0%,\n      #e57373 100%);\n}\n.toast-notification.info {\n  border-left: 4px solid #2196f3;\n}\n.toast-notification.info .toast-progress::before {\n  background:\n    linear-gradient(\n      90deg,\n      #2196f3 0%,\n      #64b5f6 100%);\n}\n.toast-notification.warning {\n  border-left: 4px solid #ff9800;\n}\n.toast-notification.warning .toast-progress::before {\n  background:\n    linear-gradient(\n      90deg,\n      #ff9800 0%,\n      #ffb74d 100%);\n}\n@keyframes progress {\n  from {\n    width: 100%;\n  }\n  to {\n    width: 0%;\n  }\n}\n@media (max-width: 1200px) {\n  .news-container .table-container .news-table {\n    min-width: 900px;\n  }\n}\n@media (max-width: 768px) {\n  .news-container {\n    padding: 1rem;\n  }\n  .news-container .page-header {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 1rem;\n  }\n  .news-container .page-header .header-right {\n    width: 100%;\n  }\n  .news-container .page-header .header-right .btn-primary {\n    width: 100%;\n    justify-content: center;\n  }\n  .news-container .stats-grid {\n    grid-template-columns: 1fr;\n  }\n  .news-container .filter-section {\n    flex-direction: column;\n  }\n  .news-container .filter-section .search-box {\n    width: 100%;\n  }\n  .news-container .filter-section .filter-group {\n    width: 100%;\n    flex-direction: column;\n  }\n  .news-container .filter-section .filter-group select {\n    width: 100%;\n  }\n  .news-container .table-container {\n    overflow-x: auto;\n    -webkit-overflow-scrolling: touch;\n  }\n  .news-container .table-container .news-table {\n    min-width: 800px;\n  }\n  .modal-overlay {\n    padding: 1rem;\n  }\n  .modal-overlay .modal-content .modal-body {\n    padding: 1rem;\n  }\n  .modal-overlay .modal-content .modal-body .news-form .form-section .form-row {\n    grid-template-columns: 1fr;\n  }\n  .modal-overlay .modal-content .modal-body .image-upload-container {\n    flex-direction: column;\n    text-align: center;\n  }\n  .modal-overlay .modal-content .modal-body .image-upload-container .upload-controls {\n    align-items: center;\n  }\n  .modal-overlay .modal-content .modal-body .image-upload-container .upload-controls .btn-upload,\n  .modal-overlay .modal-content .modal-body .image-upload-container .upload-controls .btn-remove {\n    width: 100%;\n    justify-content: center;\n  }\n  .toast-notification {\n    right: 10px;\n    left: 10px;\n    min-width: auto;\n    max-width: none;\n  }\n  .toast-notification.show {\n    top: 10px;\n  }\n}\n/*# sourceMappingURL=add-news.css.map */\n'] }]
  }], () => [{ type: NewsService }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddNews, { className: "AddNews", filePath: "src/app/pages/sidebar/add-news/add-news.ts", lineNumber: 19 });
})();
export {
  AddNews
};
//# sourceMappingURL=add-news-ZLMBGIHY.js.map
