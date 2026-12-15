import './polyfills.server.mjs';
import {
  RenderMode,
  destroyAngularServerApp,
  extractRoutesAndCreateRouteTree,
  getOrCreateAngularServerApp,
  provideServerRendering,
  setAngularAppManifest,
  withRoutes
} from "./chunk-AJNUHOBY.mjs";
import {
  ClassProgramService
} from "./chunk-URQVVS2E.mjs";
import {
  AuthService
} from "./chunk-T7PQR5FK.mjs";
import {
  Router,
  RouterOutlet,
  bootstrapApplication,
  provideClientHydration,
  provideRouter,
  withEventReplay
} from "./chunk-IWOKVQ42.mjs";
import "./chunk-KQ3QWXIY.mjs";
import {
  CommonModule,
  Component,
  HostListener,
  PLATFORM_ID,
  catchError,
  inject,
  isPlatformBrowser,
  mergeApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideHttpClient,
  provideZonelessChangeDetection,
  resetCompiledComponents,
  setClassMetadata,
  signal,
  throwError,
  withFetch,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresolveWindow,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtrustConstantResourceUrl
} from "./chunk-SXWFXYSN.mjs";
import {
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// angular:main-server-inject-manifest:angular:main-server-inject-manifest
import manifest from "./angular-app-manifest.mjs";
setAngularAppManifest(manifest);

// src/app/app.ts
var App = class _App {
  title = "Lafi Swimming Academy";
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 1, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", standalone: true, imports: [RouterOutlet], template: "  <router-outlet></router-outlet>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 11 });
})();

// src/app/components/footer/footer.ts
var _forTrack0 = ($index, $item) => $item.name;
var _forTrack1 = ($index, $item) => $item.code;
function Footer_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 5);
    \u0275\u0275domElement(1, "img", 39);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const logo_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275domProperty("src", logo_r1.path, \u0275\u0275sanitizeUrl)("alt", logo_r1.name);
  }
}
function Footer_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "a", 19);
    \u0275\u0275domElement(1, "i");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const social_r2 = ctx.$implicit;
    \u0275\u0275domProperty("href", social_r2.url, \u0275\u0275sanitizeUrl)("title", social_r2.name);
    \u0275\u0275attribute("aria-label", social_r2.name);
    \u0275\u0275advance();
    \u0275\u0275classMap(social_r2.icon);
  }
}
function Footer_For_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li")(1, "a", 24);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const prog_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(prog_r3.name);
  }
}
function Footer_ForEmpty_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "li")(1, "a", 24);
    \u0275\u0275text(2, "Private Training");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(3, "li")(4, "a", 24);
    \u0275\u0275text(5, "Semi Private Training");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(6, "li")(7, "a", 24);
    \u0275\u0275text(8, "Group Class");
    \u0275\u0275domElementEnd()();
  }
}
var Footer = class _Footer {
  classProgramService = inject(ClassProgramService);
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  homePrograms = this.classProgramService.homeClasses;
  ngOnInit() {
    this.classProgramService.loadPublicClasses().subscribe();
  }
  // Mitra Logos
  mitraLogos = [
    { name: "Four Point", path: "/assets/mitra/Four Point.png" },
    { name: "Harris Hotel", path: "/assets/mitra/Harris Hotel logo.png" },
    { name: "Cikal", path: "/assets/mitra/Logo Cikal.png" },
    { name: "Sheraton", path: "/assets/mitra/Logo Sheraton.jpg" },
    { name: "Sekolah At-Taqwa", path: "/assets/mitra/Sekolah At-taqwa.png" },
    { name: "SERC", path: "/assets/mitra/SERC.png" }
  ];
  // Social Links with Font Awesome icons
  socialLinks = [
    {
      name: "Facebook",
      icon: "fab fa-facebook-f",
      url: "https://facebook.com/lafiswimming",
      color: "#1877F2"
    },
    {
      name: "Instagram",
      icon: "fab fa-instagram",
      url: "https://instagram.com/lafiswimming",
      color: "#E4405F"
    },
    {
      name: "YouTube",
      icon: "fab fa-youtube",
      url: "https://youtube.com/@lafiswimming",
      color: "#FF0000"
    },
    {
      name: "TikTok",
      icon: "fab fa-tiktok",
      url: "https://tiktok.com/@lafiswimming",
      color: "#000000"
    },
    {
      name: "WhatsApp",
      icon: "fab fa-whatsapp",
      url: "https://wa.me/6282140044677",
      color: "#25D366"
    }
  ];
  quickLinks = [
    { label: "Beranda", anchor: "#home" },
    { label: "Tentang Kami", anchor: "#about" },
    { label: "Program", anchor: "#programs" },
    { label: "Pelatih", anchor: "#coaches" },
    { label: "Berita", anchor: "#news" },
    { label: "Kontak", anchor: "#contact" }
  ];
  programs = [
    { label: "Baby Swimming", anchor: "#programs" },
    { label: "Kids Class", anchor: "#programs" },
    { label: "Teen & Adult", anchor: "#programs" },
    { label: "Private Training", anchor: "#programs" },
    { label: "Competition Team", anchor: "#programs" }
  ];
  scrollToSection(anchor, event) {
    event.preventDefault();
    const element = document.querySelector(anchor);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  static \u0275fac = function Footer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Footer)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Footer, selectors: [["app-footer"]], decls: 101, vars: 1, consts: [[1, "mitra-section"], [1, "mitra-container"], [1, "mitra-header"], [1, "mitra-slider"], [1, "mitra-track"], [1, "mitra-logo-wrapper"], [1, "footer"], [1, "footer-wave"], ["viewBox", "0 0 1200 120", "preserveAspectRatio", "none"], ["d", "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"], [1, "footer-container"], [1, "footer-content"], [1, "footer-section", "footer-about"], [1, "footer-brand"], [1, "brand-logo"], ["src", "/assets/icon/logo.png", "alt", "Lafi Swimming Academy"], [1, "footer-description"], [1, "social-links"], [1, "social-icons"], ["target", "_blank", "rel", "noopener noreferrer", 1, "social-icon", 3, "href", "title"], [1, "footer-section"], [1, "footer-links"], ["href", "#hero"], ["href", "#about"], ["href", "#pricing"], ["href", "#contact"], [1, "footer-section", "footer-location"], [1, "location-info"], [1, "address"], [1, "icon"], [1, "contact"], ["href", "tel:+6282140044677"], ["href", "https://wa.me/6282140044677?text=Halo%20Lafi%20Swimming%20Academy%20%F0%9F%8F%8A", "target", "_blank"], [1, "map-container"], ["src", \u0275\u0275trustConstantResourceUrl`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.283!2d112.7063!3d-7.3187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fb3c1abc88d1%3A0x19c1c1c1c1c1c1c5!2sLafi%20Swimming%20Academy!5e0!3m2!1sen!2sid!4v1729563827491`, "width", "100%", "height", "200", "allowfullscreen", "", "loading", "lazy", "referrerpolicy", "no-referrer-when-downgrade", 2, "border", "0"], ["href", "https://goo.gl/maps/LafiSwimmingAcademy", "target", "_blank", 1, "btn-directions"], [1, "footer-bottom"], [1, "footer-legal"], ["href", "#"], [1, "mitra-logo", 3, "src", "alt"]], template: function Footer_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h3");
      \u0275\u0275text(4, "Mitra & Kerja Sama");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "p");
      \u0275\u0275text(6, "Didukung oleh lembaga dan organisasi terpercaya");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(7, "div", 3)(8, "div", 4);
      \u0275\u0275repeaterCreate(9, Footer_For_10_Template, 2, 2, "div", 5, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(11, "footer", 6)(12, "div", 7);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(13, "svg", 8);
      \u0275\u0275domElement(14, "path", 9);
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(15, "div", 10)(16, "div", 11)(17, "div", 12)(18, "div", 13)(19, "div", 14);
      \u0275\u0275domElement(20, "img", 15);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(21, "h3")(22, "strong");
      \u0275\u0275text(23, "Lafi");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(24, " Swimming Academy");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(25, "p", 16);
      \u0275\u0275text(26, " Akademi renang profesional terpercaya di Surabaya sejak 2022. Kami berkomitmen memberikan pembelajaran renang berkualitas dengan fasilitas modern dan instruktur profesional bersertifikat untuk semua usia dari baby swimming hingga dewasa. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(27, "div", 17)(28, "h3");
      \u0275\u0275text(29, "Ikuti Kami");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(30, "div", 18);
      \u0275\u0275repeaterCreate(31, Footer_For_32_Template, 2, 5, "a", 19, _forTrack0);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(33, "div", 20)(34, "h4");
      \u0275\u0275text(35, "Tautan Cepat");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(36, "ul", 21)(37, "li")(38, "a", 22);
      \u0275\u0275text(39, "Beranda");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(40, "li")(41, "a", 23);
      \u0275\u0275text(42, "Tentang Kami");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(43, "li")(44, "a", 24);
      \u0275\u0275text(45, "Program & Harga");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(46, "li")(47, "a", 25);
      \u0275\u0275text(48, "Hubungi Kami");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(49, "div", 20)(50, "h4");
      \u0275\u0275text(51, "Program Kami");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(52, "ul", 21);
      \u0275\u0275repeaterCreate(53, Footer_For_54_Template, 3, 1, "li", null, _forTrack1, false, Footer_ForEmpty_55_Template, 9, 0);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(56, "div", 26)(57, "h4");
      \u0275\u0275text(58, "Lokasi Kami");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(59, "div", 27)(60, "p", 28)(61, "span", 29);
      \u0275\u0275text(62, "\u{1F4CD}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(63, "span");
      \u0275\u0275text(64, " Jl. Raya Lidah Kulon No.309");
      \u0275\u0275domElement(65, "br");
      \u0275\u0275text(66, " Lidah Kulon, Kec. Lakarsantri");
      \u0275\u0275domElement(67, "br");
      \u0275\u0275text(68, " Surabaya, Jawa Timur 60213 ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(69, "p", 30)(70, "span", 29);
      \u0275\u0275text(71, "\u{1F4DE}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(72, "a", 31);
      \u0275\u0275text(73, "0821-4004-4677");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(74, "p", 30)(75, "span", 29);
      \u0275\u0275text(76, "\u23F0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(77, "span");
      \u0275\u0275text(78, "Buka: 08.00 - 17.00 WIB");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(79, "p", 30)(80, "span", 29);
      \u0275\u0275text(81, "\u{1F4F1}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(82, "a", 32);
      \u0275\u0275text(83, " WhatsApp Kami ");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(84, "div", 33);
      \u0275\u0275domElement(85, "iframe", 34);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(86, "a", 35)(87, "span");
      \u0275\u0275text(88, "\u{1F5FA}\uFE0F");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(89, "span");
      \u0275\u0275text(90, "Petunjuk Arah");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(91, "div", 36)(92, "p");
      \u0275\u0275text(93, "\xA9 2022-2025 Lafi Swimming Academy. Semua hak dilindungi.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(94, "div", 37)(95, "a", 38);
      \u0275\u0275text(96, "Kebijakan Privasi");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(97, "span");
      \u0275\u0275text(98, "\u2022");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(99, "a", 38);
      \u0275\u0275text(100, "Syarat & Ketentuan");
      \u0275\u0275domElementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275repeater(ctx.mitraLogos.concat(ctx.mitraLogos));
      \u0275\u0275advance(22);
      \u0275\u0275repeater(ctx.socialLinks);
      \u0275\u0275advance(22);
      \u0275\u0275repeater(ctx.homePrograms());
    }
  }, dependencies: [CommonModule], styles: ['@charset "UTF-8";\n\n\n\n.mitra-section[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #1a1a2e 0%,\n      #16213e 100%);\n  padding: 4rem 0;\n  overflow: hidden;\n  position: relative;\n}\n.mitra-section[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-image:\n    radial-gradient(\n      circle at 20% 50%,\n      rgba(255, 255, 255, 0.05) 0%,\n      transparent 50%),\n    radial-gradient(\n      circle at 80% 50%,\n      rgba(59, 111, 173, 0.1) 0%,\n      transparent 50%);\n  pointer-events: none;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 2rem;\n  position: relative;\n  z-index: 1;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 3rem;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  color: white;\n  margin: 0 0 0.5rem 0;\n  font-weight: 700;\n}\n@media (max-width: 768px) {\n  .mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 1.1rem;\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  overflow: hidden;\n  padding: 2rem 0;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]::before, \n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 200px;\n  z-index: 2;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]::before, \n   .mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]::after {\n    width: 50px;\n  }\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]::before {\n  left: 0;\n  background:\n    linear-gradient(\n      to right,\n      #1a1a2e,\n      transparent);\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]::after {\n  right: 0;\n  background:\n    linear-gradient(\n      to left,\n      #1a1a2e,\n      transparent);\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4rem;\n  animation: _ngcontent-%COMP%_scroll 30s linear infinite;\n  width: fit-content;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%]:hover {\n  animation-play-state: paused;\n}\n@media (max-width: 768px) {\n  .mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%] {\n    gap: 2rem;\n  }\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%]   .mitra-logo-wrapper[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 180px;\n  height: 100px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 16px;\n  padding: 1.5rem;\n  border: 2px solid rgba(255, 255, 255, 0.1);\n  transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  position: relative;\n  overflow: hidden;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%]   .mitra-logo-wrapper[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: -2px;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  border-radius: 16px;\n  opacity: 0;\n  filter: blur(10px);\n  z-index: -1;\n  transition: opacity 0.5s ease;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%]   .mitra-logo-wrapper[_ngcontent-%COMP%]   .mitra-logo[_ngcontent-%COMP%] {\n  max-width: 100%;\n  max-height: 100%;\n  object-fit: contain;\n  filter: grayscale(100%) brightness(200%);\n  transition: all 0.5s ease;\n  opacity: 0.6;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%]   .mitra-logo-wrapper[_ngcontent-%COMP%]:hover {\n  transform: scale(1.15) translateY(-10px);\n  background: rgba(255, 255, 255, 0.15);\n  border-color: rgba(59, 111, 173, 0.8);\n  box-shadow: 0 10px 40px rgba(59, 111, 173, 0.6);\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%]   .mitra-logo-wrapper[_ngcontent-%COMP%]:hover::before {\n  opacity: 1;\n}\n.mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%]   .mitra-logo-wrapper[_ngcontent-%COMP%]:hover   .mitra-logo[_ngcontent-%COMP%] {\n  filter: grayscale(0%) brightness(100%);\n  opacity: 1;\n}\n@media (max-width: 768px) {\n  .mitra-section[_ngcontent-%COMP%]   .mitra-container[_ngcontent-%COMP%]   .mitra-slider[_ngcontent-%COMP%]   .mitra-track[_ngcontent-%COMP%]   .mitra-logo-wrapper[_ngcontent-%COMP%] {\n    width: 140px;\n    height: 80px;\n    padding: 1rem;\n  }\n}\n@keyframes _ngcontent-%COMP%_scroll {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(calc(-1080px - 24rem));\n  }\n}\n.footer[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #1a3a52 0%,\n      #0f2537 100%);\n  color: rgba(255, 255, 255, 0.9);\n  position: relative;\n  padding-top: 0;\n}\n.footer[_ngcontent-%COMP%]   .footer-wave[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 100px;\n  margin-bottom: -1px;\n}\n.footer[_ngcontent-%COMP%]   .footer-wave[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  fill: #1a3a52;\n}\n@media (max-width: 768px) {\n  .footer[_ngcontent-%COMP%]   .footer-wave[_ngcontent-%COMP%] {\n    height: 60px;\n  }\n}\n.footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 4rem 2rem 2rem;\n}\n@media (max-width: 768px) {\n  .footer[_ngcontent-%COMP%]   .footer-container[_ngcontent-%COMP%] {\n    padding: 3rem 1rem 2rem;\n  }\n}\n.footer[_ngcontent-%COMP%]   .footer-content[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr 1.5fr;\n  gap: 3rem;\n  margin-bottom: 3rem;\n}\n@media (max-width: 968px) {\n  .footer[_ngcontent-%COMP%]   .footer-content[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 2rem;\n  }\n}\n@media (max-width: 640px) {\n  .footer[_ngcontent-%COMP%]   .footer-content[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.footer[_ngcontent-%COMP%]   .footer-section[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 1.2rem;\n  margin: 0 0 1.5rem 0;\n  font-weight: 700;\n  position: relative;\n  padding-bottom: 0.75rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-section[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  width: 40px;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      #3b6fad,\n      #6199c4);\n  border-radius: 2px;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .footer-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .footer-brand[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 10px;\n  border: 2px solid #3b6fad;\n  box-shadow: 0 4px 15px rgba(59, 111, 173, 0.3);\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .footer-brand[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: white;\n  margin: 0;\n  font-weight: 600;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .footer-brand[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .footer-description[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  line-height: 1.8;\n  margin-bottom: 1.5rem;\n  font-size: 0.95rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%] {\n  width: 45px;\n  height: 45px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.1);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-decoration: none;\n  font-size: 1.25rem;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  border: 2px solid rgba(255, 255, 255, 0.2);\n  position: relative;\n  overflow: hidden;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  transition: all 0.2s ease;\n  position: relative;\n  z-index: 2;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  z-index: 1;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px) scale(1.1);\n  border-color: transparent;\n  box-shadow: 0 8px 20px rgba(59, 111, 173, 0.4);\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]:hover::before {\n  opacity: 1;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  transform: scale(1.2);\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]:nth-child(1):hover::before {\n  background: #1877F2;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]:nth-child(2):hover::before {\n  background:\n    linear-gradient(\n      45deg,\n      #F58529,\n      #DD2A7B,\n      #8134AF,\n      #515BD4);\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]:nth-child(3):hover::before {\n  background: #FF0000;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]:nth-child(4):hover::before {\n  background: #000000;\n}\n.footer[_ngcontent-%COMP%]   .footer-about[_ngcontent-%COMP%]   .social-icons[_ngcontent-%COMP%]   .social-icon[_ngcontent-%COMP%]:nth-child(5):hover::before {\n  background: #25D366;\n}\n.footer[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.footer[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin-bottom: 0.75rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  text-decoration: none;\n  font-size: 0.95rem;\n  transition: all 0.3s ease;\n  display: inline-block;\n  position: relative;\n}\n.footer[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::before {\n  content: "\\2192";\n  position: absolute;\n  left: -20px;\n  opacity: 0;\n  transition: all 0.3s ease;\n  color: #3b6fad;\n}\n.footer[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: white;\n  padding-left: 20px;\n}\n.footer[_ngcontent-%COMP%]   .footer-links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover::before {\n  opacity: 1;\n  left: 0;\n}\n.footer[_ngcontent-%COMP%]   .footer-location[_ngcontent-%COMP%]   .location-info[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-location[_ngcontent-%COMP%]   .location-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.95rem;\n  line-height: 1.6;\n  margin-bottom: 1rem;\n  display: flex;\n  gap: 0.75rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-location[_ngcontent-%COMP%]   .location-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  flex-shrink: 0;\n  color: #3b6fad;\n}\n.footer[_ngcontent-%COMP%]   .footer-location[_ngcontent-%COMP%]   .location-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.7);\n  text-decoration: none;\n  transition: color 0.3s ease;\n}\n.footer[_ngcontent-%COMP%]   .footer-location[_ngcontent-%COMP%]   .location-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: white;\n}\n.footer[_ngcontent-%COMP%]   .footer-location[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);\n  border: 2px solid rgba(255, 255, 255, 0.1);\n  margin-top: 1rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-location[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%]   iframe[_ngcontent-%COMP%] {\n  display: block;\n  filter: grayscale(20%);\n  transition: filter 0.3s ease;\n}\n.footer[_ngcontent-%COMP%]   .footer-location[_ngcontent-%COMP%]   .map-container[_ngcontent-%COMP%]   iframe[_ngcontent-%COMP%]:hover {\n  filter: grayscale(0%);\n}\n.footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%] {\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  padding-top: 2rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.9rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%]   .footer-legal[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  font-size: 0.9rem;\n}\n.footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%]   .footer-legal[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.6);\n  text-decoration: none;\n  transition: color 0.3s ease;\n}\n.footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%]   .footer-legal[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: white;\n}\n.footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%]   .footer-legal[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.3);\n}\n@media (max-width: 640px) {\n  .footer[_ngcontent-%COMP%]   .footer-bottom[_ngcontent-%COMP%] {\n    flex-direction: column;\n    text-align: center;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=footer.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Footer, [{
    type: Component,
    args: [{ selector: "app-footer", standalone: true, imports: [CommonModule], template: '<!-- Running Mitra Logos Section -->\r\n<section class="mitra-section">\r\n  <div class="mitra-container">\r\n    <div class="mitra-header">\r\n      <h3>Mitra & Kerja Sama</h3>\r\n      <p>Didukung oleh lembaga dan organisasi terpercaya</p>\r\n    </div>\r\n\r\n    <div class="mitra-slider">\r\n      <div class="mitra-track">\r\n        <!-- Mitra Logos (Loop) -->\r\n  @for (logo of mitraLogos.concat(mitraLogos); track $index) {\r\n          <div class="mitra-logo-wrapper">\r\n            <img [src]="logo.path" \r\n                 [alt]="logo.name"\r\n                 class="mitra-logo">\r\n          </div>\r\n        }\r\n      </div>\r\n    </div>\r\n  </div>\r\n</section>\r\n\r\n<!-- Footer Section -->\r\n<footer class="footer">\r\n  <!-- Wave Divider -->\r\n  <div class="footer-wave">\r\n    <svg viewBox="0 0 1200 120" preserveAspectRatio="none">\r\n      <path\r\n        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z">\r\n      </path>\r\n    </svg>\r\n  </div>\r\n\r\n  <div class="footer-container">\r\n    <div class="footer-content">\r\n      <!-- About Section -->\r\n      <div class="footer-section footer-about">\r\n        <div class="footer-brand">\r\n          <div class="brand-logo">\r\n            <img src="/assets/icon/logo.png" alt="Lafi Swimming Academy">\r\n          </div>\r\n          <h3><strong>Lafi</strong> Swimming Academy</h3>\r\n        </div>\r\n        <p class="footer-description">\r\n          Akademi renang profesional terpercaya di Surabaya sejak 2022. Kami berkomitmen\r\n          memberikan pembelajaran renang berkualitas dengan fasilitas modern dan instruktur\r\n          profesional bersertifikat untuk semua usia dari baby swimming hingga dewasa.\r\n        </p>\r\n\r\n        <!-- Social Media Links -->\r\n        <!-- Social Media Links Section -->\r\n        <div class="social-links">\r\n          <h3>Ikuti Kami</h3>\r\n          <div class="social-icons">\r\n            @for (social of socialLinks; track social.name) {\r\n            <a [href]="social.url" target="_blank" rel="noopener noreferrer" class="social-icon"\r\n              [attr.aria-label]="social.name" [title]="social.name">\r\n              <i [class]="social.icon"></i>\r\n            </a>\r\n            }\r\n          </div>\r\n        </div>\r\n      </div>\r\n\r\n      <!-- Quick Links -->\r\n      <div class="footer-section">\r\n        <h4>Tautan Cepat</h4>\r\n        <ul class="footer-links">\r\n          <li><a href="#hero">Beranda</a></li>\r\n          <li><a href="#about">Tentang Kami</a></li>\r\n          <li><a href="#pricing">Program & Harga</a></li>\r\n          <li><a href="#contact">Hubungi Kami</a></li>\r\n        </ul>\r\n      </div>\r\n\r\n      <!-- Programs (Dinamis dari Konfigurasi Kelas) -->\r\n      <div class="footer-section">\r\n        <h4>Program Kami</h4>\r\n        <ul class="footer-links">\r\n          @for (prog of homePrograms(); track prog.code) {\r\n          <li><a href="#pricing">{{ prog.name }}</a></li>\r\n          } @empty {\r\n          <li><a href="#pricing">Private Training</a></li>\r\n          <li><a href="#pricing">Semi Private Training</a></li>\r\n          <li><a href="#pricing">Group Class</a></li>\r\n          }\r\n        </ul>\r\n      </div>\r\n\r\n      <!-- Location Section -->\r\n      <div class="footer-section footer-location">\r\n        <h4>Lokasi Kami</h4>\r\n        <div class="location-info">\r\n          <p class="address">\r\n            <span class="icon">\u{1F4CD}</span>\r\n            <span>\r\n              Jl. Raya Lidah Kulon No.309<br>\r\n              Lidah Kulon, Kec. Lakarsantri<br>\r\n              Surabaya, Jawa Timur 60213\r\n            </span>\r\n          </p>\r\n          <p class="contact">\r\n            <span class="icon">\u{1F4DE}</span>\r\n            <a href="tel:+6282140044677">0821-4004-4677</a>\r\n          </p>\r\n          <p class="contact">\r\n            <span class="icon">\u23F0</span>\r\n            <span>Buka: 08.00 - 17.00 WIB</span>\r\n          </p>\r\n          <p class="contact">\r\n            <span class="icon">\u{1F4F1}</span>\r\n            <a href="https://wa.me/6282140044677?text=Halo%20Lafi%20Swimming%20Academy%20%F0%9F%8F%8A" target="_blank">\r\n              WhatsApp Kami\r\n            </a>\r\n          </p>\r\n        </div>\r\n\r\n        <!-- Google Maps Embed -->\r\n        <div class="map-container">\r\n          <iframe\r\n            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.283!2d112.7063!3d-7.3187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fb3c1abc88d1%3A0x19c1c1c1c1c1c1c5!2sLafi%20Swimming%20Academy!5e0!3m2!1sen!2sid!4v1729563827491"\r\n            width="100%" height="200" style="border:0;" allowfullscreen="" loading="lazy"\r\n            referrerpolicy="no-referrer-when-downgrade">\r\n          </iframe>\r\n        </div>\r\n\r\n        <!-- Link to Google Maps -->\r\n        <a href="https://goo.gl/maps/LafiSwimmingAcademy" target="_blank" class="btn-directions">\r\n          <span>\u{1F5FA}\uFE0F</span>\r\n          <span>Petunjuk Arah</span>\r\n        </a>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Footer Bottom -->\r\n    <div class="footer-bottom">\r\n      <p>&copy; 2022-2025 Lafi Swimming Academy. Semua hak dilindungi.</p>\r\n      <div class="footer-legal">\r\n        <a href="#">Kebijakan Privasi</a>\r\n        <span>\u2022</span>\r\n        <a href="#">Syarat & Ketentuan</a>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</footer>', styles: ['@charset "UTF-8";\n\n/* src/app/components/footer/footer.scss */\n.mitra-section {\n  background:\n    linear-gradient(\n      135deg,\n      #1a1a2e 0%,\n      #16213e 100%);\n  padding: 4rem 0;\n  overflow: hidden;\n  position: relative;\n}\n.mitra-section::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-image:\n    radial-gradient(\n      circle at 20% 50%,\n      rgba(255, 255, 255, 0.05) 0%,\n      transparent 50%),\n    radial-gradient(\n      circle at 80% 50%,\n      rgba(59, 111, 173, 0.1) 0%,\n      transparent 50%);\n  pointer-events: none;\n}\n.mitra-section .mitra-container {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 2rem;\n  position: relative;\n  z-index: 1;\n}\n.mitra-section .mitra-container .mitra-header {\n  text-align: center;\n  margin-bottom: 3rem;\n}\n.mitra-section .mitra-container .mitra-header h3 {\n  font-size: 2rem;\n  color: white;\n  margin: 0 0 0.5rem 0;\n  font-weight: 700;\n}\n@media (max-width: 768px) {\n  .mitra-section .mitra-container .mitra-header h3 {\n    font-size: 1.5rem;\n  }\n}\n.mitra-section .mitra-container .mitra-header p {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 1.1rem;\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .mitra-section .mitra-container .mitra-header p {\n    font-size: 1rem;\n  }\n}\n.mitra-section .mitra-container .mitra-slider {\n  position: relative;\n  width: 100%;\n  overflow: hidden;\n  padding: 2rem 0;\n}\n.mitra-section .mitra-container .mitra-slider::before,\n.mitra-section .mitra-container .mitra-slider::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 200px;\n  z-index: 2;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .mitra-section .mitra-container .mitra-slider::before,\n  .mitra-section .mitra-container .mitra-slider::after {\n    width: 50px;\n  }\n}\n.mitra-section .mitra-container .mitra-slider::before {\n  left: 0;\n  background:\n    linear-gradient(\n      to right,\n      #1a1a2e,\n      transparent);\n}\n.mitra-section .mitra-container .mitra-slider::after {\n  right: 0;\n  background:\n    linear-gradient(\n      to left,\n      #1a1a2e,\n      transparent);\n}\n.mitra-section .mitra-container .mitra-slider .mitra-track {\n  display: flex;\n  gap: 4rem;\n  animation: scroll 30s linear infinite;\n  width: fit-content;\n}\n.mitra-section .mitra-container .mitra-slider .mitra-track:hover {\n  animation-play-state: paused;\n}\n@media (max-width: 768px) {\n  .mitra-section .mitra-container .mitra-slider .mitra-track {\n    gap: 2rem;\n  }\n}\n.mitra-section .mitra-container .mitra-slider .mitra-track .mitra-logo-wrapper {\n  flex-shrink: 0;\n  width: 180px;\n  height: 100px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 16px;\n  padding: 1.5rem;\n  border: 2px solid rgba(255, 255, 255, 0.1);\n  transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  position: relative;\n  overflow: hidden;\n}\n.mitra-section .mitra-container .mitra-slider .mitra-track .mitra-logo-wrapper::before {\n  content: "";\n  position: absolute;\n  inset: -2px;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  border-radius: 16px;\n  opacity: 0;\n  filter: blur(10px);\n  z-index: -1;\n  transition: opacity 0.5s ease;\n}\n.mitra-section .mitra-container .mitra-slider .mitra-track .mitra-logo-wrapper .mitra-logo {\n  max-width: 100%;\n  max-height: 100%;\n  object-fit: contain;\n  filter: grayscale(100%) brightness(200%);\n  transition: all 0.5s ease;\n  opacity: 0.6;\n}\n.mitra-section .mitra-container .mitra-slider .mitra-track .mitra-logo-wrapper:hover {\n  transform: scale(1.15) translateY(-10px);\n  background: rgba(255, 255, 255, 0.15);\n  border-color: rgba(59, 111, 173, 0.8);\n  box-shadow: 0 10px 40px rgba(59, 111, 173, 0.6);\n}\n.mitra-section .mitra-container .mitra-slider .mitra-track .mitra-logo-wrapper:hover::before {\n  opacity: 1;\n}\n.mitra-section .mitra-container .mitra-slider .mitra-track .mitra-logo-wrapper:hover .mitra-logo {\n  filter: grayscale(0%) brightness(100%);\n  opacity: 1;\n}\n@media (max-width: 768px) {\n  .mitra-section .mitra-container .mitra-slider .mitra-track .mitra-logo-wrapper {\n    width: 140px;\n    height: 80px;\n    padding: 1rem;\n  }\n}\n@keyframes scroll {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(calc(-1080px - 24rem));\n  }\n}\n.footer {\n  background:\n    linear-gradient(\n      135deg,\n      #1a3a52 0%,\n      #0f2537 100%);\n  color: rgba(255, 255, 255, 0.9);\n  position: relative;\n  padding-top: 0;\n}\n.footer .footer-wave {\n  position: relative;\n  width: 100%;\n  height: 100px;\n  margin-bottom: -1px;\n}\n.footer .footer-wave svg {\n  width: 100%;\n  height: 100%;\n  fill: #1a3a52;\n}\n@media (max-width: 768px) {\n  .footer .footer-wave {\n    height: 60px;\n  }\n}\n.footer .footer-container {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 4rem 2rem 2rem;\n}\n@media (max-width: 768px) {\n  .footer .footer-container {\n    padding: 3rem 1rem 2rem;\n  }\n}\n.footer .footer-content {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr 1.5fr;\n  gap: 3rem;\n  margin-bottom: 3rem;\n}\n@media (max-width: 968px) {\n  .footer .footer-content {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 2rem;\n  }\n}\n@media (max-width: 640px) {\n  .footer .footer-content {\n    grid-template-columns: 1fr;\n  }\n}\n.footer .footer-section h4 {\n  color: white;\n  font-size: 1.2rem;\n  margin: 0 0 1.5rem 0;\n  font-weight: 700;\n  position: relative;\n  padding-bottom: 0.75rem;\n}\n.footer .footer-section h4::after {\n  content: "";\n  position: absolute;\n  left: 0;\n  bottom: 0;\n  width: 40px;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      #3b6fad,\n      #6199c4);\n  border-radius: 2px;\n}\n.footer .footer-about .footer-brand {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n}\n.footer .footer-about .footer-brand .brand-logo img {\n  width: 50px;\n  height: 50px;\n  border-radius: 10px;\n  border: 2px solid #3b6fad;\n  box-shadow: 0 4px 15px rgba(59, 111, 173, 0.3);\n}\n.footer .footer-about .footer-brand h3 {\n  font-size: 1.5rem;\n  color: white;\n  margin: 0;\n  font-weight: 600;\n}\n.footer .footer-about .footer-brand h3 strong {\n  font-weight: 800;\n}\n.footer .footer-about .footer-description {\n  color: rgba(255, 255, 255, 0.7);\n  line-height: 1.8;\n  margin-bottom: 1.5rem;\n  font-size: 0.95rem;\n}\n.footer .footer-about .social-icons {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n.footer .footer-about .social-icons .social-icon {\n  width: 45px;\n  height: 45px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.1);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-decoration: none;\n  font-size: 1.25rem;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  border: 2px solid rgba(255, 255, 255, 0.2);\n  position: relative;\n  overflow: hidden;\n}\n.footer .footer-about .social-icons .social-icon i {\n  transition: all 0.2s ease;\n  position: relative;\n  z-index: 2;\n}\n.footer .footer-about .social-icons .social-icon::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  z-index: 1;\n}\n.footer .footer-about .social-icons .social-icon:hover {\n  transform: translateY(-5px) scale(1.1);\n  border-color: transparent;\n  box-shadow: 0 8px 20px rgba(59, 111, 173, 0.4);\n}\n.footer .footer-about .social-icons .social-icon:hover::before {\n  opacity: 1;\n}\n.footer .footer-about .social-icons .social-icon:hover i {\n  transform: scale(1.2);\n}\n.footer .footer-about .social-icons .social-icon:nth-child(1):hover::before {\n  background: #1877F2;\n}\n.footer .footer-about .social-icons .social-icon:nth-child(2):hover::before {\n  background:\n    linear-gradient(\n      45deg,\n      #F58529,\n      #DD2A7B,\n      #8134AF,\n      #515BD4);\n}\n.footer .footer-about .social-icons .social-icon:nth-child(3):hover::before {\n  background: #FF0000;\n}\n.footer .footer-about .social-icons .social-icon:nth-child(4):hover::before {\n  background: #000000;\n}\n.footer .footer-about .social-icons .social-icon:nth-child(5):hover::before {\n  background: #25D366;\n}\n.footer .footer-links {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.footer .footer-links li {\n  margin-bottom: 0.75rem;\n}\n.footer .footer-links li a {\n  color: rgba(255, 255, 255, 0.7);\n  text-decoration: none;\n  font-size: 0.95rem;\n  transition: all 0.3s ease;\n  display: inline-block;\n  position: relative;\n}\n.footer .footer-links li a::before {\n  content: "\\2192";\n  position: absolute;\n  left: -20px;\n  opacity: 0;\n  transition: all 0.3s ease;\n  color: #3b6fad;\n}\n.footer .footer-links li a:hover {\n  color: white;\n  padding-left: 20px;\n}\n.footer .footer-links li a:hover::before {\n  opacity: 1;\n  left: 0;\n}\n.footer .footer-location .location-info {\n  margin-bottom: 1.5rem;\n}\n.footer .footer-location .location-info p {\n  color: rgba(255, 255, 255, 0.7);\n  font-size: 0.95rem;\n  line-height: 1.6;\n  margin-bottom: 1rem;\n  display: flex;\n  gap: 0.75rem;\n}\n.footer .footer-location .location-info p .icon {\n  font-size: 1.2rem;\n  flex-shrink: 0;\n  color: #3b6fad;\n}\n.footer .footer-location .location-info p a {\n  color: rgba(255, 255, 255, 0.7);\n  text-decoration: none;\n  transition: color 0.3s ease;\n}\n.footer .footer-location .location-info p a:hover {\n  color: white;\n}\n.footer .footer-location .map-container {\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);\n  border: 2px solid rgba(255, 255, 255, 0.1);\n  margin-top: 1rem;\n}\n.footer .footer-location .map-container iframe {\n  display: block;\n  filter: grayscale(20%);\n  transition: filter 0.3s ease;\n}\n.footer .footer-location .map-container iframe:hover {\n  filter: grayscale(0%);\n}\n.footer .footer-bottom {\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  padding-top: 2rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.footer .footer-bottom p {\n  margin: 0;\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 0.9rem;\n}\n.footer .footer-bottom .footer-legal {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  font-size: 0.9rem;\n}\n.footer .footer-bottom .footer-legal a {\n  color: rgba(255, 255, 255, 0.6);\n  text-decoration: none;\n  transition: color 0.3s ease;\n}\n.footer .footer-bottom .footer-legal a:hover {\n  color: white;\n}\n.footer .footer-bottom .footer-legal span {\n  color: rgba(255, 255, 255, 0.3);\n}\n@media (max-width: 640px) {\n  .footer .footer-bottom {\n    flex-direction: column;\n    text-align: center;\n  }\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=footer.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Footer, { className: "Footer", filePath: "src/app/components/footer/footer.ts", lineNumber: 26 });
})();

// src/app/components/nav/nav.ts
var Nav = class _Nav {
  router;
  isMenuOpen = signal(false, ...ngDevMode ? [{ debugName: "isMenuOpen" }] : []);
  isScrolled = signal(false, ...ngDevMode ? [{ debugName: "isScrolled" }] : []);
  constructor(router) {
    this.router = router;
  }
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }
  toggleMenu() {
    this.isMenuOpen.update((value) => !value);
  }
  closeMenu() {
    this.isMenuOpen.set(false);
  }
  scrollToSection(event, sectionId) {
    event.preventDefault();
    this.closeMenu();
    setTimeout(() => {
      const element = document.querySelector(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }, 150);
  }
  navigateToLogin(event) {
    event.preventDefault();
    this.closeMenu();
    this.router.navigate(["/login"]);
  }
  navigateToRegistration(event) {
    event.preventDefault();
    this.isMenuOpen.set(false);
    this.router.navigate(["/registration"]);
  }
  static \u0275fac = function Nav_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Nav)(\u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Nav, selectors: [["app-nav"]], hostBindings: function Nav_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("scroll", function Nav_scroll_HostBindingHandler() {
        return ctx.onWindowScroll();
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 75, vars: 6, consts: [[1, "navbar"], [1, "nav-container"], ["href", "#home", 1, "nav-brand", 3, "click"], [1, "brand-logos-row"], [1, "brand-logo", "lafi-logo"], ["src", "/assets/icon/logo.png", "alt", "Lafi Swimming Academy"], [1, "brand-logo", "ssi-logo"], ["src", "/assets/icon/ssilogo.png", "alt", "SSI Swim Schools International"], [1, "brand-text-row"], [1, "brand-name"], [1, "verified-tag"], ["aria-label", "Toggle navigation menu", 1, "nav-toggle", 3, "click"], [1, "nav-menu"], ["href", "#home", 3, "click"], [1, "nav-icon"], ["href", "#about", 3, "click"], ["href", "#programs", 3, "click"], ["href", "#pricing", 3, "click"], ["href", "#coaches", 3, "click"], ["href", "#news", 3, "click"], [1, "new-badge"], [1, "login-link", 3, "click"], [1, "login-icon"], [1, "floating-actions"], ["title", "Daftar Siswa", 1, "fab", "fab-register", 3, "click"], [1, "fab-icon"], [1, "fab-text"], ["href", "https://wa.me/6282140044677?text=Halo%20Lafi%20Swimming%20Academy%2C%20saya%20ingin%20bertanya", "target", "_blank", "title", "Hubungi via WhatsApp", 1, "fab", "fab-whatsapp"], ["viewBox", "0 0 24 24", "fill", "currentColor"], ["d", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"]], template: function Nav_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "nav", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275domListener("click", function Nav_Template_a_click_2_listener($event) {
        return ctx.scrollToSection($event, "#home");
      });
      \u0275\u0275domElementStart(3, "div", 3)(4, "div", 4);
      \u0275\u0275domElement(5, "img", 5);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(6, "div", 6);
      \u0275\u0275domElement(7, "img", 7);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(8, "div", 8)(9, "span", 9)(10, "strong");
      \u0275\u0275text(11, "Lafi Swimming Academy");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(12, "span", 10);
      \u0275\u0275text(13, "\u2713 SSI Verified");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(14, "button", 11);
      \u0275\u0275domListener("click", function Nav_Template_button_click_14_listener() {
        return ctx.toggleMenu();
      });
      \u0275\u0275domElement(15, "span")(16, "span")(17, "span");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "ul", 12)(19, "li")(20, "a", 13);
      \u0275\u0275domListener("click", function Nav_Template_a_click_20_listener($event) {
        return ctx.scrollToSection($event, "#home");
      });
      \u0275\u0275domElementStart(21, "span", 14);
      \u0275\u0275text(22, "\u{1F3E0}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(23, "span");
      \u0275\u0275text(24, "Beranda");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(25, "li")(26, "a", 15);
      \u0275\u0275domListener("click", function Nav_Template_a_click_26_listener($event) {
        return ctx.scrollToSection($event, "#about");
      });
      \u0275\u0275domElementStart(27, "span", 14);
      \u0275\u0275text(28, "\u2139\uFE0F");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(29, "span");
      \u0275\u0275text(30, "Tentang");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(31, "li")(32, "a", 16);
      \u0275\u0275domListener("click", function Nav_Template_a_click_32_listener($event) {
        return ctx.scrollToSection($event, "#programs");
      });
      \u0275\u0275domElementStart(33, "span", 14);
      \u0275\u0275text(34, "\u{1F3CA}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(35, "span");
      \u0275\u0275text(36, "Program");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(37, "li")(38, "a", 17);
      \u0275\u0275domListener("click", function Nav_Template_a_click_38_listener($event) {
        return ctx.scrollToSection($event, "#pricing");
      });
      \u0275\u0275domElementStart(39, "span", 14);
      \u0275\u0275text(40, "\u{1F4B0}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(41, "span");
      \u0275\u0275text(42, "Harga");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(43, "li")(44, "a", 18);
      \u0275\u0275domListener("click", function Nav_Template_a_click_44_listener($event) {
        return ctx.scrollToSection($event, "#coaches");
      });
      \u0275\u0275domElementStart(45, "span", 14);
      \u0275\u0275text(46, "\u{1F468}\u200D\u{1F3EB}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(47, "span");
      \u0275\u0275text(48, "Pelatih");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(49, "li")(50, "a", 19);
      \u0275\u0275domListener("click", function Nav_Template_a_click_50_listener($event) {
        return ctx.scrollToSection($event, "#news");
      });
      \u0275\u0275domElementStart(51, "span", 14);
      \u0275\u0275text(52, "\u{1F4F0}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(53, "span");
      \u0275\u0275text(54, "Berita");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(55, "span", 20);
      \u0275\u0275text(56, "New");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(57, "li")(58, "a", 21);
      \u0275\u0275domListener("click", function Nav_Template_a_click_58_listener($event) {
        return ctx.navigateToLogin($event);
      });
      \u0275\u0275domElementStart(59, "span", 22);
      \u0275\u0275text(60, "\u{1F510}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(61, "span");
      \u0275\u0275text(62, "Login");
      \u0275\u0275domElementEnd()()()()()();
      \u0275\u0275domElementStart(63, "div", 23)(64, "button", 24);
      \u0275\u0275domListener("click", function Nav_Template_button_click_64_listener($event) {
        return ctx.navigateToRegistration($event);
      });
      \u0275\u0275domElementStart(65, "span", 25);
      \u0275\u0275text(66, "\u{1F4DD}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(67, "span", 26);
      \u0275\u0275text(68, "Daftar");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(69, "a", 27)(70, "span", 25);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(71, "svg", 28);
      \u0275\u0275domElement(72, "path", 29);
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(73, "span", 26);
      \u0275\u0275text(74, "Hubungi");
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("scrolled", ctx.isScrolled());
      \u0275\u0275advance(14);
      \u0275\u0275classProp("active", ctx.isMenuOpen());
      \u0275\u0275advance(4);
      \u0275\u0275classProp("active", ctx.isMenuOpen());
    }
  }, dependencies: [CommonModule], styles: ['\n\n.navbar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  background: rgba(255, 255, 255, 0.95);\n  -webkit-backdrop-filter: blur(15px);\n  backdrop-filter: blur(15px);\n  box-shadow: 0 2px 20px rgba(59, 111, 173, 0.08);\n  z-index: 1000;\n  transition: all 0.3s ease;\n  border-bottom: 1px solid rgba(59, 111, 173, 0.1);\n}\n.navbar.scrolled[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.98);\n  box-shadow: 0 4px 30px rgba(59, 111, 173, 0.15);\n}\n.navbar.scrolled[_ngcontent-%COMP%]   .nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.lafi-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n}\n.navbar.scrolled[_ngcontent-%COMP%]   .nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.ssi-logo[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 28px;\n}\n.navbar.scrolled[_ngcontent-%COMP%]   .nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%]   .brand-name[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n}\n.navbar.scrolled[_ngcontent-%COMP%]   .nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%]   .verified-tag[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n}\n.nav-container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 30px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  height: 90px;\n}\n@media (max-width: 768px) {\n  .nav-container[_ngcontent-%COMP%] {\n    padding: 0 20px;\n    height: 80px;\n  }\n}\n.nav-brand[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  text-decoration: none;\n  transition: transform 0.3s ease;\n  padding: 8px 12px;\n  border-radius: 12px;\n}\n.nav-brand[_ngcontent-%COMP%]:hover {\n  transform: scale(1.05);\n  background: rgba(59, 111, 173, 0.05);\n}\n.nav-brand[_ngcontent-%COMP%]:hover   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.lafi-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.1) rotate(5deg);\n}\n.nav-brand[_ngcontent-%COMP%]:hover   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.ssi-logo[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo[_ngcontent-%COMP%] {\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.lafi-logo[_ngcontent-%COMP%] {\n  position: relative;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.lafi-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  object-fit: cover;\n  border: 2px solid #3b6fad;\n  box-shadow: 0 4px 15px rgba(59, 111, 173, 0.3);\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  background: white;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.lafi-logo[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -3px;\n  left: -3px;\n  right: -3px;\n  bottom: -3px;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  border-radius: 14px;\n  opacity: 0;\n  z-index: -1;\n  transition: opacity 0.3s ease;\n  filter: blur(8px);\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.lafi-logo[_ngcontent-%COMP%]:hover::after {\n  opacity: 0.6;\n}\n@media (max-width: 768px) {\n  .nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.lafi-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 42px;\n  }\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.ssi-logo[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 34px;\n  background: #000000;\n  border-radius: 6px;\n  padding: 4px 6px;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  position: relative;\n  overflow: hidden;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.ssi-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.ssi-logo[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background:\n    linear-gradient(\n      45deg,\n      transparent 30%,\n      rgba(255, 255, 255, 0.15) 50%,\n      transparent 70%);\n  animation: _ngcontent-%COMP%_shine 3s infinite;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .nav-brand[_ngcontent-%COMP%]   .brand-logos-row[_ngcontent-%COMP%]   .brand-logo.ssi-logo[_ngcontent-%COMP%] {\n    width: 52px;\n    height: 30px;\n    padding: 3px 5px;\n  }\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n  text-align: center;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%]   .brand-name[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  font-weight: 600;\n  color: #3b6fad;\n  line-height: 1;\n  white-space: nowrap;\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%]   .brand-name[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n}\n@media (max-width: 768px) {\n  .nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%]   .brand-name[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n.nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%]   .verified-tag[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #4caf50;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 8px;\n  background: rgba(76, 175, 80, 0.1);\n  border-radius: 10px;\n}\n@media (max-width: 480px) {\n  .nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%]   .brand-name[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n  }\n  .nav-brand[_ngcontent-%COMP%]   .brand-text-row[_ngcontent-%COMP%]   .verified-tag[_ngcontent-%COMP%] {\n    font-size: 0.65rem;\n    padding: 1px 6px;\n  }\n}\n.nav-toggle[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  border: 2px solid #3b6fad;\n  border-radius: 10px;\n  cursor: pointer;\n  padding: 8px;\n  gap: 5px;\n  transition: all 0.3s ease;\n}\n.nav-toggle[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 3px;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  border-radius: 2px;\n  transition: all 0.3s ease;\n}\n.nav-toggle[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  transform: scale(1.05);\n}\n.nav-toggle[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%] {\n  background: white;\n}\n.nav-toggle.active[_ngcontent-%COMP%] {\n  background: #3b6fad;\n}\n.nav-toggle.active[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: white;\n}\n.nav-toggle.active[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(1) {\n  transform: rotate(45deg) translate(8px, 8px);\n}\n.nav-toggle.active[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2) {\n  opacity: 0;\n}\n.nav-toggle.active[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3) {\n  transform: rotate(-45deg) translate(7px, -7px);\n}\n@media (max-width: 968px) {\n  .nav-toggle[_ngcontent-%COMP%] {\n    display: flex;\n  }\n}\n.nav-menu[_ngcontent-%COMP%] {\n  display: flex;\n  list-style: none;\n  gap: 30px;\n  align-items: center;\n  margin: 0;\n  padding: 0;\n}\n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: #5a6c7d;\n  font-weight: 600;\n  font-size: 1rem;\n  padding: 10px 4px;\n  position: relative;\n  transition: all 0.3s ease;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  transition: transform 0.3s ease;\n}\n@media (min-width: 969px) {\n  .nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .new-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -8px;\n  right: -12px;\n  background:\n    linear-gradient(\n      135deg,\n      #ff6b6b 0%,\n      #ee5a6f 100%);\n  color: white;\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.4);\n  animation: _ngcontent-%COMP%_newBadgePulse 2s ease-in-out infinite;\n}\n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  bottom: 4px;\n  left: 0;\n  width: 0;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  border-radius: 2px;\n  transition: width 0.3s ease;\n}\n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  color: #3b6fad;\n}\n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%], \n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  transform: scale(1.2);\n}\n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover::after, \n.nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%]::after {\n  width: 100%;\n}\n.nav-menu[_ngcontent-%COMP%]   .login-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border: 2px solid #3b6fad;\n  border-radius: 50px;\n  transition: all 0.3s ease;\n  color: #3b6fad !important;\n}\n.nav-menu[_ngcontent-%COMP%]   .login-link[_ngcontent-%COMP%]   .login-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n}\n.nav-menu[_ngcontent-%COMP%]   .login-link[_ngcontent-%COMP%]::after {\n  display: none;\n}\n.nav-menu[_ngcontent-%COMP%]   .login-link[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white !important;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 15px rgba(59, 111, 173, 0.3);\n}\n@media (max-width: 968px) {\n  .nav-menu[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 80px;\n    left: -100%;\n    flex-direction: column;\n    background: rgba(255, 255, 255, 0.98);\n    -webkit-backdrop-filter: blur(15px);\n    backdrop-filter: blur(15px);\n    width: 100%;\n    padding: 30px 0;\n    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);\n    transition: left 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n    gap: 0;\n    max-height: calc(100vh - 80px);\n    overflow-y: auto;\n  }\n  .nav-menu.active[_ngcontent-%COMP%] {\n    left: 0;\n  }\n  .nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    width: 100%;\n    text-align: center;\n    padding: 12px 0;\n    border-bottom: 1px solid rgba(59, 111, 173, 0.08);\n  }\n  .nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 1.1rem;\n    padding: 12px 20px;\n  }\n  .nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .nav-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]::after {\n    left: 50%;\n    transform: translateX(-50%);\n  }\n  .nav-menu[_ngcontent-%COMP%]   .login-link[_ngcontent-%COMP%] {\n    width: fit-content;\n    margin: 0 auto;\n  }\n}\n.floating-actions[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 30px;\n  right: 30px;\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n  z-index: 999;\n}\n@media (max-width: 768px) {\n  .floating-actions[_ngcontent-%COMP%] {\n    bottom: 20px;\n    right: 20px;\n    gap: 12px;\n  }\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-radius: 50px;\n  border: none;\n  cursor: pointer;\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 1rem;\n  font-family: inherit;\n  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.15);\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  position: relative;\n  overflow: hidden;\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 0;\n  height: 0;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.3);\n  transform: translate(-50%, -50%);\n  transition: width 0.5s ease, height 0.5s ease;\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px) scale(1.05);\n  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.25);\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]:hover::before {\n  width: 300px;\n  height: 300px;\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]:hover   .fab-icon[_ngcontent-%COMP%] {\n  transform: scale(1.2) rotate(10deg);\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]:hover   .fab-text[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]:active {\n  transform: translateY(-2px) scale(1);\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]   .fab-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.3s ease;\n  position: relative;\n  z-index: 1;\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]   .fab-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n}\n.floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]   .fab-text[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  font-family: inherit;\n  transition: transform 0.3s ease;\n  position: relative;\n  z-index: 1;\n  white-space: nowrap;\n}\n@media (max-width: 480px) {\n  .floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]   .fab-text[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.floating-actions[_ngcontent-%COMP%]   .fab.fab-register[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  color: white;\n  animation: _ngcontent-%COMP%_fabBounce 2s ease-in-out infinite;\n}\n.floating-actions[_ngcontent-%COMP%]   .fab.fab-register[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #45a049 0%,\n      #388e3c 100%);\n}\n.floating-actions[_ngcontent-%COMP%]   .fab.fab-whatsapp[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #25d366 0%,\n      #128c7e 100%);\n  color: white;\n  animation: _ngcontent-%COMP%_fabPulse 2s ease-in-out infinite;\n  animation-delay: 0.5s;\n}\n.floating-actions[_ngcontent-%COMP%]   .fab.fab-whatsapp[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #128c7e 0%,\n      #075e54 100%);\n}\n@media (max-width: 480px) {\n  .floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%] {\n    width: 56px;\n    height: 56px;\n    padding: 0;\n    justify-content: center;\n    border-radius: 50%;\n  }\n  .floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%]   .fab-icon[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n  }\n}\n@keyframes _ngcontent-%COMP%_shine {\n  0% {\n    transform: rotate(0deg) translate(-50%, -50%);\n  }\n  100% {\n    transform: rotate(360deg) translate(-50%, -50%);\n  }\n}\n@keyframes _ngcontent-%COMP%_newBadgePulse {\n  0%, 100% {\n    transform: scale(1);\n    box-shadow: 0 2px 8px rgba(255, 107, 107, 0.4);\n  }\n  50% {\n    transform: scale(1.1);\n    box-shadow: 0 3px 12px rgba(255, 107, 107, 0.6);\n  }\n}\n@keyframes _ngcontent-%COMP%_fabBounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n@keyframes _ngcontent-%COMP%_fabPulse {\n  0%, 100% {\n    box-shadow: 0 6px 25px rgba(37, 211, 102, 0.4);\n  }\n  50% {\n    box-shadow: 0 6px 35px rgba(37, 211, 102, 0.7);\n  }\n}\n@media (max-width: 480px) {\n  .navbar[_ngcontent-%COMP%]   .nav-container[_ngcontent-%COMP%] {\n    height: 75px;\n  }\n  .floating-actions[_ngcontent-%COMP%] {\n    bottom: 15px;\n    right: 15px;\n  }\n  .floating-actions[_ngcontent-%COMP%]   .fab[_ngcontent-%COMP%] {\n    width: 52px;\n    height: 52px;\n  }\n}\n/*# sourceMappingURL=nav.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Nav, [{
    type: Component,
    args: [{ selector: "app-nav", standalone: true, imports: [CommonModule], template: `<nav class="navbar" [class.scrolled]="isScrolled()">\r
  <div class="nav-container">\r
    <!-- Brand Logo with Vertical Layout -->\r
    <a href="#home" class="nav-brand" (click)="scrollToSection($event, '#home')">\r
      <div class="brand-logos-row">\r
        <!-- Lafi Logo -->\r
        <div class="brand-logo lafi-logo">\r
          <img src="/assets/icon/logo.png" alt="Lafi Swimming Academy">\r
        </div>\r
        \r
        <!-- SSI Logo -->\r
        <div class="brand-logo ssi-logo">\r
          <img src="/assets/icon/ssilogo.png" alt="SSI Swim Schools International">\r
        </div>\r
         <!-- Brand Text Below -->\r
      <div class="brand-text-row">\r
        <span class="brand-name">\r
          <strong>Lafi Swimming Academy</strong> \r
        </span>\r
        <span class="verified-tag">\u2713 SSI Verified</span>\r
      </div>\r
      </div>\r
      \r
     \r
    </a>\r
    \r
    <!-- Mobile Toggle Button -->\r
    <button \r
      class="nav-toggle" \r
      (click)="toggleMenu()" \r
      [class.active]="isMenuOpen()"\r
      aria-label="Toggle navigation menu">\r
      <span></span>\r
      <span></span>\r
      <span></span>\r
    </button>\r
\r
    <!-- Navigation Menu -->\r
    <ul class="nav-menu" [class.active]="isMenuOpen()">\r
      <li>\r
        <a href="#home" (click)="scrollToSection($event, '#home')">\r
          <span class="nav-icon">\u{1F3E0}</span>\r
          <span>Beranda</span>\r
        </a>\r
      </li>\r
      <li>\r
        <a href="#about" (click)="scrollToSection($event, '#about')">\r
          <span class="nav-icon">\u2139\uFE0F</span>\r
          <span>Tentang</span>\r
        </a>\r
      </li>\r
      <li>\r
        <a href="#programs" (click)="scrollToSection($event, '#programs')">\r
          <span class="nav-icon">\u{1F3CA}</span>\r
          <span>Program</span>\r
        </a>\r
      </li>\r
      <li>\r
        <a href="#pricing" (click)="scrollToSection($event, '#pricing')">\r
          <span class="nav-icon">\u{1F4B0}</span>\r
          <span>Harga</span>\r
        </a>\r
      </li>\r
      <li>\r
        <a href="#coaches" (click)="scrollToSection($event, '#coaches')">\r
          <span class="nav-icon">\u{1F468}\u200D\u{1F3EB}</span>\r
          <span>Pelatih</span>\r
        </a>\r
      </li>\r
      <li>\r
        <a href="#news" (click)="scrollToSection($event, '#news')">\r
          <span class="nav-icon">\u{1F4F0}</span>\r
          <span>Berita</span>\r
          <span class="new-badge">New</span>\r
        </a>\r
      </li>\r
\r
      <!-- Login Button -->\r
      <li>\r
        <a (click)="navigateToLogin($event)" class="login-link">\r
          <span class="login-icon">\u{1F510}</span> \r
          <span>Login</span>\r
        </a>\r
      </li>\r
    </ul>\r
  </div>\r
</nav>\r
\r
<!-- Floating Action Buttons -->\r
<div class="floating-actions">\r
  <!-- Daftar Siswa Button -->\r
  <button class="fab fab-register" \r
          (click)="navigateToRegistration($event)"\r
          title="Daftar Siswa">\r
    <span class="fab-icon">\u{1F4DD}</span>\r
    <span class="fab-text">Daftar</span>\r
  </button>\r
\r
  <!-- Hubungi via WhatsApp -->\r
  <a href="https://wa.me/6282140044677?text=Halo%20Lafi%20Swimming%20Academy%2C%20saya%20ingin%20bertanya" \r
     target="_blank"\r
     class="fab fab-whatsapp"\r
     title="Hubungi via WhatsApp">\r
    <span class="fab-icon">\r
      <svg viewBox="0 0 24 24" fill="currentColor">\r
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>\r
      </svg>\r
    </span>\r
    <span class="fab-text">Hubungi</span>\r
  </a>\r
</div>\r
`, styles: ['/* src/app/components/nav/nav.scss */\n.navbar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  background: rgba(255, 255, 255, 0.95);\n  -webkit-backdrop-filter: blur(15px);\n  backdrop-filter: blur(15px);\n  box-shadow: 0 2px 20px rgba(59, 111, 173, 0.08);\n  z-index: 1000;\n  transition: all 0.3s ease;\n  border-bottom: 1px solid rgba(59, 111, 173, 0.1);\n}\n.navbar.scrolled {\n  background: rgba(255, 255, 255, 0.98);\n  box-shadow: 0 4px 30px rgba(59, 111, 173, 0.15);\n}\n.navbar.scrolled .nav-brand .brand-logos-row .brand-logo.lafi-logo img {\n  width: 38px;\n  height: 38px;\n}\n.navbar.scrolled .nav-brand .brand-logos-row .brand-logo.ssi-logo {\n  width: 50px;\n  height: 28px;\n}\n.navbar.scrolled .nav-brand .brand-text-row .brand-name {\n  font-size: 0.95rem;\n}\n.navbar.scrolled .nav-brand .brand-text-row .verified-tag {\n  font-size: 0.65rem;\n}\n.nav-container {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 30px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  height: 90px;\n}\n@media (max-width: 768px) {\n  .nav-container {\n    padding: 0 20px;\n    height: 80px;\n  }\n}\n.nav-brand {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  text-decoration: none;\n  transition: transform 0.3s ease;\n  padding: 8px 12px;\n  border-radius: 12px;\n}\n.nav-brand:hover {\n  transform: scale(1.05);\n  background: rgba(59, 111, 173, 0.05);\n}\n.nav-brand:hover .brand-logos-row .brand-logo.lafi-logo img {\n  transform: scale(1.1) rotate(5deg);\n}\n.nav-brand:hover .brand-logos-row .brand-logo.ssi-logo {\n  transform: scale(1.05);\n}\n.nav-brand .brand-logos-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.nav-brand .brand-logos-row .brand-logo {\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.nav-brand .brand-logos-row .brand-logo.lafi-logo {\n  position: relative;\n}\n.nav-brand .brand-logos-row .brand-logo.lafi-logo img {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  object-fit: cover;\n  border: 2px solid #3b6fad;\n  box-shadow: 0 4px 15px rgba(59, 111, 173, 0.3);\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  background: white;\n}\n.nav-brand .brand-logos-row .brand-logo.lafi-logo::after {\n  content: "";\n  position: absolute;\n  top: -3px;\n  left: -3px;\n  right: -3px;\n  bottom: -3px;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  border-radius: 14px;\n  opacity: 0;\n  z-index: -1;\n  transition: opacity 0.3s ease;\n  filter: blur(8px);\n}\n.nav-brand .brand-logos-row .brand-logo.lafi-logo:hover::after {\n  opacity: 0.6;\n}\n@media (max-width: 768px) {\n  .nav-brand .brand-logos-row .brand-logo.lafi-logo img {\n    width: 42px;\n    height: 42px;\n  }\n}\n.nav-brand .brand-logos-row .brand-logo.ssi-logo {\n  width: 60px;\n  height: 34px;\n  background: #000000;\n  border-radius: 6px;\n  padding: 4px 6px;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  position: relative;\n  overflow: hidden;\n}\n.nav-brand .brand-logos-row .brand-logo.ssi-logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.nav-brand .brand-logos-row .brand-logo.ssi-logo::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background:\n    linear-gradient(\n      45deg,\n      transparent 30%,\n      rgba(255, 255, 255, 0.15) 50%,\n      transparent 70%);\n  animation: shine 3s infinite;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .nav-brand .brand-logos-row .brand-logo.ssi-logo {\n    width: 52px;\n    height: 30px;\n    padding: 3px 5px;\n  }\n}\n.nav-brand .brand-text-row {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n  text-align: center;\n}\n.nav-brand .brand-text-row .brand-name {\n  font-size: 1.15rem;\n  font-weight: 600;\n  color: #3b6fad;\n  line-height: 1;\n  white-space: nowrap;\n}\n.nav-brand .brand-text-row .brand-name strong {\n  font-weight: 800;\n}\n@media (max-width: 768px) {\n  .nav-brand .brand-text-row .brand-name {\n    font-size: 1rem;\n  }\n}\n.nav-brand .brand-text-row .verified-tag {\n  font-size: 0.7rem;\n  color: #4caf50;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 8px;\n  background: rgba(76, 175, 80, 0.1);\n  border-radius: 10px;\n}\n@media (max-width: 480px) {\n  .nav-brand .brand-text-row .brand-name {\n    font-size: 0.9rem;\n  }\n  .nav-brand .brand-text-row .verified-tag {\n    font-size: 0.65rem;\n    padding: 1px 6px;\n  }\n}\n.nav-toggle {\n  display: none;\n  flex-direction: column;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  border: 2px solid #3b6fad;\n  border-radius: 10px;\n  cursor: pointer;\n  padding: 8px;\n  gap: 5px;\n  transition: all 0.3s ease;\n}\n.nav-toggle span {\n  width: 26px;\n  height: 3px;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  border-radius: 2px;\n  transition: all 0.3s ease;\n}\n.nav-toggle:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  transform: scale(1.05);\n}\n.nav-toggle:hover span {\n  background: white;\n}\n.nav-toggle.active {\n  background: #3b6fad;\n}\n.nav-toggle.active span {\n  background: white;\n}\n.nav-toggle.active span:nth-child(1) {\n  transform: rotate(45deg) translate(8px, 8px);\n}\n.nav-toggle.active span:nth-child(2) {\n  opacity: 0;\n}\n.nav-toggle.active span:nth-child(3) {\n  transform: rotate(-45deg) translate(7px, -7px);\n}\n@media (max-width: 968px) {\n  .nav-toggle {\n    display: flex;\n  }\n}\n.nav-menu {\n  display: flex;\n  list-style: none;\n  gap: 30px;\n  align-items: center;\n  margin: 0;\n  padding: 0;\n}\n.nav-menu li a {\n  text-decoration: none;\n  color: #5a6c7d;\n  font-weight: 600;\n  font-size: 1rem;\n  padding: 10px 4px;\n  position: relative;\n  transition: all 0.3s ease;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.nav-menu li a .nav-icon {\n  font-size: 1.1rem;\n  transition: transform 0.3s ease;\n}\n@media (min-width: 969px) {\n  .nav-menu li a .nav-icon {\n    display: none;\n  }\n}\n.nav-menu li a .new-badge {\n  position: absolute;\n  top: -8px;\n  right: -12px;\n  background:\n    linear-gradient(\n      135deg,\n      #ff6b6b 0%,\n      #ee5a6f 100%);\n  color: white;\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 2px 6px;\n  border-radius: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.4);\n  animation: newBadgePulse 2s ease-in-out infinite;\n}\n.nav-menu li a::after {\n  content: "";\n  position: absolute;\n  bottom: 4px;\n  left: 0;\n  width: 0;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  border-radius: 2px;\n  transition: width 0.3s ease;\n}\n.nav-menu li a:hover,\n.nav-menu li a.active {\n  color: #3b6fad;\n}\n.nav-menu li a:hover .nav-icon,\n.nav-menu li a.active .nav-icon {\n  transform: scale(1.2);\n}\n.nav-menu li a:hover::after,\n.nav-menu li a.active::after {\n  width: 100%;\n}\n.nav-menu .login-link {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border: 2px solid #3b6fad;\n  border-radius: 50px;\n  transition: all 0.3s ease;\n  color: #3b6fad !important;\n}\n.nav-menu .login-link .login-icon {\n  font-size: 1.1rem;\n}\n.nav-menu .login-link::after {\n  display: none;\n}\n.nav-menu .login-link:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white !important;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 15px rgba(59, 111, 173, 0.3);\n}\n@media (max-width: 968px) {\n  .nav-menu {\n    position: fixed;\n    top: 80px;\n    left: -100%;\n    flex-direction: column;\n    background: rgba(255, 255, 255, 0.98);\n    -webkit-backdrop-filter: blur(15px);\n    backdrop-filter: blur(15px);\n    width: 100%;\n    padding: 30px 0;\n    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);\n    transition: left 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n    gap: 0;\n    max-height: calc(100vh - 80px);\n    overflow-y: auto;\n  }\n  .nav-menu.active {\n    left: 0;\n  }\n  .nav-menu li {\n    width: 100%;\n    text-align: center;\n    padding: 12px 0;\n    border-bottom: 1px solid rgba(59, 111, 173, 0.08);\n  }\n  .nav-menu li a {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 1.1rem;\n    padding: 12px 20px;\n  }\n  .nav-menu li a .nav-icon {\n    display: block;\n  }\n  .nav-menu li a::after {\n    left: 50%;\n    transform: translateX(-50%);\n  }\n  .nav-menu .login-link {\n    width: fit-content;\n    margin: 0 auto;\n  }\n}\n.floating-actions {\n  position: fixed;\n  bottom: 30px;\n  right: 30px;\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n  z-index: 999;\n}\n@media (max-width: 768px) {\n  .floating-actions {\n    bottom: 20px;\n    right: 20px;\n    gap: 12px;\n  }\n}\n.floating-actions .fab {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 20px;\n  border-radius: 50px;\n  border: none;\n  cursor: pointer;\n  text-decoration: none;\n  font-weight: 700;\n  font-size: 1rem;\n  font-family: inherit;\n  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.15);\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  position: relative;\n  overflow: hidden;\n}\n.floating-actions .fab::before {\n  content: "";\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 0;\n  height: 0;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.3);\n  transform: translate(-50%, -50%);\n  transition: width 0.5s ease, height 0.5s ease;\n}\n.floating-actions .fab:hover {\n  transform: translateY(-5px) scale(1.05);\n  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.25);\n}\n.floating-actions .fab:hover::before {\n  width: 300px;\n  height: 300px;\n}\n.floating-actions .fab:hover .fab-icon {\n  transform: scale(1.2) rotate(10deg);\n}\n.floating-actions .fab:hover .fab-text {\n  transform: translateX(3px);\n}\n.floating-actions .fab:active {\n  transform: translateY(-2px) scale(1);\n}\n.floating-actions .fab .fab-icon {\n  font-size: 1.5rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: transform 0.3s ease;\n  position: relative;\n  z-index: 1;\n}\n.floating-actions .fab .fab-icon svg {\n  width: 24px;\n  height: 24px;\n}\n.floating-actions .fab .fab-text {\n  font-size: 1rem;\n  font-weight: 700;\n  font-family: inherit;\n  transition: transform 0.3s ease;\n  position: relative;\n  z-index: 1;\n  white-space: nowrap;\n}\n@media (max-width: 480px) {\n  .floating-actions .fab .fab-text {\n    display: none;\n  }\n}\n.floating-actions .fab.fab-register {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  color: white;\n  animation: fabBounce 2s ease-in-out infinite;\n}\n.floating-actions .fab.fab-register:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #45a049 0%,\n      #388e3c 100%);\n}\n.floating-actions .fab.fab-whatsapp {\n  background:\n    linear-gradient(\n      135deg,\n      #25d366 0%,\n      #128c7e 100%);\n  color: white;\n  animation: fabPulse 2s ease-in-out infinite;\n  animation-delay: 0.5s;\n}\n.floating-actions .fab.fab-whatsapp:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #128c7e 0%,\n      #075e54 100%);\n}\n@media (max-width: 480px) {\n  .floating-actions .fab {\n    width: 56px;\n    height: 56px;\n    padding: 0;\n    justify-content: center;\n    border-radius: 50%;\n  }\n  .floating-actions .fab .fab-icon {\n    font-size: 1.6rem;\n  }\n}\n@keyframes shine {\n  0% {\n    transform: rotate(0deg) translate(-50%, -50%);\n  }\n  100% {\n    transform: rotate(360deg) translate(-50%, -50%);\n  }\n}\n@keyframes newBadgePulse {\n  0%, 100% {\n    transform: scale(1);\n    box-shadow: 0 2px 8px rgba(255, 107, 107, 0.4);\n  }\n  50% {\n    transform: scale(1.1);\n    box-shadow: 0 3px 12px rgba(255, 107, 107, 0.6);\n  }\n}\n@keyframes fabBounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n@keyframes fabPulse {\n  0%, 100% {\n    box-shadow: 0 6px 25px rgba(37, 211, 102, 0.4);\n  }\n  50% {\n    box-shadow: 0 6px 35px rgba(37, 211, 102, 0.7);\n  }\n}\n@media (max-width: 480px) {\n  .navbar .nav-container {\n    height: 75px;\n  }\n  .floating-actions {\n    bottom: 15px;\n    right: 15px;\n  }\n  .floating-actions .fab {\n    width: 52px;\n    height: 52px;\n  }\n}\n/*# sourceMappingURL=nav.css.map */\n'] }]
  }], () => [{ type: Router }], { onWindowScroll: [{
    type: HostListener,
    args: ["window:scroll", []]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Nav, { className: "Nav", filePath: "src/app/components/nav/nav.ts", lineNumber: 12 });
})();

// src/app/layouts/main-layout/main-layout.ts
var MainLayout = class _MainLayout {
  static \u0275fac = function MainLayout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MainLayout)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MainLayout, selectors: [["app-main-layout"]], decls: 4, vars: 0, consts: [[1, "main-content"]], template: function MainLayout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-nav");
      \u0275\u0275elementStart(1, "main", 0);
      \u0275\u0275element(2, "router-outlet");
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "app-footer");
    }
  }, dependencies: [RouterOutlet, Nav, Footer], styles: ["\n\n.main-content[_ngcontent-%COMP%] {\n  margin-top: 80px;\n  min-height: calc(100vh - 80px);\n}\n@media (max-width: 768px) {\n  .main-content[_ngcontent-%COMP%] {\n    margin-top: 70px;\n    min-height: calc(100vh - 70px);\n  }\n}\n/*# sourceMappingURL=main-layout.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MainLayout, [{
    type: Component,
    args: [{ selector: "app-main-layout", standalone: true, imports: [RouterOutlet, Nav, Footer], template: '<app-nav></app-nav>\r\n<main class="main-content">\r\n  <router-outlet></router-outlet>\r\n</main>\r\n<app-footer></app-footer>\r\n', styles: ["/* src/app/layouts/main-layout/main-layout.scss */\n.main-content {\n  margin-top: 80px;\n  min-height: calc(100vh - 80px);\n}\n@media (max-width: 768px) {\n  .main-content {\n    margin-top: 70px;\n    min-height: calc(100vh - 70px);\n  }\n}\n/*# sourceMappingURL=main-layout.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MainLayout, { className: "MainLayout", filePath: "src/app/layouts/main-layout/main-layout.ts", lineNumber: 14 });
})();

// src/app/guard/auth.guard.ts
var authGuard = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const platformId = inject(PLATFORM_ID);
  console.log("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550");
  console.log("\u{1F510} AUTH GUARD CHECK");
  console.log("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550");
  console.log("\u{1F4CD} URL:", state.url);
  if (!isPlatformBrowser(platformId)) {
    console.log("\u26A0\uFE0F Not running in browser, denying access");
    return false;
  }
  const TOKEN_KEY = "auth_token";
  const USER_KEY = "current_user";
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const userStr = localStorage.getItem(USER_KEY);
    console.log("\u{1F4CB} localStorage check:");
    console.log(`   - ${TOKEN_KEY}:`, token ? "EXISTS" : "NOT FOUND");
    console.log(`   - ${USER_KEY}:`, userStr ? "EXISTS" : "NOT FOUND");
    if (token && userStr) {
      console.log("\u2705 Token found in localStorage");
      console.log("\u{1F504} Syncing auth service...");
      authService.syncAuthState();
      const isLoggedIn = authService.isLoggedIn();
      console.log("   Auth service logged in:", isLoggedIn);
      if (isLoggedIn) {
        console.log("\u2705 Authorization granted");
        console.log("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n");
        return true;
      }
    }
    console.log("\u274C No valid token, redirecting to login");
    console.log("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n");
    router.navigate(["/login"], {
      queryParams: { returnUrl: state.url }
    });
    return false;
  } catch (error) {
    console.error("\u274C Error in auth guard:", error);
    console.log("\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n");
    router.navigate(["/login"]);
    return false;
  }
};

// src/app/guard/role.guard.ts
var roleGuard = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const user = authService.getUser();
  if (!user) {
    router.navigate(["/login"]);
    return false;
  }
  const allowedRoles = route.data["roles"] || [];
  if (allowedRoles.length === 0) {
    return true;
  }
  if (allowedRoles.includes(user.role)) {
    return true;
  }
  console.warn(`Access denied for role: ${user.role}`);
  if (user.role === "coach") {
    router.navigate(["/dashboard/schedule"]);
  } else {
    router.navigate(["/dashboard"]);
  }
  return false;
};

// src/app/app.routes.ts
var routes = [
  // =====================================
  // AUTH ROUTES (Public)
  // =====================================
  __spreadValues({
    path: "login",
    loadComponent: () => import("./login-IBKI6HUB.mjs").then((m) => m.Login)
  }, true ? { \u0275entryName: "src/app/pages/login/login.ts" } : {}),
  __spreadValues({
    path: "registration",
    loadComponent: () => import("./registration-M7FY2DDP.mjs").then((m) => m.Registration)
  }, true ? { \u0275entryName: "src/app/pages/registration/registration.ts" } : {}),
  // =====================================
  // DASHBOARD ROUTES (Protected with Roles)
  // =====================================
  __spreadValues({
    path: "dashboard",
    loadComponent: () => import("./dashboard-4PTHT5GN.mjs").then((m) => m.Dashboard),
    canActivate: [authGuard],
    children: [
      // Dashboard Home - Admin only
      {
        path: "",
        loadComponent: () => import("./dashboard-home-YHT7P4ZU.mjs").then((m) => m.DashboardHome),
        canActivate: [roleGuard],
        data: { roles: ["admin", "superadmin"] }
      },
      // Settings - Admin only
      {
        path: "settings",
        loadComponent: () => import("./user-configuration-DUNEERGX.mjs").then((m) => m.UserConfiguration),
        canActivate: [roleGuard],
        data: { roles: ["admin", "superadmin"] }
      },
      // Class Configuration - Admin only
      {
        path: "classes",
        loadComponent: () => import("./class-configuration-7DFKKRXI.mjs").then((m) => m.ClassConfiguration),
        canActivate: [roleGuard],
        data: { roles: ["admin", "superadmin"] }
      },
      // Students - Admin only
      {
        path: "students",
        loadComponent: () => import("./students-QTTI3UFL.mjs").then((m) => m.Students),
        canActivate: [roleGuard],
        data: { roles: ["admin", "superadmin"] }
      },
      // Coaches - Admin only
      {
        path: "coaches",
        loadComponent: () => import("./coaches-XJOFNKC7.mjs").then((m) => m.Coaches),
        canActivate: [roleGuard],
        data: { roles: ["admin", "superadmin"] }
      },
      // News - Admin only
      {
        path: "add-news",
        loadComponent: () => import("./add-news-NPYQMYV5.mjs").then((m) => m.AddNews),
        canActivate: [roleGuard],
        data: { roles: ["admin", "superadmin"] }
      },
      // Schedule - Admin & Coach
      {
        path: "schedule",
        loadComponent: () => import("./schedule-KCBJT4IT.mjs").then((m) => m.ScheduleComponent),
        canActivate: [roleGuard],
        data: { roles: ["admin", "superadmin", "coach"] }
      },
      // Reports - Admin & Coach
      {
        path: "reports",
        loadComponent: () => import("./reports-VUJBUBVP.mjs").then((m) => m.Reports),
        canActivate: [roleGuard],
        data: { roles: ["admin", "superadmin", "coach"] }
      }
    ]
  }, true ? { \u0275entryName: "src/app/pages/dashboard/dashboard.ts" } : {}),
  // =====================================
  // MAIN LAYOUT (Public - Landing Page)
  // =====================================
  {
    path: "",
    component: MainLayout,
    children: [
      __spreadValues({
        path: "",
        loadComponent: () => import("./home-RZLNIKLI.mjs").then((m) => m.Home)
      }, true ? { \u0275entryName: "src/app/pages/home/home.ts" } : {})
    ]
  },
  // =====================================
  // FALLBACK / 404
  // =====================================
  {
    path: "**",
    redirectTo: ""
  }
];

// src/app/interceptors/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  } else {
    console.warn("   \u26A0\uFE0F No token available");
  }
  return next(req).pipe(catchError((error) => {
    console.error("\u274C [AUTH INTERCEPTOR] HTTP Error:", {
      status: error.status,
      statusText: error.statusText,
      message: error.message,
      url: error.url
    });
    if (error.status === 401) {
      console.warn("\u{1F510} [AUTH INTERCEPTOR] 401 Unauthorized - Token invalid or expired");
      authService.logout();
      router.navigate(["/login"]);
    }
    return throwError(() => error);
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    // ✅ Error handling
    provideBrowserGlobalErrorListeners(),
    // ✅ Change detection (zoneless)
    provideZonelessChangeDetection(),
    // ✅ Router
    provideRouter(routes),
    // ✅ Client hydration (untuk SSR)
    provideClientHydration(withEventReplay()),
    // ✅ HTTP Client dengan Auth Interceptor
    provideHttpClient(withFetch(), withInterceptors([authInterceptor]))
  ]
};

// src/app/app.routes.server.ts
var serverRoutes = [
  {
    path: "**",
    renderMode: RenderMode.Prerender
  }
];

// src/app/app.config.server.ts
var serverConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes))
  ]
};
var config = mergeApplicationConfig(appConfig, serverConfig);

// src/main.server.ts
var bootstrap = (context) => bootstrapApplication(App, config, context);
var main_server_default = bootstrap;
export {
  main_server_default as default,
  destroyAngularServerApp as \u0275destroyAngularServerApp,
  extractRoutesAndCreateRouteTree as \u0275extractRoutesAndCreateRouteTree,
  getOrCreateAngularServerApp as \u0275getOrCreateAngularServerApp,
  resetCompiledComponents as \u0275resetCompiledComponents
};
//# sourceMappingURL=main.server.mjs.map
