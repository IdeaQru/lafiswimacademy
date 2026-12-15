import './polyfills.server.mjs';
import {
  AuthService
} from "./chunk-WRFTYGZM.mjs";
import {
  RouterModule
} from "./chunk-NWEAJWCZ.mjs";
import {
  environment
} from "./chunk-KQ3QWXIY.mjs";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  HttpClient,
  NgClass,
  NgIf,
  Subject,
  finalize,
  setClassMetadata,
  signal,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-V2PHJVWZ.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/sidebar/dashboard-home/dashboard-home.ts
function DashboardHome_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "div", 10);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat data dashboard...");
    \u0275\u0275elementEnd()();
  }
}
function DashboardHome_div_16_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2191");
    \u0275\u0275elementEnd();
  }
}
function DashboardHome_div_16_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2193");
    \u0275\u0275elementEnd();
  }
}
function DashboardHome_div_16_span_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2191");
    \u0275\u0275elementEnd();
  }
}
function DashboardHome_div_16_span_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2193");
    \u0275\u0275elementEnd();
  }
}
function DashboardHome_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12)(2, "div", 13)(3, "span");
    \u0275\u0275text(4, "\u{1F465}");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 14)(6, "h3");
    \u0275\u0275text(7, "Total Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 15);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 16)(11, "span", 17);
    \u0275\u0275template(12, DashboardHome_div_16_span_12_Template, 2, 0, "span", 18)(13, DashboardHome_div_16_span_13_Template, 2, 0, "span", 18);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(15, "div", 19)(16, "div", 13)(17, "span");
    \u0275\u0275text(18, "\u2705");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 14)(20, "h3");
    \u0275\u0275text(21, "Siswa Aktif");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p", 15);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 16)(25, "span", 20);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(27, "div", 21)(28, "div", 13)(29, "span");
    \u0275\u0275text(30, "\u{1F3CA}\u200D\u2642\uFE0F");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 14)(32, "h3");
    \u0275\u0275text(33, "Total Pelatih");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 15);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 16)(37, "span", 20);
    \u0275\u0275text(38, "Aktif mengajar");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(39, "div", 22)(40, "div", 13)(41, "span");
    \u0275\u0275text(42, "\u{1F4B0}");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 14)(44, "h3");
    \u0275\u0275text(45, "Pendapatan Bulan Ini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "p", 15);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "div", 16)(49, "span", 17);
    \u0275\u0275template(50, DashboardHome_div_16_span_50_Template, 2, 0, "span", 18)(51, DashboardHome_div_16_span_51_Template, 2, 0, "span", 18);
    \u0275\u0275text(52);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.formatNumber(ctx_r0.stats.totalStudents));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.getChangeClass(ctx_r0.stats.studentGrowth));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.stats.studentGrowth > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.stats.studentGrowth < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.stats.studentGrowth, "% dari bulan lalu ");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.formatNumber(ctx_r0.stats.activeStudents));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", (ctx_r0.stats.activeStudents / ctx_r0.stats.totalStudents * 100).toFixed(1), "% dari total");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r0.formatNumber(ctx_r0.stats.totalCoaches));
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r0.formatCurrency(ctx_r0.stats.monthlyRevenue));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.getChangeClass(ctx_r0.stats.revenueGrowth));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.stats.revenueGrowth > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.stats.revenueGrowth < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.stats.revenueGrowth, "% dari target ");
  }
}
function DashboardHome_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24)(2, "div", 25);
    \u0275\u0275text(3, "\u{1F3AF}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 26)(5, "h3");
    \u0275\u0275text(6, "Target Bulan Ini");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 27);
    \u0275\u0275element(10, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 29);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 24)(14, "div", 25);
    \u0275\u0275text(15, "\u{1F4DA}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 26)(17, "h3");
    \u0275\u0275text(18, "Kelas Aktif");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 30);
    \u0275\u0275text(22, "Berbagai level dan program");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 24)(24, "div", 25);
    \u0275\u0275text(25, "\u2B50");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 26)(27, "h3");
    \u0275\u0275text(28, "Tingkat Kepuasan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "p");
    \u0275\u0275text(30, "95%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 30);
    \u0275\u0275text(32, "Berdasarkan survei siswa");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.formatCurrency(ctx_r0.stats.monthlyRevenue * 1.2));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.stats.monthlyRevenue / (ctx_r0.stats.monthlyRevenue * 1.2) * 100, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (ctx_r0.stats.monthlyRevenue / (ctx_r0.stats.monthlyRevenue * 1.2) * 100).toFixed(1), "% tercapai");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("", ctx_r0.formatNumber(ctx_r0.stats.totalClasses), " Kelas");
  }
}
var DashboardHome = class _DashboardHome {
  authService;
  http;
  cdr;
  user = signal(null, ...ngDevMode ? [{ debugName: "user" }] : []);
  isLoading = true;
  stats = {
    totalStudents: 0,
    activeStudents: 0,
    totalCoaches: 0,
    totalClasses: 0,
    monthlyRevenue: 0,
    revenueGrowth: 0,
    studentGrowth: 0
  };
  destroy$ = new Subject();
  constructor(authService, http, cdr) {
    this.authService = authService;
    this.http = http;
    this.cdr = cdr;
    this.user.set(this.authService.getUser());
  }
  ngOnInit() {
    console.log("\u{1F3E0} Dashboard Home initialized");
    this.loadDashboardData();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadDashboardData() {
    this.isLoading = true;
    this.cdr.detectChanges();
    const now = /* @__PURE__ */ new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split("T")[0];
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split("T")[0];
    this.http.get(`${environment.apiUrl}/dashboard/stats`, {
      params: { startDate, endDate }
    }).pipe(takeUntil(this.destroy$), finalize(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: (response) => {
        console.log("\u2705 Dashboard stats loaded:", response);
        this.stats = response.data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error("\u274C Error loading dashboard data:", error);
        this.loadMockData();
        this.cdr.detectChanges();
      }
    });
  }
  loadMockData() {
    console.log("\u{1F4E6} Loading mock data...");
    this.stats = {
      totalStudents: 156,
      activeStudents: 142,
      totalCoaches: 8,
      totalClasses: 24,
      monthlyRevenue: 45e6,
      revenueGrowth: 12,
      studentGrowth: 8
    };
  }
  // ==================== UTILITIES ====================
  getCurrentDate() {
    return (/* @__PURE__ */ new Date()).toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }
  formatCurrency(amount) {
    if (!amount)
      return "Rp 0";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0
    }).format(amount);
  }
  formatNumber(num) {
    if (!num)
      return "0";
    return new Intl.NumberFormat("id-ID").format(num);
  }
  getChangeClass(value) {
    if (value > 0)
      return "positive";
    if (value < 0)
      return "negative";
    return "neutral";
  }
  static \u0275fac = function DashboardHome_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardHome)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardHome, selectors: [["app-dashboard-home"]], decls: 18, vars: 5, consts: [[1, "dashboard-home-container"], [1, "dashboard-header"], [1, "header-content"], [1, "header-date"], [1, "date-icon"], [1, "date-text"], ["class", "loading-overlay", 4, "ngIf"], ["class", "stats-grid", 4, "ngIf"], ["class", "summary-section", 4, "ngIf"], [1, "loading-overlay"], [1, "spinner"], [1, "stats-grid"], [1, "stat-card", "primary"], [1, "stat-icon"], [1, "stat-content"], [1, "stat-number"], [1, "stat-footer"], [1, "stat-badge", 3, "ngClass"], [4, "ngIf"], [1, "stat-card", "success"], [1, "stat-detail"], [1, "stat-card", "info"], [1, "stat-card", "warning"], [1, "summary-section"], [1, "summary-card"], [1, "summary-icon"], [1, "summary-content"], [1, "progress-bar"], [1, "progress-fill"], [1, "progress-text"], [1, "summary-detail"]], template: function DashboardHome_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
      \u0275\u0275text(4, "Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Selamat datang kembali, ");
      \u0275\u0275elementStart(7, "strong");
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275text(9, "! \u{1F44B}");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 3)(11, "span", 4);
      \u0275\u0275text(12, "\u{1F4C5}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "span", 5);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(15, DashboardHome_div_15_Template, 4, 0, "div", 6)(16, DashboardHome_div_16_Template, 53, 13, "div", 7)(17, DashboardHome_div_17_Template, 33, 5, "div", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(((tmp_0_0 = ctx.user()) == null ? null : tmp_0_0.fullName) || "Admin");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.getCurrentDate());
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, RouterModule], styles: ['\n\n.dashboard-home-container[_ngcontent-%COMP%] {\n  padding: 2rem;\n  min-height: 100vh;\n  background: #f8fafc;\n  animation: _ngcontent-%COMP%_fadeIn 0.4s ease;\n}\n@media (max-width: 768px) {\n  .dashboard-home-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.dashboard-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 2rem;\n  font-weight: 700;\n  color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      rgb(9.6639676113, 113.8967611336, 160.8360323887));\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1e293b;\n  font-weight: 600;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-date[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1.25rem;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.dashboard-header[_ngcontent-%COMP%]   .header-date[_ngcontent-%COMP%]   .date-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n}\n@media (max-width: 768px) {\n  .dashboard-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  gap: 1rem;\n}\n.loading-overlay[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 2rem;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 1.75rem;\n  display: flex;\n  align-items: center;\n  gap: 1.5rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  border: 2px solid transparent;\n  position: relative;\n  overflow: hidden;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 4px;\n  background: currentColor;\n  opacity: 0.3;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  border-color: currentColor;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]:hover   .stat-icon[_ngcontent-%COMP%] {\n  transform: scale(1.1) rotate(5deg);\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 16px;\n  font-size: 2rem;\n  flex-shrink: 0;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #64748b;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-number[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem 0;\n  font-size: 2rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-footer[_ngcontent-%COMP%]   .stat-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.25rem 0.75rem;\n  border-radius: 8px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-footer[_ngcontent-%COMP%]   .stat-badge.positive[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-footer[_ngcontent-%COMP%]   .stat-badge.negative[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-footer[_ngcontent-%COMP%]   .stat-badge.neutral[_ngcontent-%COMP%] {\n  background: rgba(100, 116, 139, 0.1);\n  color: #64748b;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-content[_ngcontent-%COMP%]   .stat-footer[_ngcontent-%COMP%]   .stat-detail[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.primary[_ngcontent-%COMP%] {\n  color: #0ea5e9;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.primary[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(14, 165, 233, 0.1);\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.success[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.success[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.info[_ngcontent-%COMP%] {\n  color: #3b82f6;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.info[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.warning[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card.warning[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n}\n@media (max-width: 768px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.dashboard-content[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.5rem;\n  margin-bottom: 2rem;\n}\n@media (max-width: 1024px) {\n  .dashboard-content[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.content-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  overflow: hidden;\n}\n.content-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  border-bottom: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.content-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.content-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-link[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #0ea5e9;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.content-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   .btn-link[_ngcontent-%COMP%]:hover {\n  color: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n  text-decoration: underline;\n}\n.content-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.activity-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  padding: 1rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border-left: 4px solid transparent;\n  transition: all 0.2s ease;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]:hover {\n  background: rgb(240.86, 244.9, 248.94);\n  transform: translateX(4px);\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .activity-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n  background: white;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .activity-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .activity-content[_ngcontent-%COMP%]   .activity-title[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem 0;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .activity-content[_ngcontent-%COMP%]   .activity-description[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item[_ngcontent-%COMP%]   .activity-content[_ngcontent-%COMP%]   .activity-time[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item.activity-student[_ngcontent-%COMP%] {\n  border-left-color: #0ea5e9;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item.activity-payment[_ngcontent-%COMP%] {\n  border-left-color: #10b981;\n}\n.activity-list[_ngcontent-%COMP%]   .activity-item.activity-schedule[_ngcontent-%COMP%] {\n  border-left-color: #f59e0b;\n}\n.activity-list[_ngcontent-%COMP%]   .empty-activities[_ngcontent-%COMP%] {\n  padding: 2rem;\n  text-align: center;\n  color: #64748b;\n}\n.quick-actions[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1rem;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 1.5rem;\n  background: #f8fafc;\n  border: 2px solid transparent;\n  border-radius: 12px;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  text-decoration: none;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   .action-icon[_ngcontent-%COMP%] {\n  font-size: 2rem;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]   .action-label[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn.primary[_ngcontent-%COMP%]:hover {\n  background: rgba(14, 165, 233, 0.1);\n  border-color: #0ea5e9;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn.success[_ngcontent-%COMP%]:hover {\n  background: rgba(16, 185, 129, 0.1);\n  border-color: #10b981;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn.warning[_ngcontent-%COMP%]:hover {\n  background: rgba(245, 158, 11, 0.1);\n  border-color: #f59e0b;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn.info[_ngcontent-%COMP%]:hover {\n  background: rgba(59, 130, 246, 0.1);\n  border-color: #3b82f6;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn.secondary[_ngcontent-%COMP%]:hover {\n  background: rgba(100, 116, 139, 0.1);\n  border-color: #64748b;\n}\n.quick-actions[_ngcontent-%COMP%]   .action-btn.danger[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n  border-color: #ef4444;\n}\n@media (max-width: 480px) {\n  .quick-actions[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.summary-section[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1.5rem;\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 1.75rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  display: flex;\n  align-items: flex-start;\n  gap: 1.25rem;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .summary-icon[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(14, 165, 233, 0.1),\n      rgba(14, 165, 233, 0.05));\n  font-size: 2rem;\n  flex-shrink: 0;\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #64748b;\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 0.75rem 0;\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .summary-detail[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 8px;\n  background: #f8fafc;\n  border-radius: 4px;\n  overflow: hidden;\n  margin-bottom: 0.5rem;\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%]   .progress-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #10b981,\n      rgb(20.0597014925, 231.9402985075, 161.7313432836));\n  border-radius: 4px;\n  transition: width 0.5s ease;\n}\n.summary-section[_ngcontent-%COMP%]   .summary-card[_ngcontent-%COMP%]   .summary-content[_ngcontent-%COMP%]   .progress-text[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: #10b981;\n}\n@media (max-width: 768px) {\n  .summary-section[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=dashboard-home.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardHome, [{
    type: Component,
    args: [{ selector: "app-dashboard-home", standalone: true, imports: [CommonModule, RouterModule], template: `<!-- src/app/components/dashboard-home/dashboard-home.html -->\r
\r
<div class="dashboard-home-container">\r
  \r
  <!-- ==================== HEADER ==================== -->\r
  <div class="dashboard-header">\r
    <div class="header-content">\r
      <h1>Dashboard</h1>\r
      <p>Selamat datang kembali, <strong>{{ user()?.fullName || 'Admin' }}</strong>! \u{1F44B}</p>\r
    </div>\r
    <div class="header-date">\r
      <span class="date-icon">\u{1F4C5}</span>\r
      <span class="date-text">{{ getCurrentDate() }}</span>\r
    </div>\r
  </div>\r
\r
  <!-- ==================== LOADING STATE ==================== -->\r
  <div *ngIf="isLoading" class="loading-overlay">\r
    <div class="spinner"></div>\r
    <p>Memuat data dashboard...</p>\r
  </div>\r
\r
  <!-- ==================== STATS CARDS ==================== -->\r
  <div *ngIf="!isLoading" class="stats-grid">\r
    \r
    <!-- Total Students -->\r
    <div class="stat-card primary">\r
      <div class="stat-icon">\r
        <span>\u{1F465}</span>\r
      </div>\r
      <div class="stat-content">\r
        <h3>Total Siswa</h3>\r
        <p class="stat-number">{{ formatNumber(stats.totalStudents) }}</p>\r
        <div class="stat-footer">\r
          <span class="stat-badge" [ngClass]="getChangeClass(stats.studentGrowth)">\r
            <span *ngIf="stats.studentGrowth > 0">\u2191</span>\r
            <span *ngIf="stats.studentGrowth < 0">\u2193</span>\r
            {{ stats.studentGrowth }}% dari bulan lalu\r
          </span>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Active Students -->\r
    <div class="stat-card success">\r
      <div class="stat-icon">\r
        <span>\u2705</span>\r
      </div>\r
      <div class="stat-content">\r
        <h3>Siswa Aktif</h3>\r
        <p class="stat-number">{{ formatNumber(stats.activeStudents) }}</p>\r
        <div class="stat-footer">\r
          <span class="stat-detail">{{ (stats.activeStudents / stats.totalStudents * 100).toFixed(1) }}% dari total</span>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Total Coaches -->\r
    <div class="stat-card info">\r
      <div class="stat-icon">\r
        <span>\u{1F3CA}\u200D\u2642\uFE0F</span>\r
      </div>\r
      <div class="stat-content">\r
        <h3>Total Pelatih</h3>\r
        <p class="stat-number">{{ formatNumber(stats.totalCoaches) }}</p>\r
        <div class="stat-footer">\r
          <span class="stat-detail">Aktif mengajar</span>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- Monthly Revenue -->\r
    <div class="stat-card warning">\r
      <div class="stat-icon">\r
        <span>\u{1F4B0}</span>\r
      </div>\r
      <div class="stat-content">\r
        <h3>Pendapatan Bulan Ini</h3>\r
        <p class="stat-number">{{ formatCurrency(stats.monthlyRevenue) }}</p>\r
        <div class="stat-footer">\r
          <span class="stat-badge" [ngClass]="getChangeClass(stats.revenueGrowth)">\r
            <span *ngIf="stats.revenueGrowth > 0">\u2191</span>\r
            <span *ngIf="stats.revenueGrowth < 0">\u2193</span>\r
            {{ stats.revenueGrowth }}% dari target\r
          </span>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
\r
 \r
\r
  <!-- ==================== SUMMARY CARDS ==================== -->\r
  <div *ngIf="!isLoading" class="summary-section">\r
    <div class="summary-card">\r
      <div class="summary-icon">\u{1F3AF}</div>\r
      <div class="summary-content">\r
        <h3>Target Bulan Ini</h3>\r
        <p>{{ formatCurrency(stats.monthlyRevenue * 1.2) }}</p>\r
        <div class="progress-bar">\r
          <div class="progress-fill" [style.width.%]="(stats.monthlyRevenue / (stats.monthlyRevenue * 1.2)) * 100"></div>\r
        </div>\r
        <span class="progress-text">{{ ((stats.monthlyRevenue / (stats.monthlyRevenue * 1.2)) * 100).toFixed(1) }}% tercapai</span>\r
      </div>\r
    </div>\r
\r
    <div class="summary-card">\r
      <div class="summary-icon">\u{1F4DA}</div>\r
      <div class="summary-content">\r
        <h3>Kelas Aktif</h3>\r
        <p>{{ formatNumber(stats.totalClasses) }} Kelas</p>\r
        <span class="summary-detail">Berbagai level dan program</span>\r
      </div>\r
    </div>\r
\r
    <div class="summary-card">\r
      <div class="summary-icon">\u2B50</div>\r
      <div class="summary-content">\r
        <h3>Tingkat Kepuasan</h3>\r
        <p>95%</p>\r
        <span class="summary-detail">Berdasarkan survei siswa</span>\r
      </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ['/* src/app/pages/sidebar/dashboard-home/dashboard-home.scss */\n.dashboard-home-container {\n  padding: 2rem;\n  min-height: 100vh;\n  background: #f8fafc;\n  animation: fadeIn 0.4s ease;\n}\n@media (max-width: 768px) {\n  .dashboard-home-container {\n    padding: 1rem;\n  }\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.dashboard-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.dashboard-header .header-content h1 {\n  margin: 0 0 0.5rem 0;\n  font-size: 2rem;\n  font-weight: 700;\n  color: #1e293b;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      rgb(9.6639676113, 113.8967611336, 160.8360323887));\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n.dashboard-header .header-content p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n.dashboard-header .header-content p strong {\n  color: #1e293b;\n  font-weight: 600;\n}\n.dashboard-header .header-date {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1.25rem;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.dashboard-header .header-date .date-icon {\n  font-size: 1.25rem;\n}\n@media (max-width: 768px) {\n  .dashboard-header .header-content h1 {\n    font-size: 1.5rem;\n  }\n}\n.loading-overlay {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4rem 2rem;\n  gap: 1rem;\n}\n.loading-overlay .spinner {\n  width: 48px;\n  height: 48px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.loading-overlay p {\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.5rem;\n  margin-bottom: 2rem;\n}\n.stats-grid .stat-card {\n  background: white;\n  border-radius: 16px;\n  padding: 1.75rem;\n  display: flex;\n  align-items: center;\n  gap: 1.5rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  border: 2px solid transparent;\n  position: relative;\n  overflow: hidden;\n}\n.stats-grid .stat-card::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 4px;\n  background: currentColor;\n  opacity: 0.3;\n}\n.stats-grid .stat-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  border-color: currentColor;\n}\n.stats-grid .stat-card:hover .stat-icon {\n  transform: scale(1.1) rotate(5deg);\n}\n.stats-grid .stat-card .stat-icon {\n  width: 72px;\n  height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 16px;\n  font-size: 2rem;\n  flex-shrink: 0;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.stats-grid .stat-card .stat-content {\n  flex: 1;\n}\n.stats-grid .stat-card .stat-content h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #64748b;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.stats-grid .stat-card .stat-content .stat-number {\n  margin: 0 0 0.75rem 0;\n  font-size: 2rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.stats-grid .stat-card .stat-content .stat-footer .stat-badge {\n  display: inline-block;\n  padding: 0.25rem 0.75rem;\n  border-radius: 8px;\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n.stats-grid .stat-card .stat-content .stat-footer .stat-badge.positive {\n  background: rgba(16, 185, 129, 0.1);\n  color: #10b981;\n}\n.stats-grid .stat-card .stat-content .stat-footer .stat-badge.negative {\n  background: rgba(239, 68, 68, 0.1);\n  color: #ef4444;\n}\n.stats-grid .stat-card .stat-content .stat-footer .stat-badge.neutral {\n  background: rgba(100, 116, 139, 0.1);\n  color: #64748b;\n}\n.stats-grid .stat-card .stat-content .stat-footer .stat-detail {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.stats-grid .stat-card.primary {\n  color: #0ea5e9;\n}\n.stats-grid .stat-card.primary .stat-icon {\n  background: rgba(14, 165, 233, 0.1);\n}\n.stats-grid .stat-card.success {\n  color: #10b981;\n}\n.stats-grid .stat-card.success .stat-icon {\n  background: rgba(16, 185, 129, 0.1);\n}\n.stats-grid .stat-card.info {\n  color: #3b82f6;\n}\n.stats-grid .stat-card.info .stat-icon {\n  background: rgba(59, 130, 246, 0.1);\n}\n.stats-grid .stat-card.warning {\n  color: #f59e0b;\n}\n.stats-grid .stat-card.warning .stat-icon {\n  background: rgba(245, 158, 11, 0.1);\n}\n@media (max-width: 768px) {\n  .stats-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.dashboard-content {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.5rem;\n  margin-bottom: 2rem;\n}\n@media (max-width: 1024px) {\n  .dashboard-content {\n    grid-template-columns: 1fr;\n  }\n}\n.content-card {\n  background: white;\n  border-radius: 16px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  overflow: hidden;\n}\n.content-card .card-header {\n  padding: 1.5rem;\n  border-bottom: 2px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.content-card .card-header h2 {\n  margin: 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.content-card .card-header .btn-link {\n  background: none;\n  border: none;\n  color: #0ea5e9;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.content-card .card-header .btn-link:hover {\n  color: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n  text-decoration: underline;\n}\n.content-card .card-body {\n  padding: 1.5rem;\n}\n.activity-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.activity-list .activity-item {\n  display: flex;\n  gap: 1rem;\n  padding: 1rem;\n  background: #f8fafc;\n  border-radius: 12px;\n  border-left: 4px solid transparent;\n  transition: all 0.2s ease;\n}\n.activity-list .activity-item:hover {\n  background: rgb(240.86, 244.9, 248.94);\n  transform: translateX(4px);\n}\n.activity-list .activity-item .activity-icon {\n  width: 48px;\n  height: 48px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n  background: white;\n}\n.activity-list .activity-item .activity-content {\n  flex: 1;\n}\n.activity-list .activity-item .activity-content .activity-title {\n  margin: 0 0 0.25rem 0;\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.activity-list .activity-item .activity-content .activity-description {\n  margin: 0 0 0.5rem 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n.activity-list .activity-item .activity-content .activity-time {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.activity-list .activity-item.activity-student {\n  border-left-color: #0ea5e9;\n}\n.activity-list .activity-item.activity-payment {\n  border-left-color: #10b981;\n}\n.activity-list .activity-item.activity-schedule {\n  border-left-color: #f59e0b;\n}\n.activity-list .empty-activities {\n  padding: 2rem;\n  text-align: center;\n  color: #64748b;\n}\n.quick-actions {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1rem;\n}\n.quick-actions .action-btn {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 1.5rem;\n  background: #f8fafc;\n  border: 2px solid transparent;\n  border-radius: 12px;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  text-decoration: none;\n}\n.quick-actions .action-btn .action-icon {\n  font-size: 2rem;\n}\n.quick-actions .action-btn .action-label {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.quick-actions .action-btn:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.quick-actions .action-btn.primary:hover {\n  background: rgba(14, 165, 233, 0.1);\n  border-color: #0ea5e9;\n}\n.quick-actions .action-btn.success:hover {\n  background: rgba(16, 185, 129, 0.1);\n  border-color: #10b981;\n}\n.quick-actions .action-btn.warning:hover {\n  background: rgba(245, 158, 11, 0.1);\n  border-color: #f59e0b;\n}\n.quick-actions .action-btn.info:hover {\n  background: rgba(59, 130, 246, 0.1);\n  border-color: #3b82f6;\n}\n.quick-actions .action-btn.secondary:hover {\n  background: rgba(100, 116, 139, 0.1);\n  border-color: #64748b;\n}\n.quick-actions .action-btn.danger:hover {\n  background: rgba(239, 68, 68, 0.1);\n  border-color: #ef4444;\n}\n@media (max-width: 480px) {\n  .quick-actions {\n    grid-template-columns: 1fr;\n  }\n}\n.summary-section {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1.5rem;\n}\n.summary-section .summary-card {\n  background: white;\n  border-radius: 16px;\n  padding: 1.75rem;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  display: flex;\n  align-items: flex-start;\n  gap: 1.25rem;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.summary-section .summary-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.summary-section .summary-card .summary-icon {\n  width: 64px;\n  height: 64px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(14, 165, 233, 0.1),\n      rgba(14, 165, 233, 0.05));\n  font-size: 2rem;\n  flex-shrink: 0;\n}\n.summary-section .summary-card .summary-content {\n  flex: 1;\n}\n.summary-section .summary-card .summary-content h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: #64748b;\n}\n.summary-section .summary-card .summary-content p {\n  margin: 0 0 0.75rem 0;\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.summary-section .summary-card .summary-content .summary-detail {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n.summary-section .summary-card .summary-content .progress-bar {\n  width: 100%;\n  height: 8px;\n  background: #f8fafc;\n  border-radius: 4px;\n  overflow: hidden;\n  margin-bottom: 0.5rem;\n}\n.summary-section .summary-card .summary-content .progress-bar .progress-fill {\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      #10b981,\n      rgb(20.0597014925, 231.9402985075, 161.7313432836));\n  border-radius: 4px;\n  transition: width 0.5s ease;\n}\n.summary-section .summary-card .summary-content .progress-text {\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: #10b981;\n}\n@media (max-width: 768px) {\n  .summary-section {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=dashboard-home.css.map */\n'] }]
  }], () => [{ type: AuthService }, { type: HttpClient }, { type: ChangeDetectorRef }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardHome, { className: "DashboardHome", filePath: "src/app/pages/sidebar/dashboard-home/dashboard-home.ts", lineNumber: 27 });
})();
export {
  DashboardHome
};
//# sourceMappingURL=dashboard-home-WAEBGW63.mjs.map
