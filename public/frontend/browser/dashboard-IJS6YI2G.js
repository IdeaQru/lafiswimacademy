import {
  require_sweetalert2_all
} from "./chunk-MWN2I24X.js";
import {
  AuthService
} from "./chunk-T2FFJF4J.js";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet
} from "./chunk-VEDQZEV6.js";
import {
  CommonModule,
  Component,
  HostListener,
  Injectable,
  __toESM,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-5EJKFZTC.js";

// src/app/services/sidebar.service.ts
var SidebarService = class _SidebarService {
  isOpen = signal(false, ...ngDevMode ? [{ debugName: "isOpen" }] : []);
  toggle() {
    this.isOpen.update((val) => !val);
  }
  close() {
    this.isOpen.set(false);
  }
  open() {
    this.isOpen.set(true);
  }
  static \u0275fac = function SidebarService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SidebarService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SidebarService, factory: _SidebarService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/components/dashboard-nav/dashboard-nav.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
var DashboardNav = class _DashboardNav {
  isUserMenuOpen = signal(false, ...ngDevMode ? [{ debugName: "isUserMenuOpen" }] : []);
  authService = inject(AuthService);
  router = inject(Router);
  sidebarService = inject(SidebarService);
  get user() {
    return this.authService.currentUser;
  }
  toggleSidebar() {
    this.sidebarService.toggle();
  }
  toggleUserMenu() {
    this.isUserMenuOpen.update((val) => !val);
  }
  logout() {
    import_sweetalert2.default.fire({
      title: "Konfirmasi Logout",
      text: "Apakah Anda yakin ingin keluar dari sistem?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#667eea",
      cancelButtonColor: "#d33",
      confirmButtonText: "\u2713 Ya, Logout",
      cancelButtonText: "\u2715 Batal",
      background: "#fff",
      backdrop: "rgba(0,0,0,0.4)",
      customClass: {
        popup: "logout-popup",
        title: "logout-title",
        confirmButton: "logout-confirm-btn",
        cancelButton: "logout-cancel-btn"
      }
    }).then((result) => {
      if (result.isConfirmed) {
        import_sweetalert2.default.fire({
          title: "Logging out...",
          text: "Mohon tunggu sebentar",
          icon: "info",
          allowOutsideClick: false,
          allowEscapeKey: false,
          showConfirmButton: false,
          didOpen: () => {
            import_sweetalert2.default.showLoading();
          }
        });
        setTimeout(() => {
          this.authService.logout();
          this.isUserMenuOpen.set(false);
          import_sweetalert2.default.fire({
            title: "Logout Berhasil!",
            text: "Anda telah keluar dari sistem",
            icon: "success",
            timer: 1500,
            showConfirmButton: false,
            background: "#fff",
            customClass: {
              popup: "success-popup"
            }
          }).then(() => {
            this.router.navigate(["/login"]);
          });
        }, 500);
      }
    });
  }
  onDocumentClick(event) {
    const target = event.target;
    if (!target.closest(".user-menu")) {
      this.isUserMenuOpen.set(false);
    }
  }
  static \u0275fac = function DashboardNav_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardNav)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardNav, selectors: [["app-dashboard-nav"]], hostBindings: function DashboardNav_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function DashboardNav_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 51, vars: 8, consts: [[1, "dashboard-navbar"], [1, "navbar-container"], ["aria-label", "Toggle Menu", 1, "menu-toggle", 3, "click"], [1, "hamburger"], [1, "navbar-brand"], [1, "brand-logo"], ["src", "/assets/icon/logo.png", "alt", "Lafi Swimming Academy Logo"], [1, "brand-text"], [1, "brand-tagline"], [1, "navbar-actions"], [1, "user-menu"], [1, "user-menu-trigger", 3, "click"], [1, "user-avatar"], [1, "avatar-initial"], [1, "user-info"], [1, "user-name"], [1, "user-role"], [1, "dropdown-icon"], [1, "user-dropdown"], [1, "dropdown-header"], [1, "user-avatar-large"], [1, "avatar-initial-large"], [1, "user-details"], [1, "name"], [1, "email"], [1, "dropdown-divider"], [1, "dropdown-menu"], ["routerLink", "/dashboard/settings", 1, "dropdown-item"], [1, "item-icon"], [1, "dropdown-item", "logout-btn", 3, "click"]], template: function DashboardNav_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "nav", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function DashboardNav_Template_button_click_2_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275element(3, "span", 3)(4, "span", 3)(5, "span", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 4)(7, "div", 5);
      \u0275\u0275element(8, "img", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 7)(10, "h1");
      \u0275\u0275text(11, "Lafi Swimming Academy");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "p", 8);
      \u0275\u0275text(13, "Swim with Confidence");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 9)(15, "div", 10)(16, "button", 11);
      \u0275\u0275listener("click", function DashboardNav_Template_button_click_16_listener() {
        return ctx.toggleUserMenu();
      });
      \u0275\u0275elementStart(17, "div", 12)(18, "span", 13);
      \u0275\u0275text(19);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 14)(21, "span", 15);
      \u0275\u0275text(22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "span", 16);
      \u0275\u0275text(24);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "span", 17);
      \u0275\u0275text(26, "\u25BC");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 18)(28, "div", 19)(29, "div", 20)(30, "span", 21);
      \u0275\u0275text(31);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 22)(33, "p", 23);
      \u0275\u0275text(34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "p", 24);
      \u0275\u0275text(36);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(37, "div", 25);
      \u0275\u0275elementStart(38, "ul", 26)(39, "li")(40, "a", 27)(41, "span", 28);
      \u0275\u0275text(42, "\u2699\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "span");
      \u0275\u0275text(44, "Pengaturan");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(45, "li")(46, "button", 29);
      \u0275\u0275listener("click", function DashboardNav_Template_button_click_46_listener() {
        return ctx.logout();
      });
      \u0275\u0275elementStart(47, "span", 28);
      \u0275\u0275text(48, "\u{1F6AA}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "span");
      \u0275\u0275text(50, "Logout");
      \u0275\u0275elementEnd()()()()()()()()();
    }
    if (rf & 2) {
      let tmp_0_0;
      let tmp_1_0;
      let tmp_2_0;
      let tmp_4_0;
      let tmp_5_0;
      let tmp_6_0;
      \u0275\u0275advance(19);
      \u0275\u0275textInterpolate1(" ", (((tmp_0_0 = ctx.user()) == null ? null : tmp_0_0.fullName) || "Admin").charAt(0).toUpperCase(), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(((tmp_1_0 = ctx.user()) == null ? null : tmp_1_0.fullName) || "Admin");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(((tmp_2_0 = ctx.user()) == null ? null : tmp_2_0.role) || "Administrator");
      \u0275\u0275advance(3);
      \u0275\u0275classProp("show", ctx.isUserMenuOpen());
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", (((tmp_4_0 = ctx.user()) == null ? null : tmp_4_0.fullName) || "Admin").charAt(0).toUpperCase(), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(((tmp_5_0 = ctx.user()) == null ? null : tmp_5_0.fullName) || "Admin");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(((tmp_6_0 = ctx.user()) == null ? null : tmp_6_0.email) || "admin@lafi.com");
    }
  }, dependencies: [CommonModule, RouterModule, RouterLink], styles: ['\n\n.dashboard-navbar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 75px;\n  background: white;\n  box-shadow: 0 2px 20px rgba(102, 126, 234, 0.1);\n  z-index: 1000;\n  border-bottom: 1px solid rgba(102, 126, 234, 0.08);\n  transition: all 0.3s ease;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%] {\n    height: 65px;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-container[_ngcontent-%COMP%] {\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 2rem;\n  max-width: 100%;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-container[_ngcontent-%COMP%] {\n    padding: 0 1rem;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .menu-toggle[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  justify-content: center;\n  gap: 5px;\n  width: 44px;\n  height: 44px;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  border: none;\n  border-radius: 12px;\n  cursor: pointer;\n  padding: 0;\n  transition: all 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .menu-toggle[_ngcontent-%COMP%] {\n    display: flex;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .menu-toggle[_ngcontent-%COMP%]   .hamburger[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 3px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  border-radius: 3px;\n  transition: all 0.3s ease;\n  margin: 0 auto;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .menu-toggle[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .menu-toggle[_ngcontent-%COMP%]:hover   .hamburger[_ngcontent-%COMP%] {\n  background: white;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .menu-toggle[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex: 1;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]:hover   .brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.08) rotate(5deg);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]:hover   .brand-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #764ba2 0%,\n      #667eea 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 12px;\n  object-fit: cover;\n  border: 3px solid transparent;\n  background:\n    linear-gradient(white, white) padding-box,\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%) border-box;\n  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.25);\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 42px;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -3px;\n  left: -3px;\n  right: -3px;\n  bottom: -3px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  border-radius: 14px;\n  opacity: 0;\n  z-index: -1;\n  transition: opacity 0.3s ease;\n  filter: blur(8px);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]:hover::after {\n  opacity: 0.6;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n@media (max-width: 480px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 800;\n  margin: 0;\n  line-height: 1;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  white-space: nowrap;\n  transition: all 0.3s ease;\n  letter-spacing: -0.5px;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.2rem;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%]   .brand-tagline[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #999;\n  margin: 0;\n  font-weight: 500;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-brand[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%]   .brand-tagline[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%] {\n  position: relative;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n  padding: 0.5rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  border: 2px solid transparent;\n  border-radius: 50px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  position: relative;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%] {\n    padding: 0.4rem 0.8rem;\n    gap: 0.6rem;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: -2px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  border-radius: 50px;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  z-index: -1;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]:hover {\n  background: white;\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]:hover::before {\n  opacity: 1;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]:hover   .dropdown-icon[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n  color: #667eea;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]:hover   .user-avatar[_ngcontent-%COMP%] {\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);\n  transform: scale(1.05);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);\n  transition: all 0.3s ease;\n  position: relative;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%] {\n    width: 38px;\n    height: 38px;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background:\n    linear-gradient(\n      45deg,\n      transparent 30%,\n      rgba(255, 255, 255, 0.3) 50%,\n      transparent 70%);\n  animation: _ngcontent-%COMP%_shimmer 3s infinite;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%]   .avatar-initial[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: white;\n  z-index: 1;\n  position: relative;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%]   .avatar-initial[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.2rem;\n}\n@media (max-width: 900px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-name[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: #333;\n  line-height: 1;\n  transition: color 0.3s ease;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-role[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #999;\n  line-height: 1;\n  text-transform: capitalize;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .dropdown-icon[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #999;\n  transition: all 0.3s ease;\n}\n@media (max-width: 900px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-menu-trigger[_ngcontent-%COMP%]   .dropdown-icon[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 12px);\n  right: 0;\n  width: 280px;\n  background: white;\n  border-radius: 16px;\n  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);\n  opacity: 0;\n  visibility: hidden;\n  transform: translateY(-15px) scale(0.95);\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  z-index: 1001;\n  overflow: hidden;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown.show[_ngcontent-%COMP%] {\n  opacity: 1;\n  visibility: visible;\n  transform: translateY(0) scale(1);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%] {\n  padding: 1.75rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  position: relative;\n  overflow: hidden;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]::before, \n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.1);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]::before {\n  width: 120px;\n  height: 120px;\n  top: -30px;\n  right: -30px;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]::after {\n  width: 80px;\n  height: 80px;\n  bottom: -20px;\n  left: -20px;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]   .user-avatar-large[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 1rem;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);\n  position: relative;\n  z-index: 1;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]   .user-avatar-large[_ngcontent-%COMP%]   .avatar-initial-large[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]   .user-details[_ngcontent-%COMP%] {\n  text-align: center;\n  position: relative;\n  z-index: 1;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]   .user-details[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: white;\n  margin: 0 0 0.35rem 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-header[_ngcontent-%COMP%]   .user-details[_ngcontent-%COMP%]   .email[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: rgba(255, 255, 255, 0.9);\n  margin: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent 0%,\n      rgba(102, 126, 234, 0.2) 50%,\n      transparent 100%);\n  margin: 0;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0.75rem 0;\n  margin: 0;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.5rem;\n  color: #333;\n  text-decoration: none;\n  font-size: 0.95rem;\n  font-weight: 600;\n  transition: all 0.3s ease;\n  cursor: pointer;\n  width: 100%;\n  border: none;\n  background: transparent;\n  text-align: left;\n  position: relative;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: 0;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 4px;\n  height: 0;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  border-radius: 0 4px 4px 0;\n  transition: height 0.3s ease;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%]   .item-icon[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  width: 28px;\n  text-align: center;\n  transition: transform 0.3s ease;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  color: #667eea;\n  padding-left: 2rem;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%]:hover::before {\n  height: 60%;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item[_ngcontent-%COMP%]:hover   .item-icon[_ngcontent-%COMP%] {\n  transform: scale(1.15);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item.logout-btn[_ngcontent-%COMP%] {\n  color: #f44336;\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item.logout-btn[_ngcontent-%COMP%]::before {\n  background:\n    linear-gradient(\n      135deg,\n      #f44336 0%,\n      #d32f2f 100%);\n}\n.dashboard-navbar[_ngcontent-%COMP%]   .navbar-actions[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .dropdown-item.logout-btn[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #ffebee 0%,\n      #ffcdd2 100%);\n  color: #d32f2f;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    transform: rotate(0deg) translate(-50%, -50%);\n  }\n  100% {\n    transform: rotate(360deg) translate(-50%, -50%);\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-container[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%] {\n    width: 260px;\n    right: -10px;\n  }\n}\n@media (max-width: 480px) {\n  .dashboard-navbar[_ngcontent-%COMP%]   .navbar-container[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]   .user-dropdown[_ngcontent-%COMP%] {\n    width: calc(100vw - 2rem);\n    right: -1rem;\n  }\n}\n/*# sourceMappingURL=dashboard-nav.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardNav, [{
    type: Component,
    args: [{ selector: "app-dashboard-nav", standalone: true, imports: [CommonModule, RouterModule], template: `<nav class="dashboard-navbar">\r
  <div class="navbar-container">\r
    <!-- Mobile Menu Toggle Button -->\r
    <button class="menu-toggle" (click)="toggleSidebar()" aria-label="Toggle Menu">\r
      <span class="hamburger"></span>\r
      <span class="hamburger"></span>\r
      <span class="hamburger"></span>\r
    </button>\r
\r
    <!-- Logo/Brand -->\r
    <div class="navbar-brand">\r
      <div class="brand-logo">\r
        <img src="/assets/icon/logo.png" alt="Lafi Swimming Academy Logo">\r
      </div>\r
      <div class="brand-text">\r
        <h1>Lafi Swimming Academy</h1>\r
        <p class="brand-tagline">Swim with Confidence</p>\r
      </div>\r
    </div>\r
\r
    <!-- Right side actions -->\r
    <div class="navbar-actions">\r
      <!-- User Menu Dropdown -->\r
      <div class="user-menu">\r
        <button class="user-menu-trigger" (click)="toggleUserMenu()">\r
          <!-- User Avatar dengan Initial -->\r
          <div class="user-avatar">\r
            <span class="avatar-initial">\r
              {{ (user()?.fullName || 'Admin').charAt(0).toUpperCase() }}\r
            </span>\r
          </div>\r
          <div class="user-info">\r
            <span class="user-name">{{ user()?.fullName || 'Admin' }}</span>\r
            <span class="user-role">{{ user()?.role || 'Administrator' }}</span>\r
          </div>\r
          <span class="dropdown-icon">\u25BC</span>\r
        </button>\r
\r
        <!-- Dropdown Menu -->\r
        <div class="user-dropdown" [class.show]="isUserMenuOpen()">\r
          <div class="dropdown-header">\r
            <div class="user-avatar-large">\r
              <span class="avatar-initial-large">\r
                {{ (user()?.fullName || 'Admin').charAt(0).toUpperCase() }}\r
              </span>\r
            </div>\r
            <div class="user-details">\r
              <p class="name">{{ user()?.fullName || 'Admin' }}</p>\r
              <p class="email">{{ user()?.email || 'admin@lafi.com' }}</p>\r
            </div>\r
          </div>\r
          <div class="dropdown-divider"></div>\r
          <ul class="dropdown-menu">\r
            <li>\r
              <a routerLink="/dashboard/settings" class="dropdown-item">\r
                <span class="item-icon">\u2699\uFE0F</span>\r
                <span>Pengaturan</span>\r
              </a>\r
            </li>\r
            <li>\r
              <button class="dropdown-item logout-btn" (click)="logout()">\r
                <span class="item-icon">\u{1F6AA}</span>\r
                <span>Logout</span>\r
              </button>\r
            </li>\r
          </ul>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
</nav>\r
`, styles: ['/* src/app/components/dashboard-nav/dashboard-nav.scss */\n.dashboard-navbar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 75px;\n  background: white;\n  box-shadow: 0 2px 20px rgba(102, 126, 234, 0.1);\n  z-index: 1000;\n  border-bottom: 1px solid rgba(102, 126, 234, 0.08);\n  transition: all 0.3s ease;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar {\n    height: 65px;\n  }\n}\n.dashboard-navbar .navbar-container {\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 2rem;\n  max-width: 100%;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar .navbar-container {\n    padding: 0 1rem;\n  }\n}\n.dashboard-navbar .menu-toggle {\n  display: none;\n  flex-direction: column;\n  justify-content: center;\n  gap: 5px;\n  width: 44px;\n  height: 44px;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  border: none;\n  border-radius: 12px;\n  cursor: pointer;\n  padding: 0;\n  transition: all 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .dashboard-navbar .menu-toggle {\n    display: flex;\n  }\n}\n.dashboard-navbar .menu-toggle .hamburger {\n  width: 24px;\n  height: 3px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  border-radius: 3px;\n  transition: all 0.3s ease;\n  margin: 0 auto;\n}\n.dashboard-navbar .menu-toggle:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);\n}\n.dashboard-navbar .menu-toggle:hover .hamburger {\n  background: white;\n}\n.dashboard-navbar .menu-toggle:active {\n  transform: scale(0.95);\n}\n.dashboard-navbar .navbar-brand {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex: 1;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n.dashboard-navbar .navbar-brand:hover .brand-logo img {\n  transform: scale(1.08) rotate(5deg);\n}\n.dashboard-navbar .navbar-brand:hover .brand-text h1 {\n  background:\n    linear-gradient(\n      135deg,\n      #764ba2 0%,\n      #667eea 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.dashboard-navbar .navbar-brand .brand-logo {\n  position: relative;\n  flex-shrink: 0;\n}\n.dashboard-navbar .navbar-brand .brand-logo img {\n  width: 50px;\n  height: 50px;\n  border-radius: 12px;\n  object-fit: cover;\n  border: 3px solid transparent;\n  background:\n    linear-gradient(white, white) padding-box,\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%) border-box;\n  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.25);\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n@media (max-width: 768px) {\n  .dashboard-navbar .navbar-brand .brand-logo img {\n    width: 42px;\n    height: 42px;\n  }\n}\n.dashboard-navbar .navbar-brand .brand-logo::after {\n  content: "";\n  position: absolute;\n  top: -3px;\n  left: -3px;\n  right: -3px;\n  bottom: -3px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  border-radius: 14px;\n  opacity: 0;\n  z-index: -1;\n  transition: opacity 0.3s ease;\n  filter: blur(8px);\n}\n.dashboard-navbar .navbar-brand .brand-logo:hover::after {\n  opacity: 0.6;\n}\n.dashboard-navbar .navbar-brand .brand-text {\n  display: flex;\n  flex-direction: column;\n  gap: 0.15rem;\n}\n@media (max-width: 480px) {\n  .dashboard-navbar .navbar-brand .brand-text {\n    display: none;\n  }\n}\n.dashboard-navbar .navbar-brand .brand-text h1 {\n  font-size: 1.4rem;\n  font-weight: 800;\n  margin: 0;\n  line-height: 1;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  white-space: nowrap;\n  transition: all 0.3s ease;\n  letter-spacing: -0.5px;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar .navbar-brand .brand-text h1 {\n    font-size: 1.2rem;\n  }\n}\n.dashboard-navbar .navbar-brand .brand-text .brand-tagline {\n  font-size: 0.75rem;\n  color: #999;\n  margin: 0;\n  font-weight: 500;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar .navbar-brand .brand-text .brand-tagline {\n    display: none;\n  }\n}\n.dashboard-navbar .navbar-actions {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.dashboard-navbar .navbar-actions .user-menu {\n  position: relative;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger {\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n  padding: 0.5rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  border: 2px solid transparent;\n  border-radius: 50px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  position: relative;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar .navbar-actions .user-menu .user-menu-trigger {\n    padding: 0.4rem 0.8rem;\n    gap: 0.6rem;\n  }\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger::before {\n  content: "";\n  position: absolute;\n  inset: -2px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  border-radius: 50px;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  z-index: -1;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger:hover {\n  background: white;\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger:hover::before {\n  opacity: 1;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger:hover .dropdown-icon {\n  transform: rotate(180deg);\n  color: #667eea;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger:hover .user-avatar {\n  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);\n  transform: scale(1.05);\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger:active {\n  transform: translateY(0);\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-avatar {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);\n  transition: all 0.3s ease;\n  position: relative;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-avatar {\n    width: 38px;\n    height: 38px;\n  }\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-avatar::after {\n  content: "";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background:\n    linear-gradient(\n      45deg,\n      transparent 30%,\n      rgba(255, 255, 255, 0.3) 50%,\n      transparent 70%);\n  animation: shimmer 3s infinite;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-avatar .avatar-initial {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: white;\n  z-index: 1;\n  position: relative;\n}\n@media (max-width: 768px) {\n  .dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-avatar .avatar-initial {\n    font-size: 1.1rem;\n  }\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-info {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.2rem;\n}\n@media (max-width: 900px) {\n  .dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-info {\n    display: none;\n  }\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-info .user-name {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: #333;\n  line-height: 1;\n  transition: color 0.3s ease;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .user-info .user-role {\n  font-size: 0.75rem;\n  color: #999;\n  line-height: 1;\n  text-transform: capitalize;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .dropdown-icon {\n  font-size: 0.7rem;\n  color: #999;\n  transition: all 0.3s ease;\n}\n@media (max-width: 900px) {\n  .dashboard-navbar .navbar-actions .user-menu .user-menu-trigger .dropdown-icon {\n    display: none;\n  }\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown {\n  position: absolute;\n  top: calc(100% + 12px);\n  right: 0;\n  width: 280px;\n  background: white;\n  border-radius: 16px;\n  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);\n  opacity: 0;\n  visibility: hidden;\n  transform: translateY(-15px) scale(0.95);\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  z-index: 1001;\n  overflow: hidden;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown.show {\n  opacity: 1;\n  visibility: visible;\n  transform: translateY(0) scale(1);\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header {\n  padding: 1.75rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  position: relative;\n  overflow: hidden;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header::before,\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header::after {\n  content: "";\n  position: absolute;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.1);\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header::before {\n  width: 120px;\n  height: 120px;\n  top: -30px;\n  right: -30px;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header::after {\n  width: 80px;\n  height: 80px;\n  bottom: -20px;\n  left: -20px;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header .user-avatar-large {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 1rem;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);\n  position: relative;\n  z-index: 1;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header .user-avatar-large .avatar-initial-large {\n  font-size: 1.8rem;\n  font-weight: 700;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header .user-details {\n  text-align: center;\n  position: relative;\n  z-index: 1;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header .user-details .name {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: white;\n  margin: 0 0 0.35rem 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-header .user-details .email {\n  font-size: 0.85rem;\n  color: rgba(255, 255, 255, 0.9);\n  margin: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-divider {\n  height: 1px;\n  background:\n    linear-gradient(\n      90deg,\n      transparent 0%,\n      rgba(102, 126, 234, 0.2) 50%,\n      transparent 100%);\n  margin: 0;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu {\n  list-style: none;\n  padding: 0.75rem 0;\n  margin: 0;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li {\n  margin: 0;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem 1.5rem;\n  color: #333;\n  text-decoration: none;\n  font-size: 0.95rem;\n  font-weight: 600;\n  transition: all 0.3s ease;\n  cursor: pointer;\n  width: 100%;\n  border: none;\n  background: transparent;\n  text-align: left;\n  position: relative;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item::before {\n  content: "";\n  position: absolute;\n  left: 0;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 4px;\n  height: 0;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  border-radius: 0 4px 4px 0;\n  transition: height 0.3s ease;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item .item-icon {\n  font-size: 1.3rem;\n  width: 28px;\n  text-align: center;\n  transition: transform 0.3s ease;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  color: #667eea;\n  padding-left: 2rem;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item:hover::before {\n  height: 60%;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item:hover .item-icon {\n  transform: scale(1.15);\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item.logout-btn {\n  color: #f44336;\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item.logout-btn::before {\n  background:\n    linear-gradient(\n      135deg,\n      #f44336 0%,\n      #d32f2f 100%);\n}\n.dashboard-navbar .navbar-actions .user-menu .user-dropdown .dropdown-menu li .dropdown-item.logout-btn:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #ffebee 0%,\n      #ffcdd2 100%);\n  color: #d32f2f;\n}\n@keyframes shimmer {\n  0% {\n    transform: rotate(0deg) translate(-50%, -50%);\n  }\n  100% {\n    transform: rotate(360deg) translate(-50%, -50%);\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-navbar .navbar-container .user-menu .user-dropdown {\n    width: 260px;\n    right: -10px;\n  }\n}\n@media (max-width: 480px) {\n  .dashboard-navbar .navbar-container .user-menu .user-dropdown {\n    width: calc(100vw - 2rem);\n    right: -1rem;\n  }\n}\n/*# sourceMappingURL=dashboard-nav.css.map */\n'] }]
  }], null, { onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardNav, { className: "DashboardNav", filePath: "src/app/components/dashboard-nav/dashboard-nav.ts", lineNumber: 15 });
})();

// src/app/components/dashboard-sidebar/dashboard-sidebar.ts
var _c0 = (a0) => ({ exact: a0 });
var _forTrack0 = ($index, $item) => $item.route;
function DashboardSidebar_For_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.badge);
  }
}
function DashboardSidebar_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 6)(1, "a", 7);
    \u0275\u0275listener("click", function DashboardSidebar_For_10_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(2, "span", 8);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 9);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, DashboardSidebar_For_10_Conditional_6_Template, 2, 1, "span", 10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", item_r3.route)("routerLinkActiveOptions", \u0275\u0275pureFunction1(5, _c0, item_r3.route === "/dashboard"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r3.badge ? 6 : -1);
  }
}
var DashboardSidebar = class _DashboardSidebar {
  sidebarService = inject(SidebarService);
  authService = inject(AuthService);
  // User role
  userRole = signal("guest", ...ngDevMode ? [{ debugName: "userRole" }] : []);
  // All menu items with roles
  allMenuItems = [
    {
      icon: "\u{1F4CA}",
      label: "Dashboard",
      route: "/dashboard",
      roles: ["admin", "superadmin"]
    },
    {
      icon: "\u{1F465}",
      label: "Siswa",
      route: "/dashboard/students",
      roles: ["admin", "superadmin"]
    },
    {
      icon: "\u{1F468}\u200D\u{1F3EB}",
      label: "Coaches",
      route: "/dashboard/coaches",
      roles: ["admin", "superadmin"]
    },
    {
      icon: "\u{1F4C5}",
      label: "Penjadwalan",
      route: "/dashboard/schedule",
      roles: ["admin", "superadmin", "coach"]
    },
    {
      icon: "\u{1F4F0}",
      label: "Add News",
      route: "/dashboard/add-news",
      roles: ["admin", "superadmin"]
    },
    {
      icon: "\u{1F4C8}",
      label: "Laporan",
      route: "/dashboard/reports",
      roles: ["admin", "superadmin", "coach"]
    },
    {
      icon: "\u{1F3CA}",
      label: "Kelola Kelas",
      route: "/dashboard/classes",
      roles: ["admin", "superadmin"]
    },
    {
      icon: "\u2699\uFE0F",
      label: "User Configuration",
      route: "/dashboard/settings",
      roles: ["admin", "superadmin"]
    }
  ];
  // ← FILTERED menu items based on role
  menuItems = computed(() => {
    const role = this.userRole();
    return this.allMenuItems.filter((item) => {
      if (!item.roles || item.roles.length === 0) {
        return true;
      }
      return item.roles.includes(role);
    });
  }, ...ngDevMode ? [{ debugName: "menuItems" }] : []);
  ngOnInit() {
    const currentUser = this.authService.getUser();
    this.userRole.set(currentUser?.role || "guest");
    console.log("\u{1F464} User role:", this.userRole());
    console.log("\u{1F4CB} Visible menu items:", this.menuItems().length);
  }
  // Get isOpen from service
  get isOpen() {
    return this.sidebarService.isOpen;
  }
  // Close sidebar
  close() {
    this.sidebarService.close();
  }
  static \u0275fac = function DashboardSidebar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardSidebar)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardSidebar, selectors: [["app-dashboard-sidebar"]], decls: 11, vars: 4, consts: [[1, "sidebar-overlay", 3, "click"], ["id", "sidebar", 1, "dashboard-sidebar"], [1, "sidebar-header"], [1, "close-btn", 3, "click"], [1, "sidebar-content"], [1, "sidebar-menu"], [1, "menu-item"], ["routerLinkActive", "active", 1, "menu-link", 3, "click", "routerLink", "routerLinkActiveOptions"], [1, "menu-icon"], [1, "menu-label"], [1, "menu-badge"]], template: function DashboardSidebar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275listener("click", function DashboardSidebar_Template_div_click_0_listener() {
        return ctx.close();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1, "aside", 1)(2, "div", 2)(3, "h2");
      \u0275\u0275text(4, "\u{1F3CA} Lafi Academy");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "button", 3);
      \u0275\u0275listener("click", function DashboardSidebar_Template_button_click_5_listener() {
        return ctx.close();
      });
      \u0275\u0275text(6, "\u2715");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 4)(8, "ul", 5);
      \u0275\u0275repeaterCreate(9, DashboardSidebar_For_10_Template, 7, 7, "li", 6, _forTrack0);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("active", ctx.isOpen());
      \u0275\u0275advance();
      \u0275\u0275classProp("open", ctx.isOpen());
      \u0275\u0275advance(8);
      \u0275\u0275repeater(ctx.menuItems());
    }
  }, dependencies: [CommonModule, RouterModule, RouterLink, RouterLinkActive], styles: ["\n\n.sidebar-overlay[_ngcontent-%COMP%] {\n  display: none;\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 998;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .sidebar-overlay[_ngcontent-%COMP%] {\n    display: block;\n    pointer-events: none;\n  }\n  .sidebar-overlay.active[_ngcontent-%COMP%] {\n    opacity: 1;\n    pointer-events: all;\n  }\n}\n.dashboard-sidebar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 70px;\n  left: 0;\n  width: 260px;\n  height: calc(100vh - 70px);\n  background: white;\n  box-shadow: 2px 0 15px rgba(0, 0, 0, 0.08);\n  overflow-y: auto;\n  z-index: 999;\n  transition: transform 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .dashboard-sidebar[_ngcontent-%COMP%] {\n    transform: translateX(-100%);\n    top: 60px;\n    height: calc(100vh - 60px);\n  }\n  .dashboard-sidebar.open[_ngcontent-%COMP%] {\n    transform: translateX(0);\n  }\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .sidebar-header[_ngcontent-%COMP%] {\n  padding: 20px;\n  border-bottom: 2px solid #e0e7ee;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .sidebar-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: #3b6fad;\n  margin: 0;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .sidebar-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  display: none;\n  width: 35px;\n  height: 35px;\n  border: none;\n  background: #f8fafb;\n  color: #5a6c7d;\n  font-size: 1.5rem;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .dashboard-sidebar[_ngcontent-%COMP%]   .sidebar-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .sidebar-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: #e0e7ee;\n  color: #1a3a52;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .sidebar-content[_ngcontent-%COMP%] {\n  padding: 10px 0;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .sidebar-menu[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .menu-item[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .menu-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 14px 20px;\n  color: #5a6c7d;\n  text-decoration: none;\n  transition: all 0.3s ease;\n  border-left: 4px solid transparent;\n  font-weight: 500;\n  font-size: 0.95rem;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .menu-link[_ngcontent-%COMP%]:hover {\n  background: #f8fafb;\n  color: #3b6fad;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .menu-link.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(59, 111, 173, 0.1),\n      transparent);\n  color: #3b6fad;\n  border-left-color: #3b6fad;\n  font-weight: 700;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .menu-link.active[_ngcontent-%COMP%]   .menu-icon[_ngcontent-%COMP%] {\n  transform: scale(1.15);\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .menu-link[_ngcontent-%COMP%]   .menu-icon[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  margin-right: 12px;\n  transition: transform 0.3s ease;\n  flex-shrink: 0;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .menu-link[_ngcontent-%COMP%]   .menu-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]   .menu-link[_ngcontent-%COMP%]   .menu-badge[_ngcontent-%COMP%] {\n  background: #ff6b6b;\n  color: white;\n  padding: 3px 8px;\n  border-radius: 12px;\n  font-size: 0.7rem;\n  font-weight: 700;\n  margin-left: 8px;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f8fafb;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #c7d2dd;\n  border-radius: 3px;\n}\n.dashboard-sidebar[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #a8b8c8;\n}\n/*# sourceMappingURL=dashboard-sidebar.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardSidebar, [{
    type: Component,
    args: [{ selector: "app-dashboard-sidebar", standalone: true, imports: [CommonModule, RouterModule], template: `<!-- Mobile Overlay (closes sidebar when tapped) -->\r
<div \r
  class="sidebar-overlay" \r
  [class.active]="isOpen()"\r
  (click)="close()">\r
</div>\r
\r
<!-- Sidebar -->\r
<aside \r
  class="dashboard-sidebar" \r
  [class.open]="isOpen()"\r
  id="sidebar">\r
  \r
  <div class="sidebar-header">\r
    <h2>\u{1F3CA} Lafi Academy</h2>\r
    <button class="close-btn" (click)="close()">\u2715</button>\r
  </div>\r
\r
  <div class="sidebar-content">\r
    <ul class="sidebar-menu">\r
      @for (item of menuItems(); track item.route) {\r
        <li class="menu-item">\r
          <a \r
            [routerLink]="item.route" \r
            routerLinkActive="active"\r
            [routerLinkActiveOptions]="{exact: item.route === '/dashboard'}"\r
            class="menu-link"\r
            (click)="close()">\r
            <span class="menu-icon">{{ item.icon }}</span>\r
            <span class="menu-label">{{ item.label }}</span>\r
            @if (item.badge) {\r
              <span class="menu-badge">{{ item.badge }}</span>\r
            }\r
          </a>\r
        </li>\r
      }\r
    </ul>\r
  </div>\r
</aside>\r
`, styles: ["/* src/app/components/dashboard-sidebar/dashboard-sidebar.scss */\n.sidebar-overlay {\n  display: none;\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 998;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .sidebar-overlay {\n    display: block;\n    pointer-events: none;\n  }\n  .sidebar-overlay.active {\n    opacity: 1;\n    pointer-events: all;\n  }\n}\n.dashboard-sidebar {\n  position: fixed;\n  top: 70px;\n  left: 0;\n  width: 260px;\n  height: calc(100vh - 70px);\n  background: white;\n  box-shadow: 2px 0 15px rgba(0, 0, 0, 0.08);\n  overflow-y: auto;\n  z-index: 999;\n  transition: transform 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .dashboard-sidebar {\n    transform: translateX(-100%);\n    top: 60px;\n    height: calc(100vh - 60px);\n  }\n  .dashboard-sidebar.open {\n    transform: translateX(0);\n  }\n}\n.dashboard-sidebar .sidebar-header {\n  padding: 20px;\n  border-bottom: 2px solid #e0e7ee;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.dashboard-sidebar .sidebar-header h2 {\n  font-size: 1.4rem;\n  font-weight: 800;\n  color: #3b6fad;\n  margin: 0;\n}\n.dashboard-sidebar .sidebar-header .close-btn {\n  display: none;\n  width: 35px;\n  height: 35px;\n  border: none;\n  background: #f8fafb;\n  color: #5a6c7d;\n  font-size: 1.5rem;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .dashboard-sidebar .sidebar-header .close-btn {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n}\n.dashboard-sidebar .sidebar-header .close-btn:hover {\n  background: #e0e7ee;\n  color: #1a3a52;\n}\n.dashboard-sidebar .sidebar-content {\n  padding: 10px 0;\n}\n.dashboard-sidebar .sidebar-menu {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.dashboard-sidebar .menu-item {\n  margin: 0;\n}\n.dashboard-sidebar .menu-link {\n  display: flex;\n  align-items: center;\n  padding: 14px 20px;\n  color: #5a6c7d;\n  text-decoration: none;\n  transition: all 0.3s ease;\n  border-left: 4px solid transparent;\n  font-weight: 500;\n  font-size: 0.95rem;\n}\n.dashboard-sidebar .menu-link:hover {\n  background: #f8fafb;\n  color: #3b6fad;\n}\n.dashboard-sidebar .menu-link.active {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(59, 111, 173, 0.1),\n      transparent);\n  color: #3b6fad;\n  border-left-color: #3b6fad;\n  font-weight: 700;\n}\n.dashboard-sidebar .menu-link.active .menu-icon {\n  transform: scale(1.15);\n}\n.dashboard-sidebar .menu-link .menu-icon {\n  font-size: 1.4rem;\n  margin-right: 12px;\n  transition: transform 0.3s ease;\n  flex-shrink: 0;\n}\n.dashboard-sidebar .menu-link .menu-label {\n  flex: 1;\n}\n.dashboard-sidebar .menu-link .menu-badge {\n  background: #ff6b6b;\n  color: white;\n  padding: 3px 8px;\n  border-radius: 12px;\n  font-size: 0.7rem;\n  font-weight: 700;\n  margin-left: 8px;\n}\n.dashboard-sidebar::-webkit-scrollbar {\n  width: 6px;\n}\n.dashboard-sidebar::-webkit-scrollbar-track {\n  background: #f8fafb;\n}\n.dashboard-sidebar::-webkit-scrollbar-thumb {\n  background: #c7d2dd;\n  border-radius: 3px;\n}\n.dashboard-sidebar::-webkit-scrollbar-thumb:hover {\n  background: #a8b8c8;\n}\n/*# sourceMappingURL=dashboard-sidebar.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardSidebar, { className: "DashboardSidebar", filePath: "src/app/components/dashboard-sidebar/dashboard-sidebar.ts", lineNumber: 24 });
})();

// src/app/pages/dashboard/dashboard.ts
var Dashboard = class _Dashboard {
  authService;
  router;
  user = computed(() => this.authService.currentUser(), ...ngDevMode ? [{ debugName: "user" }] : []);
  isAuthenticated = computed(() => this.authService.isAuthenticated(), ...ngDevMode ? [{ debugName: "isAuthenticated" }] : []);
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
    if (!this.isAuthenticated()) {
      this.router.navigate(["/login"]);
    }
  }
  static \u0275fac = function Dashboard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Dashboard)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Dashboard, selectors: [["app-dashboard"]], decls: 5, vars: 0, consts: [[1, "dashboard-main"], [1, "dashboard-container"]], template: function Dashboard_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-dashboard-nav")(1, "app-dashboard-sidebar");
      \u0275\u0275elementStart(2, "main", 0)(3, "div", 1);
      \u0275\u0275element(4, "router-outlet");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [CommonModule, DashboardNav, DashboardSidebar, RouterOutlet], styles: ["\n\n.dashboard-main[_ngcontent-%COMP%] {\n  margin-left: 260px;\n  margin-top: 70px;\n  min-height: calc(100vh - 70px);\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #e8eef3 100%);\n  padding: 30px;\n  transition: margin-left 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .dashboard-main[_ngcontent-%COMP%] {\n    margin-left: 0;\n    padding: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-main[_ngcontent-%COMP%] {\n    margin-top: 60px;\n    padding: 15px;\n  }\n}\n.dashboard-main[_ngcontent-%COMP%]   .dashboard-container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n}\n/*# sourceMappingURL=dashboard.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Dashboard, [{
    type: Component,
    args: [{ selector: "app-dashboard", standalone: true, imports: [CommonModule, DashboardNav, DashboardSidebar, RouterOutlet], template: '<!-- Dashboard Navbar -->\r\n<app-dashboard-nav></app-dashboard-nav>\r\n\r\n<!-- Dashboard Sidebar -->\r\n<app-dashboard-sidebar></app-dashboard-sidebar>\r\n\r\n<!-- Dashboard Main Content (Dynamic) -->\r\n<main class="dashboard-main">\r\n  <div class="dashboard-container">\r\n    <!-- Router Outlet akan menampilkan komponen sesuai route -->\r\n    <router-outlet></router-outlet>\r\n  </div>\r\n</main>\r\n', styles: ["/* src/app/pages/dashboard/dashboard.scss */\n.dashboard-main {\n  margin-left: 260px;\n  margin-top: 70px;\n  min-height: calc(100vh - 70px);\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #e8eef3 100%);\n  padding: 30px;\n  transition: margin-left 0.3s ease;\n}\n@media (max-width: 1024px) {\n  .dashboard-main {\n    margin-left: 0;\n    padding: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-main {\n    margin-top: 60px;\n    padding: 15px;\n  }\n}\n.dashboard-main .dashboard-container {\n  max-width: 1400px;\n  margin: 0 auto;\n}\n/*# sourceMappingURL=dashboard.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Dashboard, { className: "Dashboard", filePath: "src/app/pages/dashboard/dashboard.ts", lineNumber: 15 });
})();
export {
  Dashboard
};
//# sourceMappingURL=dashboard-IJS6YI2G.js.map
