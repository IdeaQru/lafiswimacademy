import './polyfills.server.mjs';
import {
  AuthService
} from "./chunk-T7PQR5FK.mjs";
import {
  Router
} from "./chunk-IWOKVQ42.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-FNHUZCY4.mjs";
import "./chunk-KQ3QWXIY.mjs";
import {
  CommonModule,
  Component,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SXWFXYSN.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/pages/login/login.ts
function Login_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "span", 36);
    \u0275\u0275text(2, "\u26A0\uFE0F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage());
  }
}
function Login_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 38);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Memproses...");
    \u0275\u0275elementEnd();
  }
}
function Login_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1, "\u{1F680}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Login Sekarang");
    \u0275\u0275elementEnd();
  }
}
var Login = class _Login {
  router;
  authService;
  username = "";
  password = "";
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  isLoading = signal(false, ...ngDevMode ? [{ debugName: "isLoading" }] : []);
  constructor(router, authService) {
    this.router = router;
    this.authService = authService;
    if (this.authService.isLoggedIn()) {
      this.router.navigate(["/dashboard"]);
    }
  }
  async onSubmit() {
    if (!this.username || !this.password) {
      this.errorMessage.set("Username dan password harus diisi");
      return;
    }
    this.isLoading.set(true);
    this.errorMessage.set("");
    try {
      const response = await this.authService.login(this.username, this.password);
      console.log("Login successful:", response);
      this.router.navigate(["/dashboard"]);
    } catch (error) {
      console.error("Login error:", error);
      if (error.error?.message) {
        this.errorMessage.set(error.error.message);
      } else if (error.status === 0) {
        this.errorMessage.set("Tidak dapat terhubung ke server. Pastikan backend berjalan di http://localhost:3000");
      } else {
        this.errorMessage.set("Terjadi kesalahan. Silakan coba lagi.");
      }
    } finally {
      this.isLoading.set(false);
    }
  }
  backToHome() {
    this.router.navigate(["/"]);
  }
  static \u0275fac = function Login_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Login)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Login, selectors: [["app-login"]], decls: 55, vars: 8, consts: [[1, "login-page-wrapper"], [1, "bg-decoration"], [1, "gradient-bg"], [1, "floating-shapes"], [1, "shape", "shape-1"], [1, "shape", "shape-2"], [1, "shape", "shape-3"], [1, "shape", "shape-4"], [1, "wave-container"], ["viewBox", "0 0 1200 120", "preserveAspectRatio", "none", 1, "wave"], ["d", "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z", 1, "wave-path"], ["viewBox", "0 0 1200 120", "preserveAspectRatio", "none", 1, "wave", "wave2"], ["d", "M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z", "opacity", ".25", 1, "wave-path"], [1, "login-box"], [1, "login-header"], [1, "logo-container"], [1, "logo-circle"], ["src", "/assets/icon/logo.png", "alt", "Lafi Swimming Academy", 1, "logo-image"], [1, "logo-glow"], [1, "brand-title"], [1, "title-gradient"], [1, "subtitle"], [1, "login-form", 3, "ngSubmit"], [1, "form-group"], ["for", "username"], [1, "label-icon"], [1, "input-wrapper"], ["type", "text", "id", "username", "name", "username", "placeholder", "Masukkan username", "required", "", "autocomplete", "username", 3, "ngModelChange", "ngModel", "disabled"], [1, "input-border"], ["for", "password"], ["type", "password", "id", "password", "name", "password", "placeholder", "Masukkan password", "required", "", "autocomplete", "current-password", 3, "ngModelChange", "ngModel", "disabled"], [1, "error-message"], ["type", "submit", 1, "btn-login", 3, "disabled"], ["type", "button", 1, "btn-back", 3, "click", "disabled"], [1, "back-icon"], [1, "decorative-dots"], [1, "error-icon"], [1, "error-text"], [1, "spinner"], [1, "btn-icon"]], template: function Login_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "div", 2);
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275element(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "div", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 8);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(9, "svg", 9);
      \u0275\u0275element(10, "path", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "svg", 11);
      \u0275\u0275element(12, "path", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(13, "div", 13)(14, "div", 14)(15, "div", 15)(16, "div", 16);
      \u0275\u0275element(17, "img", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275element(18, "div", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "h1", 19)(20, "span", 20);
      \u0275\u0275text(21, "Lafi");
      \u0275\u0275elementEnd();
      \u0275\u0275text(22, " Swimming Academy ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "p", 21);
      \u0275\u0275text(24, "Admin Dashboard Portal");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "form", 22);
      \u0275\u0275listener("ngSubmit", function Login_Template_form_ngSubmit_25_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(26, "div", 23)(27, "label", 24)(28, "span", 25);
      \u0275\u0275text(29, "\u{1F464}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(30, " Username ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 26)(32, "input", 27);
      \u0275\u0275twoWayListener("ngModelChange", function Login_Template_input_ngModelChange_32_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.username, $event) || (ctx.username = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(33, "span", 28);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div", 23)(35, "label", 29)(36, "span", 25);
      \u0275\u0275text(37, "\u{1F512}");
      \u0275\u0275elementEnd();
      \u0275\u0275text(38, " Password ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "div", 26)(40, "input", 30);
      \u0275\u0275twoWayListener("ngModelChange", function Login_Template_input_ngModelChange_40_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(41, "span", 28);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(42, Login_Conditional_42_Template, 5, 1, "div", 31);
      \u0275\u0275elementStart(43, "button", 32);
      \u0275\u0275conditionalCreate(44, Login_Conditional_44_Template, 3, 0)(45, Login_Conditional_45_Template, 4, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "button", 33);
      \u0275\u0275listener("click", function Login_Template_button_click_46_listener() {
        return ctx.backToHome();
      });
      \u0275\u0275elementStart(47, "span", 34);
      \u0275\u0275text(48, "\u2190");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "span");
      \u0275\u0275text(50, "Kembali ke Beranda");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(51, "div", 35);
      \u0275\u0275element(52, "span")(53, "span")(54, "span");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(32);
      \u0275\u0275twoWayProperty("ngModel", ctx.username);
      \u0275\u0275property("disabled", ctx.isLoading());
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275property("disabled", ctx.isLoading());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.errorMessage() ? 42 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 44 : 45);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isLoading());
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n}\n.login-page-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  width: 100%;\n  position: relative;\n  overflow: hidden;\n  padding: 2rem 1rem;\n}\n.bg-decoration[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  overflow: hidden;\n  z-index: 0;\n}\n.bg-decoration[_ngcontent-%COMP%]   .gradient-bg[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 50%,\n      #6366f1 100%);\n  background-size: 200% 200%;\n  animation: _ngcontent-%COMP%_gradientShift 15s ease infinite;\n}\n.bg-decoration[_ngcontent-%COMP%]   .floating-shapes[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\n.bg-decoration[_ngcontent-%COMP%]   .floating-shapes[_ngcontent-%COMP%]   .shape[_ngcontent-%COMP%] {\n  position: absolute;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50%;\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  animation: _ngcontent-%COMP%_float 20s ease-in-out infinite;\n}\n.bg-decoration[_ngcontent-%COMP%]   .floating-shapes[_ngcontent-%COMP%]   .shape.shape-1[_ngcontent-%COMP%] {\n  width: 300px;\n  height: 300px;\n  top: 10%;\n  left: -5%;\n  animation-delay: 0s;\n}\n.bg-decoration[_ngcontent-%COMP%]   .floating-shapes[_ngcontent-%COMP%]   .shape.shape-2[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 200px;\n  top: 60%;\n  right: 10%;\n  animation-delay: 2s;\n}\n.bg-decoration[_ngcontent-%COMP%]   .floating-shapes[_ngcontent-%COMP%]   .shape.shape-3[_ngcontent-%COMP%] {\n  width: 150px;\n  height: 150px;\n  bottom: 20%;\n  left: 15%;\n  animation-delay: 4s;\n}\n.bg-decoration[_ngcontent-%COMP%]   .floating-shapes[_ngcontent-%COMP%]   .shape.shape-4[_ngcontent-%COMP%] {\n  width: 250px;\n  height: 250px;\n  top: 30%;\n  right: -5%;\n  animation-delay: 6s;\n}\n.bg-decoration[_ngcontent-%COMP%]   .wave-container[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  overflow: hidden;\n  line-height: 0;\n}\n.bg-decoration[_ngcontent-%COMP%]   .wave-container[_ngcontent-%COMP%]   .wave[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 150px;\n}\n.bg-decoration[_ngcontent-%COMP%]   .wave-container[_ngcontent-%COMP%]   .wave[_ngcontent-%COMP%]   .wave-path[_ngcontent-%COMP%] {\n  fill: rgba(255, 255, 255, 0.1);\n}\n.bg-decoration[_ngcontent-%COMP%]   .wave-container[_ngcontent-%COMP%]   .wave.wave2[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  animation: _ngcontent-%COMP%_waveAnimation 10s ease-in-out infinite;\n}\n.login-box[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.95);\n  -webkit-backdrop-filter: blur(20px);\n  backdrop-filter: blur(20px);\n  border-radius: 30px;\n  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.3) inset;\n  padding: 3.5rem 3rem;\n  width: 100%;\n  max-width: 480px;\n  position: relative;\n  z-index: 1;\n  animation: _ngcontent-%COMP%_fadeInUp 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  overflow: hidden;\n}\n.login-box[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -2px;\n  left: -2px;\n  right: -2px;\n  bottom: -2px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea,\n      #764ba2,\n      #6366f1);\n  border-radius: 30px;\n  z-index: -1;\n  opacity: 0.3;\n  filter: blur(10px);\n  animation: _ngcontent-%COMP%_borderGlow 3s ease-in-out infinite;\n}\n@media (max-width: 480px) {\n  .login-box[_ngcontent-%COMP%] {\n    padding: 2.5rem 2rem;\n    margin: 20px;\n    border-radius: 24px;\n  }\n}\n.login-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 2.5rem;\n}\n.login-header[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100px;\n  height: 100px;\n  margin: 0 auto 1.5rem;\n}\n.login-header[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .logo-circle[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  background: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);\n  position: relative;\n  z-index: 2;\n  transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.login-header[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .logo-circle[_ngcontent-%COMP%]   .logo-image[_ngcontent-%COMP%] {\n  width: 70%;\n  height: 70%;\n  object-fit: contain;\n  border-radius: 50%;\n}\n.login-header[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .logo-circle[_ngcontent-%COMP%]:hover {\n  transform: scale(1.1) rotate(5deg);\n}\n.login-header[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%]   .logo-glow[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -10px;\n  left: -10px;\n  right: -10px;\n  bottom: -10px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea,\n      #764ba2);\n  border-radius: 50%;\n  z-index: 1;\n  opacity: 0.5;\n  filter: blur(20px);\n  animation: _ngcontent-%COMP%_pulse 2s ease-in-out infinite;\n}\n.login-header[_ngcontent-%COMP%]   .brand-title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  margin: 0 0 0.5rem 0;\n  font-weight: 800;\n  color: #1a202c;\n  letter-spacing: -0.5px;\n}\n.login-header[_ngcontent-%COMP%]   .brand-title[_ngcontent-%COMP%]   .title-gradient[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n@media (max-width: 480px) {\n  .login-header[_ngcontent-%COMP%]   .brand-title[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n  }\n}\n.login-header[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  color: #718096;\n  font-size: 1rem;\n  font-weight: 600;\n  margin: 0;\n  letter-spacing: 0.5px;\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 1.75rem;\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 0.75rem;\n  color: #2d3748;\n  font-weight: 700;\n  font-size: 0.95rem;\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .label-icon[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  filter: grayscale(0.3);\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1rem 1.25rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 14px;\n  font-size: 1rem;\n  transition: all 0.3s ease;\n  background: white;\n  color: #2d3748;\n  font-weight: 500;\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: transparent;\n  background: #f7fafc;\n  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus    + .input-border[_ngcontent-%COMP%] {\n  transform: scaleX(1);\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled {\n  background: #edf2f7;\n  cursor: not-allowed;\n  opacity: 0.7;\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: #cbd5e0;\n}\n.login-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   .input-border[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  transform: scaleX(0);\n  transform-origin: left;\n  transition: transform 0.3s ease;\n}\n.error-message[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #fee 0%,\n      #fdd 100%);\n  border: 2px solid #fcc;\n  border-left: 4px solid #e53e3e;\n  color: #c53030;\n  padding: 1rem 1.25rem;\n  border-radius: 12px;\n  margin-bottom: 1.5rem;\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  animation: _ngcontent-%COMP%_shake 0.5s ease;\n  box-shadow: 0 4px 12px rgba(229, 62, 62, 0.2);\n}\n.error-message[_ngcontent-%COMP%]   .error-icon[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  flex-shrink: 0;\n}\n.error-message[_ngcontent-%COMP%]   .error-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.btn-login[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1.1rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  border-radius: 14px;\n  font-size: 1.1rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  margin-bottom: 1rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);\n  position: relative;\n  overflow: hidden;\n}\n.btn-login[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: -100%;\n  width: 100%;\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgba(255, 255, 255, 0.3),\n      transparent);\n  transition: left 0.5s ease;\n}\n.btn-login[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-3px);\n  box-shadow: 0 15px 40px rgba(102, 126, 234, 0.5);\n}\n.btn-login[_ngcontent-%COMP%]:hover:not(:disabled)::before {\n  left: 100%;\n}\n.btn-login[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(-1px);\n}\n.btn-login[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n.btn-login[_ngcontent-%COMP%]   .btn-icon[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n}\n.btn-login[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  border-top-color: white;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n.btn-back[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1rem 1.5rem;\n  background: transparent;\n  color: #4a5568;\n  border: 2px solid #e2e8f0;\n  border-radius: 14px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.btn-back[_ngcontent-%COMP%]   .back-icon[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  transition: transform 0.3s ease;\n}\n.btn-back[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f7fafc;\n  border-color: #667eea;\n  color: #667eea;\n}\n.btn-back[_ngcontent-%COMP%]:hover:not(:disabled)   .back-icon[_ngcontent-%COMP%] {\n  transform: translateX(-5px);\n}\n.btn-back[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.demo-info[_ngcontent-%COMP%] {\n  margin-top: 2rem;\n  padding: 1.25rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #f0f9ff 0%,\n      #e0f2fe 100%);\n  border-radius: 14px;\n  border: 2px solid #bae6fd;\n  border-left: 4px solid #0ea5e9;\n  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.1);\n}\n.demo-info[_ngcontent-%COMP%]   .demo-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 0.75rem;\n  color: #0c4a6e;\n}\n.demo-info[_ngcontent-%COMP%]   .demo-header[_ngcontent-%COMP%]   .demo-icon[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n}\n.demo-info[_ngcontent-%COMP%]   .demo-header[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n.demo-info[_ngcontent-%COMP%]   .demo-credentials[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.5rem 0;\n  color: #0c4a6e;\n  font-size: 0.9rem;\n}\n.demo-info[_ngcontent-%COMP%]   .demo-credentials[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #075985;\n  font-weight: 700;\n}\n.demo-info[_ngcontent-%COMP%]   .demo-credentials[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  background: white;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  font-family: "Courier New", monospace;\n  color: #0ea5e9;\n  font-weight: 700;\n  border: 1px solid #bae6fd;\n  margin-left: 0.5rem;\n}\n.decorative-dots[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 30px;\n  left: 50%;\n  transform: translateX(-50%);\n  display: flex;\n  gap: 10px;\n  z-index: 2;\n}\n.decorative-dots[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  background: rgba(255, 255, 255, 0.5);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_dotPulse 2s ease-in-out infinite;\n}\n.decorative-dots[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.3s;\n}\n.decorative-dots[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.6s;\n}\n@keyframes _ngcontent-%COMP%_gradientShift {\n  0%, 100% {\n    background-position: 0% 50%;\n  }\n  50% {\n    background-position: 100% 50%;\n  }\n}\n@keyframes _ngcontent-%COMP%_float {\n  0%, 100% {\n    transform: translateY(0) translateX(0);\n  }\n  33% {\n    transform: translateY(-30px) translateX(20px);\n  }\n  66% {\n    transform: translateY(30px) translateX(-20px);\n  }\n}\n@keyframes _ngcontent-%COMP%_waveAnimation {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  50% {\n    transform: translateX(-20px);\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px) scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    transform: scale(1);\n    opacity: 0.5;\n  }\n  50% {\n    transform: scale(1.1);\n    opacity: 0.8;\n  }\n}\n@keyframes _ngcontent-%COMP%_shake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  25% {\n    transform: translateX(-10px);\n  }\n  50% {\n    transform: translateX(10px);\n  }\n  75% {\n    transform: translateX(-5px);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes _ngcontent-%COMP%_borderGlow {\n  0%, 100% {\n    opacity: 0.3;\n  }\n  50% {\n    opacity: 0.6;\n  }\n}\n@keyframes _ngcontent-%COMP%_dotPulse {\n  0%, 100% {\n    opacity: 0.5;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(1.3);\n  }\n}\n@media (max-width: 768px) {\n  .login-page-wrapper[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .login-box[_ngcontent-%COMP%] {\n    max-width: 400px;\n  }\n  .bg-decoration[_ngcontent-%COMP%]   .wave-container[_ngcontent-%COMP%]   .wave[_ngcontent-%COMP%] {\n    height: 100px;\n  }\n}\n@media (max-width: 480px) {\n  .login-page-wrapper[_ngcontent-%COMP%] {\n    padding: 0.5rem;\n  }\n  .login-header[_ngcontent-%COMP%]   .logo-container[_ngcontent-%COMP%] {\n    width: 80px;\n    height: 80px;\n  }\n  .login-header[_ngcontent-%COMP%]   .brand-title[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n  .login-header[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n  }\n  .demo-info[_ngcontent-%COMP%] {\n    padding: 1rem;\n    font-size: 0.85rem;\n  }\n}\n/*# sourceMappingURL=login.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Login, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [CommonModule, FormsModule], template: '<div class="login-page-wrapper">\r\n  <!-- Background Decoration with Gradient -->\r\n  <div class="bg-decoration">\r\n    <div class="gradient-bg"></div>\r\n    <div class="floating-shapes">\r\n      <div class="shape shape-1"></div>\r\n      <div class="shape shape-2"></div>\r\n      <div class="shape shape-3"></div>\r\n      <div class="shape shape-4"></div>\r\n    </div>\r\n    <div class="wave-container">\r\n      <svg class="wave" viewBox="0 0 1200 120" preserveAspectRatio="none">\r\n        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" class="wave-path"></path>\r\n      </svg>\r\n      <svg class="wave wave2" viewBox="0 0 1200 120" preserveAspectRatio="none">\r\n        <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" class="wave-path"></path>\r\n      </svg>\r\n    </div>\r\n  </div>\r\n\r\n  <!-- Login Box -->\r\n  <div class="login-box">\r\n    <!-- Logo & Header -->\r\n    <div class="login-header">\r\n      <div class="logo-container">\r\n        <div class="logo-circle">\r\n          <img src="/assets/icon/logo.png" alt="Lafi Swimming Academy" class="logo-image">\r\n        </div>\r\n        <div class="logo-glow"></div>\r\n      </div>\r\n      <h1 class="brand-title">\r\n        <span class="title-gradient">Lafi</span> Swimming Academy\r\n      </h1>\r\n      <p class="subtitle">Admin Dashboard Portal</p>\r\n    </div>\r\n\r\n    <!-- Login Form -->\r\n    <form class="login-form" (ngSubmit)="onSubmit()">\r\n      <!-- Username Input -->\r\n      <div class="form-group">\r\n        <label for="username">\r\n          <span class="label-icon">\u{1F464}</span>\r\n          Username\r\n        </label>\r\n        <div class="input-wrapper">\r\n          <input \r\n            type="text" \r\n            id="username" \r\n            name="username"\r\n            [(ngModel)]="username" \r\n            placeholder="Masukkan username"\r\n            [disabled]="isLoading()"\r\n            required\r\n            autocomplete="username">\r\n          <span class="input-border"></span>\r\n        </div>\r\n      </div>\r\n\r\n      <!-- Password Input -->\r\n      <div class="form-group">\r\n        <label for="password">\r\n          <span class="label-icon">\u{1F512}</span>\r\n          Password\r\n        </label>\r\n        <div class="input-wrapper">\r\n          <input \r\n            type="password" \r\n            id="password" \r\n            name="password"\r\n            [(ngModel)]="password" \r\n            placeholder="Masukkan password"\r\n            [disabled]="isLoading()"\r\n            required\r\n            autocomplete="current-password">\r\n          <span class="input-border"></span>\r\n        </div>\r\n      </div>\r\n\r\n      <!-- Error Message -->\r\n      @if (errorMessage()) {\r\n        <div class="error-message">\r\n          <span class="error-icon">\u26A0\uFE0F</span>\r\n          <span class="error-text">{{ errorMessage() }}</span>\r\n        </div>\r\n      }\r\n\r\n      <!-- Submit Button -->\r\n      <button \r\n        type="submit" \r\n        class="btn-login"\r\n        [disabled]="isLoading()">\r\n        @if (isLoading()) {\r\n          <span class="spinner"></span>\r\n          <span>Memproses...</span>\r\n        } @else {\r\n          <span class="btn-icon">\u{1F680}</span>\r\n          <span>Login Sekarang</span>\r\n        }\r\n      </button>\r\n\r\n      <!-- Back to Home -->\r\n      <button \r\n        type="button" \r\n        class="btn-back"\r\n        (click)="backToHome()"\r\n        [disabled]="isLoading()">\r\n        <span class="back-icon">\u2190</span>\r\n        <span>Kembali ke Beranda</span>\r\n      </button>\r\n    </form>\r\n\r\n  \r\n  </div>\r\n\r\n  <!-- Decorative Elements -->\r\n  <div class="decorative-dots">\r\n    <span></span>\r\n    <span></span>\r\n    <span></span>\r\n  </div>\r\n</div>\r\n', styles: ['/* src/app/pages/login/login.scss */\n:host {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n}\n.login-page-wrapper {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n  width: 100%;\n  position: relative;\n  overflow: hidden;\n  padding: 2rem 1rem;\n}\n.bg-decoration {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  overflow: hidden;\n  z-index: 0;\n}\n.bg-decoration .gradient-bg {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 50%,\n      #6366f1 100%);\n  background-size: 200% 200%;\n  animation: gradientShift 15s ease infinite;\n}\n.bg-decoration .floating-shapes {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\n.bg-decoration .floating-shapes .shape {\n  position: absolute;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50%;\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  animation: float 20s ease-in-out infinite;\n}\n.bg-decoration .floating-shapes .shape.shape-1 {\n  width: 300px;\n  height: 300px;\n  top: 10%;\n  left: -5%;\n  animation-delay: 0s;\n}\n.bg-decoration .floating-shapes .shape.shape-2 {\n  width: 200px;\n  height: 200px;\n  top: 60%;\n  right: 10%;\n  animation-delay: 2s;\n}\n.bg-decoration .floating-shapes .shape.shape-3 {\n  width: 150px;\n  height: 150px;\n  bottom: 20%;\n  left: 15%;\n  animation-delay: 4s;\n}\n.bg-decoration .floating-shapes .shape.shape-4 {\n  width: 250px;\n  height: 250px;\n  top: 30%;\n  right: -5%;\n  animation-delay: 6s;\n}\n.bg-decoration .wave-container {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  overflow: hidden;\n  line-height: 0;\n}\n.bg-decoration .wave-container .wave {\n  position: relative;\n  width: 100%;\n  height: 150px;\n}\n.bg-decoration .wave-container .wave .wave-path {\n  fill: rgba(255, 255, 255, 0.1);\n}\n.bg-decoration .wave-container .wave.wave2 {\n  position: absolute;\n  bottom: 0;\n  animation: waveAnimation 10s ease-in-out infinite;\n}\n.login-box {\n  background: rgba(255, 255, 255, 0.95);\n  -webkit-backdrop-filter: blur(20px);\n  backdrop-filter: blur(20px);\n  border-radius: 30px;\n  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.3) inset;\n  padding: 3.5rem 3rem;\n  width: 100%;\n  max-width: 480px;\n  position: relative;\n  z-index: 1;\n  animation: fadeInUp 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  overflow: hidden;\n}\n.login-box::before {\n  content: "";\n  position: absolute;\n  top: -2px;\n  left: -2px;\n  right: -2px;\n  bottom: -2px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea,\n      #764ba2,\n      #6366f1);\n  border-radius: 30px;\n  z-index: -1;\n  opacity: 0.3;\n  filter: blur(10px);\n  animation: borderGlow 3s ease-in-out infinite;\n}\n@media (max-width: 480px) {\n  .login-box {\n    padding: 2.5rem 2rem;\n    margin: 20px;\n    border-radius: 24px;\n  }\n}\n.login-header {\n  text-align: center;\n  margin-bottom: 2.5rem;\n}\n.login-header .logo-container {\n  position: relative;\n  width: 100px;\n  height: 100px;\n  margin: 0 auto 1.5rem;\n}\n.login-header .logo-container .logo-circle {\n  width: 100%;\n  height: 100%;\n  background: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);\n  position: relative;\n  z-index: 2;\n  transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.login-header .logo-container .logo-circle .logo-image {\n  width: 70%;\n  height: 70%;\n  object-fit: contain;\n  border-radius: 50%;\n}\n.login-header .logo-container .logo-circle:hover {\n  transform: scale(1.1) rotate(5deg);\n}\n.login-header .logo-container .logo-glow {\n  position: absolute;\n  top: -10px;\n  left: -10px;\n  right: -10px;\n  bottom: -10px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea,\n      #764ba2);\n  border-radius: 50%;\n  z-index: 1;\n  opacity: 0.5;\n  filter: blur(20px);\n  animation: pulse 2s ease-in-out infinite;\n}\n.login-header .brand-title {\n  font-size: 2rem;\n  margin: 0 0 0.5rem 0;\n  font-weight: 800;\n  color: #1a202c;\n  letter-spacing: -0.5px;\n}\n.login-header .brand-title .title-gradient {\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n@media (max-width: 480px) {\n  .login-header .brand-title {\n    font-size: 1.6rem;\n  }\n}\n.login-header .subtitle {\n  color: #718096;\n  font-size: 1rem;\n  font-weight: 600;\n  margin: 0;\n  letter-spacing: 0.5px;\n}\n.login-form .form-group {\n  margin-bottom: 1.75rem;\n}\n.login-form .form-group label {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 0.75rem;\n  color: #2d3748;\n  font-weight: 700;\n  font-size: 0.95rem;\n}\n.login-form .form-group label .label-icon {\n  font-size: 1.2rem;\n  filter: grayscale(0.3);\n}\n.login-form .form-group .input-wrapper {\n  position: relative;\n}\n.login-form .form-group .input-wrapper input {\n  width: 100%;\n  padding: 1rem 1.25rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 14px;\n  font-size: 1rem;\n  transition: all 0.3s ease;\n  background: white;\n  color: #2d3748;\n  font-weight: 500;\n}\n.login-form .form-group .input-wrapper input:focus {\n  outline: none;\n  border-color: transparent;\n  background: #f7fafc;\n  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);\n}\n.login-form .form-group .input-wrapper input:focus + .input-border {\n  transform: scaleX(1);\n}\n.login-form .form-group .input-wrapper input:disabled {\n  background: #edf2f7;\n  cursor: not-allowed;\n  opacity: 0.7;\n}\n.login-form .form-group .input-wrapper input::placeholder {\n  color: #cbd5e0;\n}\n.login-form .form-group .input-wrapper .input-border {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  transform: scaleX(0);\n  transform-origin: left;\n  transition: transform 0.3s ease;\n}\n.error-message {\n  background:\n    linear-gradient(\n      135deg,\n      #fee 0%,\n      #fdd 100%);\n  border: 2px solid #fcc;\n  border-left: 4px solid #e53e3e;\n  color: #c53030;\n  padding: 1rem 1.25rem;\n  border-radius: 12px;\n  margin-bottom: 1.5rem;\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  animation: shake 0.5s ease;\n  box-shadow: 0 4px 12px rgba(229, 62, 62, 0.2);\n}\n.error-message .error-icon {\n  font-size: 1.4rem;\n  flex-shrink: 0;\n}\n.error-message .error-text {\n  flex: 1;\n}\n.btn-login {\n  width: 100%;\n  padding: 1.1rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  color: white;\n  border: none;\n  border-radius: 14px;\n  font-size: 1.1rem;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  margin-bottom: 1rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.75rem;\n  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);\n  position: relative;\n  overflow: hidden;\n}\n.btn-login::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: -100%;\n  width: 100%;\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgba(255, 255, 255, 0.3),\n      transparent);\n  transition: left 0.5s ease;\n}\n.btn-login:hover:not(:disabled) {\n  transform: translateY(-3px);\n  box-shadow: 0 15px 40px rgba(102, 126, 234, 0.5);\n}\n.btn-login:hover:not(:disabled)::before {\n  left: 100%;\n}\n.btn-login:active:not(:disabled) {\n  transform: translateY(-1px);\n}\n.btn-login:disabled {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n.btn-login .btn-icon {\n  font-size: 1.3rem;\n}\n.btn-login .spinner {\n  width: 18px;\n  height: 18px;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  border-top-color: white;\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n}\n.btn-back {\n  width: 100%;\n  padding: 1rem 1.5rem;\n  background: transparent;\n  color: #4a5568;\n  border: 2px solid #e2e8f0;\n  border-radius: 14px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n.btn-back .back-icon {\n  font-size: 1.2rem;\n  transition: transform 0.3s ease;\n}\n.btn-back:hover:not(:disabled) {\n  background: #f7fafc;\n  border-color: #667eea;\n  color: #667eea;\n}\n.btn-back:hover:not(:disabled) .back-icon {\n  transform: translateX(-5px);\n}\n.btn-back:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.demo-info {\n  margin-top: 2rem;\n  padding: 1.25rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #f0f9ff 0%,\n      #e0f2fe 100%);\n  border-radius: 14px;\n  border: 2px solid #bae6fd;\n  border-left: 4px solid #0ea5e9;\n  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.1);\n}\n.demo-info .demo-header {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-bottom: 0.75rem;\n  color: #0c4a6e;\n}\n.demo-info .demo-header .demo-icon {\n  font-size: 1.2rem;\n}\n.demo-info .demo-header strong {\n  font-size: 1rem;\n  font-weight: 700;\n}\n.demo-info .demo-credentials p {\n  margin: 0.5rem 0;\n  color: #0c4a6e;\n  font-size: 0.9rem;\n}\n.demo-info .demo-credentials p strong {\n  color: #075985;\n  font-weight: 700;\n}\n.demo-info .demo-credentials p code {\n  background: white;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  font-family: "Courier New", monospace;\n  color: #0ea5e9;\n  font-weight: 700;\n  border: 1px solid #bae6fd;\n  margin-left: 0.5rem;\n}\n.decorative-dots {\n  position: fixed;\n  bottom: 30px;\n  left: 50%;\n  transform: translateX(-50%);\n  display: flex;\n  gap: 10px;\n  z-index: 2;\n}\n.decorative-dots span {\n  width: 8px;\n  height: 8px;\n  background: rgba(255, 255, 255, 0.5);\n  border-radius: 50%;\n  animation: dotPulse 2s ease-in-out infinite;\n}\n.decorative-dots span:nth-child(2) {\n  animation-delay: 0.3s;\n}\n.decorative-dots span:nth-child(3) {\n  animation-delay: 0.6s;\n}\n@keyframes gradientShift {\n  0%, 100% {\n    background-position: 0% 50%;\n  }\n  50% {\n    background-position: 100% 50%;\n  }\n}\n@keyframes float {\n  0%, 100% {\n    transform: translateY(0) translateX(0);\n  }\n  33% {\n    transform: translateY(-30px) translateX(20px);\n  }\n  66% {\n    transform: translateY(30px) translateX(-20px);\n  }\n}\n@keyframes waveAnimation {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  50% {\n    transform: translateX(-20px);\n  }\n}\n@keyframes fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px) scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@keyframes pulse {\n  0%, 100% {\n    transform: scale(1);\n    opacity: 0.5;\n  }\n  50% {\n    transform: scale(1.1);\n    opacity: 0.8;\n  }\n}\n@keyframes shake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  25% {\n    transform: translateX(-10px);\n  }\n  50% {\n    transform: translateX(10px);\n  }\n  75% {\n    transform: translateX(-5px);\n  }\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@keyframes borderGlow {\n  0%, 100% {\n    opacity: 0.3;\n  }\n  50% {\n    opacity: 0.6;\n  }\n}\n@keyframes dotPulse {\n  0%, 100% {\n    opacity: 0.5;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    transform: scale(1.3);\n  }\n}\n@media (max-width: 768px) {\n  .login-page-wrapper {\n    padding: 1rem;\n  }\n  .login-box {\n    max-width: 400px;\n  }\n  .bg-decoration .wave-container .wave {\n    height: 100px;\n  }\n}\n@media (max-width: 480px) {\n  .login-page-wrapper {\n    padding: 0.5rem;\n  }\n  .login-header .logo-container {\n    width: 80px;\n    height: 80px;\n  }\n  .login-header .brand-title {\n    font-size: 1.5rem;\n  }\n  .login-header .subtitle {\n    font-size: 0.9rem;\n  }\n  .demo-info {\n    padding: 1rem;\n    font-size: 0.85rem;\n  }\n}\n/*# sourceMappingURL=login.css.map */\n'] }]
  }], () => [{ type: Router }, { type: AuthService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Login, { className: "Login", filePath: "src/app/pages/login/login.ts", lineNumber: 14 });
})();
export {
  Login
};
//# sourceMappingURL=login-IBKI6HUB.mjs.map
