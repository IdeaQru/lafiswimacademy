import './polyfills.server.mjs';
import {
  NewsService
} from "./chunk-PEWVZCVL.mjs";
import {
  ClassProgramService
} from "./chunk-3IWVWB3Y.mjs";
import {
  Router
} from "./chunk-NWEAJWCZ.mjs";
import {
  CoachService
} from "./chunk-N56MGWSK.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-E5WNUUJD.mjs";
import {
  environment
} from "./chunk-KQ3QWXIY.mjs";
import {
  CommonModule,
  Component,
  HostListener,
  NgClass,
  NgForOf,
  NgIf,
  Subject,
  computed,
  inject,
  setClassMetadata,
  signal,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵcomponentInstance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-V2PHJVWZ.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/components/swimming/about/about.ts
var About = class _About {
  statistics = signal([
    { icon: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466}", number: "1.000+", label: "Siswa Aktif" },
    { icon: "\u{1F3C6}", number: "10+", label: "Tahun Pengalaman" },
    { icon: "\u{1F468}\u200D\u{1F3EB}", number: "15+", label: "Instruktur Bersertifikat" },
    { icon: "\u2B50", number: "98%", label: "Kepuasan Keluarga" }
  ], ...ngDevMode ? [{ debugName: "statistics" }] : []);
  features = signal([
    {
      icon: "\u{1F476}",
      title: "Baby Swimming Program",
      description: "Program khusus untuk bayi 6 bulan - 3 tahun dengan pendampingan orang tua di kolam air hangat",
      color: "linear-gradient(135deg, #FFB6C1 0%, #FF69B4 100%)"
    },
    {
      icon: "\u{1F468}\u200D\u{1F3EB}",
      title: "Instruktur Profesional",
      description: "Tim pelatih bersertifikat PRSI & SSI dengan pengalaman mengajar 5-15 tahun",
      color: "linear-gradient(135deg, #3b6fad 0%, #6199c4 100%)"
    },
    {
      icon: "\u{1F4A7}",
      title: "Kolam Bersih & Nyaman",
      description: "Kolam dengan sistem filter modern, air selalu terjaga kebersihannya dan suhu nyaman",
      color: "linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
    },
    {
      icon: "\u{1F3CA}\u200D\u2640\uFE0F",
      title: "Program Lengkap",
      description: "Kelas untuk semua usia dari baby swimming, kids, remaja, hingga dewasa",
      color: "linear-gradient(135deg, #ff9800 0%, #f57c00 100%)"
    }
  ], ...ngDevMode ? [{ debugName: "features" }] : []);
  //tahun experience 2022 - tahun saat ini
  getExperienceYears() {
    return (/* @__PURE__ */ new Date()).getFullYear() - 2022;
  }
  scrollToContact() {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  static \u0275fac = function About_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _About)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _About, selectors: [["app-about"]], decls: 134, vars: 1, consts: [["id", "about", 1, "about-section"], [1, "container"], [1, "about-header-top"], [1, "about-label"], [1, "about-main-title"], [1, "about-intro"], [1, "about-grid"], [1, "about-image-side"], [1, "image-container"], [1, "image-wrapper"], ["src", "/assets/about/lafi-swimming.png", "alt", "Baby Swimming Lafi Swimming Academy Surabaya"], [1, "image-overlay"], [1, "floating-badge"], [1, "badge-icon"], [1, "badge-text"], [1, "stats-grid"], [1, "stat-box"], [1, "stat-number"], [1, "stat-label"], [1, "about-content"], [1, "content-text"], [1, "two-column-section"], [1, "program-highlights"], [1, "highlight-cards"], [1, "highlight-card"], [1, "card-icon"], [1, "why-choose-box"], [1, "benefit-cards"], [1, "benefit-card"], [1, "benefit-icon"], [1, "vision-mission-wrapper"], [1, "vision-mission"], [1, "vm-card"], [1, "vm-icon"]], template: function About_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "TENTANG KAMI");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "h2", 4);
      \u0275\u0275text(6, "Lafi Swimming Academy");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "p", 5);
      \u0275\u0275text(8, "Akademi Renang Profesional Terpercaya di Surabaya");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(9, "div", 6)(10, "div", 7)(11, "div", 8)(12, "div", 9);
      \u0275\u0275domElement(13, "img", 10)(14, "div", 11);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(15, "div", 12)(16, "span", 13);
      \u0275\u0275text(17, "\u{1F3CA}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "div", 14)(19, "strong");
      \u0275\u0275text(20, "Hadir Sejak 2022");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(21, "p");
      \u0275\u0275text(22, "Akademi Renang Profesional");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(23, "div", 15)(24, "div", 16)(25, "div", 17);
      \u0275\u0275text(26, "1000+");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(27, "div", 18);
      \u0275\u0275text(28, "Siswa Aktif");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(29, "div", 16)(30, "div", 17);
      \u0275\u0275text(31);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(32, "div", 18);
      \u0275\u0275text(33, "Tahun Pengalaman");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(34, "div", 16)(35, "div", 17);
      \u0275\u0275text(36, "15+");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(37, "div", 18);
      \u0275\u0275text(38, "Instruktur Bersertifikat");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(39, "div", 16)(40, "div", 17);
      \u0275\u0275text(41, "98%");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(42, "div", 18);
      \u0275\u0275text(43, "Kepuasan Pelanggan");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(44, "div", 19)(45, "div", 20)(46, "h3");
      \u0275\u0275text(47, "Membangun Kepercayaan Diri Melalui Renang");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(48, "p")(49, "strong");
      \u0275\u0275text(50, "Lafi Swimming Academy");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(51, " hadir sejak 2022 sebagai akademi renang profesional yang fokus pada pembelajaran renang untuk ");
      \u0275\u0275domElementStart(52, "strong");
      \u0275\u0275text(53, "semua kalangan usia");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(54, ", mulai dari ");
      \u0275\u0275domElementStart(55, "strong");
      \u0275\u0275text(56, "baby swimming (6 bulan)");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(57, " hingga dewasa. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(58, "p");
      \u0275\u0275text(59, " Dengan ");
      \u0275\u0275domElementStart(60, "strong");
      \u0275\u0275text(61, "instruktur bersertifikat PRSI dan SSI");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(62, " serta metode pembelajaran yang ");
      \u0275\u0275domElementStart(63, "strong");
      \u0275\u0275text(64, "ramah keluarga");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(65, ", kami telah membantu lebih dari 1.000 siswa dari bayi hingga dewasa untuk menguasai teknik renang dengan aman dan menyenangkan. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(66, "div", 21)(67, "div", 22)(68, "h4");
      \u0275\u0275text(69, "Program Unggulan Kami");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(70, "div", 23)(71, "div", 24)(72, "div", 25);
      \u0275\u0275text(73, "\u{1F476}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(74, "h5");
      \u0275\u0275text(75, "Baby Swimming");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(76, "p");
      \u0275\u0275text(77, "Khusus bayi 6 bulan - 3 tahun dengan kolam air hangat");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(78, "div", 24)(79, "div", 25);
      \u0275\u0275text(80, "\u{1F3AF}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(81, "h5");
      \u0275\u0275text(82, "Program Lengkap");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(83, "p");
      \u0275\u0275text(84, "Untuk semua usia dari bayi hingga dewasa");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(85, "div", 24)(86, "div", 25);
      \u0275\u0275text(87, "\u{1F468}\u200D\u{1F3EB}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(88, "h5");
      \u0275\u0275text(89, "Instruktur Profesional");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(90, "p");
      \u0275\u0275text(91, "Bersertifikat PRSI & SSI dengan pengalaman 5-15 tahun");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(92, "div", 24)(93, "div", 25);
      \u0275\u0275text(94, "\u2713");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(95, "h5");
      \u0275\u0275text(96, "Standar Internasional");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(97, "p");
      \u0275\u0275text(98, "Sertifikat SSI dan metode pembelajaran terbukti efektif");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(99, "div", 26)(100, "h4");
      \u0275\u0275text(101, "Mengapa Memilih Kami?");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(102, "div", 27)(103, "div", 28)(104, "div", 29);
      \u0275\u0275text(105, "\u{1F468}\u200D\u{1F393}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(106, "p");
      \u0275\u0275text(107, "Instruktur berpengalaman & bersertifikat internasional");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(108, "div", 28)(109, "div", 29);
      \u0275\u0275text(110, "\u{1F4B0}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(111, "p");
      \u0275\u0275text(112, "Harga terjangkau dengan paket fleksibel");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(113, "div", 28)(114, "div", 29);
      \u0275\u0275text(115, "\u2B50");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(116, "p");
      \u0275\u0275text(117, "Kepuasan pelanggan 98% dengan review positif");
      \u0275\u0275domElementEnd()()()()()()();
      \u0275\u0275domElementStart(118, "div", 30)(119, "div", 31)(120, "div", 32)(121, "div", 33);
      \u0275\u0275text(122, "\u{1F3AF}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(123, "h5");
      \u0275\u0275text(124, "Visi Kami");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(125, "p");
      \u0275\u0275text(126, "Menjadi tempat belajar renang terbaik berstandar internasional yang ramah bagi semua usia, serta membentuk siswa yang mengutamakan keselamatan di air (water safety)");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(127, "div", 32)(128, "div", 33);
      \u0275\u0275text(129, "\u{1F4AA}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(130, "h5");
      \u0275\u0275text(131, "Misi Kami");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(132, "p");
      \u0275\u0275text(133, "Memberikan pembelajaran renang yang berkualitas, aman, dan menyenangkan bagi semua usia melalui metode yang terstruktur dan sesuai dengan kebutuhan setiap individu");
      \u0275\u0275domElementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(31);
      \u0275\u0275textInterpolate1("", ctx.getExperienceYears(), "++");
    }
  }, dependencies: [CommonModule], styles: ["\n\n.about-section[_ngcontent-%COMP%] {\n  padding: 100px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #e8f1f8 100%);\n}\n@media (max-width: 768px) {\n  .about-section[_ngcontent-%COMP%] {\n    padding: 60px 20px;\n  }\n}\n.about-section[_ngcontent-%COMP%]   .container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.about-header-top[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 60px;\n}\n@media (max-width: 768px) {\n  .about-header-top[_ngcontent-%COMP%] {\n    margin-bottom: 40px;\n  }\n}\n.about-header-top[_ngcontent-%COMP%]   .about-label[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 13px;\n  font-weight: 700;\n  color: #4a90e2;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  margin-bottom: 10px;\n}\n.about-header-top[_ngcontent-%COMP%]   .about-main-title[_ngcontent-%COMP%] {\n  font-size: 44px;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 10px 0;\n  line-height: 1.2;\n}\n@media (max-width: 768px) {\n  .about-header-top[_ngcontent-%COMP%]   .about-main-title[_ngcontent-%COMP%] {\n    font-size: 32px;\n  }\n}\n.about-header-top[_ngcontent-%COMP%]   .about-intro[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #666;\n  margin: 0;\n  font-weight: 500;\n}\n.about-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 380px 1fr;\n  gap: 60px;\n  align-items: flex-start;\n  margin-bottom: 70px;\n}\n@media (max-width: 1024px) {\n  .about-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n    gap: 40px;\n    margin-bottom: 50px;\n  }\n}\n@media (max-width: 768px) {\n  .about-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 30px;\n    margin-bottom: 40px;\n  }\n}\n.about-image-side[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 25px;\n}\n.image-container[_ngcontent-%COMP%] {\n  position: relative;\n}\n.image-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  box-shadow: 0 20px 60px rgba(74, 144, 226, 0.25);\n  aspect-ratio: 1;\n}\n@media (max-width: 768px) {\n  .image-wrapper[_ngcontent-%COMP%] {\n    aspect-ratio: auto;\n    height: 350px;\n  }\n}\n.image-wrapper[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.image-wrapper[_ngcontent-%COMP%]   .image-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(74, 144, 226, 0.1) 0%,\n      rgba(53, 122, 189, 0.1) 100%);\n}\n.floating-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 20px;\n  left: 15px;\n  background: white;\n  padding: 16px 20px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);\n  animation: _ngcontent-%COMP%_floatUp 3s ease-in-out infinite;\n}\n.floating-badge[_ngcontent-%COMP%]   .badge-icon[_ngcontent-%COMP%] {\n  font-size: 2rem;\n}\n.floating-badge[_ngcontent-%COMP%]   .badge-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  color: #1a3a52;\n  margin-bottom: 2px;\n}\n.floating-badge[_ngcontent-%COMP%]   .badge-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #666;\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .floating-badge[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n@keyframes _ngcontent-%COMP%_floatUp {\n  0%, 100% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 15px;\n}\n.stat-box[_ngcontent-%COMP%] {\n  background: white;\n  padding: 20px;\n  border-radius: 12px;\n  text-align: center;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);\n  transition: all 0.3s ease;\n}\n.stat-box[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.15);\n}\n.stat-box[_ngcontent-%COMP%]   .stat-number[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 800;\n  color: #4a90e2;\n  margin-bottom: 6px;\n}\n.stat-box[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #666;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.about-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 30px;\n}\n.content-text[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 16px 0;\n  line-height: 1.3;\n}\n.content-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #555;\n  line-height: 1.7;\n  margin-bottom: 14px;\n}\n.content-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #4a90e2;\n  font-weight: 700;\n}\n.content-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.two-column-section[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 30px;\n}\n@media (max-width: 1024px) {\n  .two-column-section[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 30px;\n  }\n}\n.program-highlights[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 16px 0;\n  text-transform: capitalize;\n}\n.program-highlights[_ngcontent-%COMP%]   .highlight-cards[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.highlight-card[_ngcontent-%COMP%] {\n  background: white;\n  padding: 18px 16px;\n  border-radius: 12px;\n  border-left: 4px solid #4a90e2;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  transition: all 0.3s ease;\n  text-align: left;\n}\n.highlight-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 6px 16px rgba(74, 144, 226, 0.15);\n  transform: translateY(-2px);\n}\n.highlight-card[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  margin-bottom: 10px;\n  display: block;\n}\n.highlight-card[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 6px 0;\n}\n.highlight-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #666;\n  margin: 0;\n  line-height: 1.5;\n}\n.why-choose-box[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 16px 0;\n  text-transform: capitalize;\n}\n.why-choose-box[_ngcontent-%COMP%]   .benefit-cards[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.benefit-card[_ngcontent-%COMP%] {\n  background: white;\n  padding: 18px 16px;\n  border-radius: 12px;\n  border-top: 4px solid #4a90e2;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  transition: all 0.3s ease;\n  text-align: center;\n}\n.benefit-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 6px 16px rgba(74, 144, 226, 0.15);\n  transform: translateY(-2px);\n}\n.benefit-card[_ngcontent-%COMP%]   .benefit-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  margin-bottom: 10px;\n  display: block;\n}\n.benefit-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #666;\n  margin: 0;\n  line-height: 1.5;\n  font-weight: 500;\n}\n.vision-mission-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  width: 100%;\n  padding-top: 40px;\n  border-top: 1px solid rgba(74, 144, 226, 0.1);\n}\n@media (max-width: 768px) {\n  .vision-mission-wrapper[_ngcontent-%COMP%] {\n    padding-top: 30px;\n  }\n}\n.vision-mission[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 30px;\n  max-width: 700px;\n  width: 100%;\n}\n@media (max-width: 768px) {\n  .vision-mission[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 20px;\n    max-width: 100%;\n  }\n}\n.vision-mission[_ngcontent-%COMP%]   .vm-card[_ngcontent-%COMP%] {\n  background: white;\n  padding: 28px;\n  border-radius: 12px;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);\n  transition: all 0.3s ease;\n  text-align: center;\n  border-bottom: 4px solid #4a90e2;\n}\n.vision-mission[_ngcontent-%COMP%]   .vm-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 12px 30px rgba(74, 144, 226, 0.15);\n}\n.vision-mission[_ngcontent-%COMP%]   .vm-card[_ngcontent-%COMP%]   .vm-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  margin-bottom: 12px;\n  display: block;\n}\n.vision-mission[_ngcontent-%COMP%]   .vm-card[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 12px 0;\n}\n.vision-mission[_ngcontent-%COMP%]   .vm-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #666;\n  line-height: 1.6;\n  margin: 0;\n}\n@keyframes _ngcontent-%COMP%_floatUp {\n  0%, 100% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n/*# sourceMappingURL=about.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(About, [{
    type: Component,
    args: [{ selector: "app-about", standalone: true, imports: [CommonModule], template: '<section class="about-section" id="about">\r\n  <div class="container">\r\n    <!-- Header Section -->\r\n    <div class="about-header-top">\r\n      <span class="about-label">TENTANG KAMI</span>\r\n      <h2 class="about-main-title">Lafi Swimming Academy</h2>\r\n      <p class="about-intro">Akademi Renang Profesional Terpercaya di Surabaya</p>\r\n    </div>\r\n\r\n    <div class="about-grid">\r\n      <!-- Left Side: Image & Badge -->\r\n      <div class="about-image-side">\r\n        <div class="image-container">\r\n          <div class="image-wrapper">\r\n            <img src="/assets/about/lafi-swimming.png" alt="Baby Swimming Lafi Swimming Academy Surabaya">\r\n            <div class="image-overlay"></div>\r\n          </div>\r\n\r\n          <!-- Floating Badge -->\r\n          <div class="floating-badge">\r\n            <span class="badge-icon">\u{1F3CA}</span>\r\n            <div class="badge-text">\r\n              <strong>Hadir Sejak 2022</strong>\r\n              <p>Akademi Renang Profesional</p>\r\n            </div>\r\n          </div>\r\n        </div>\r\n\r\n        <!-- Statistics Grid -->\r\n        <div class="stats-grid">\r\n          <div class="stat-box">\r\n            <div class="stat-number">1000+</div>\r\n            <div class="stat-label">Siswa Aktif</div>\r\n          </div>\r\n          <div class="stat-box">\r\n            <div class="stat-number">{{ getExperienceYears() }}++</div>\r\n            <div class="stat-label">Tahun Pengalaman</div>\r\n          </div>\r\n\r\n          <div class="stat-box">\r\n            <div class="stat-number">15+</div>\r\n            <div class="stat-label">Instruktur Bersertifikat</div>\r\n          </div>\r\n          <div class="stat-box">\r\n            <div class="stat-number">98%</div>\r\n            <div class="stat-label">Kepuasan Pelanggan</div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n\r\n      <!-- Right Side: Content -->\r\n      <div class="about-content">\r\n        <!-- Content Text -->\r\n        <div class="content-text">\r\n          <h3>Membangun Kepercayaan Diri Melalui Renang</h3>\r\n          <p>\r\n            <strong>Lafi Swimming Academy</strong> hadir sejak 2022 sebagai akademi renang profesional\r\n            yang fokus pada pembelajaran renang untuk <strong>semua kalangan usia</strong>, mulai dari\r\n            <strong>baby swimming (6 bulan)</strong> hingga dewasa.\r\n          </p>\r\n          <p>\r\n            Dengan <strong>instruktur bersertifikat PRSI dan SSI</strong> serta metode pembelajaran\r\n            yang <strong>ramah keluarga</strong>, kami telah membantu lebih dari 1.000 siswa dari\r\n            bayi hingga dewasa untuk menguasai teknik renang dengan aman dan menyenangkan.\r\n          </p>\r\n        </div>\r\n\r\n        <!-- Two Column Section: Program & Benefits -->\r\n        <div class="two-column-section">\r\n          <!-- Program Highlights -->\r\n          <div class="program-highlights">\r\n            <h4>Program Unggulan Kami</h4>\r\n            <div class="highlight-cards">\r\n              <div class="highlight-card">\r\n                <div class="card-icon">\u{1F476}</div>\r\n                <h5>Baby Swimming</h5>\r\n                <p>Khusus bayi 6 bulan - 3 tahun dengan kolam air hangat</p>\r\n              </div>\r\n\r\n              <div class="highlight-card">\r\n                <div class="card-icon">\u{1F3AF}</div>\r\n                <h5>Program Lengkap</h5>\r\n                <p>Untuk semua usia dari bayi hingga dewasa</p>\r\n              </div>\r\n\r\n              <div class="highlight-card">\r\n                <div class="card-icon">\u{1F468}\u200D\u{1F3EB}</div>\r\n                <h5>Instruktur Profesional</h5>\r\n                <p>Bersertifikat PRSI & SSI dengan pengalaman 5-15 tahun</p>\r\n              </div>\r\n\r\n              <div class="highlight-card">\r\n                <div class="card-icon">\u2713</div>\r\n                <h5>Standar Internasional</h5>\r\n                <p>Sertifikat SSI dan metode pembelajaran terbukti efektif</p>\r\n              </div>\r\n            </div>\r\n          </div>\r\n\r\n          <!-- Why Choose Section -->\r\n          <div class="why-choose-box">\r\n            <h4>Mengapa Memilih Kami?</h4>\r\n            <div class="benefit-cards">\r\n\r\n              <div class="benefit-card">\r\n                <div class="benefit-icon">\u{1F468}\u200D\u{1F393}</div>\r\n                <p>Instruktur berpengalaman & bersertifikat internasional</p>\r\n              </div>\r\n\r\n              <div class="benefit-card">\r\n                <div class="benefit-icon">\u{1F4B0}</div>\r\n                <p>Harga terjangkau dengan paket fleksibel</p>\r\n              </div>\r\n              <div class="benefit-card">\r\n                <div class="benefit-icon">\u2B50</div>\r\n                <p>Kepuasan pelanggan 98% dengan review positif</p>\r\n              </div>\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Vision & Mission Section - Centered -->\r\n    <div class="vision-mission-wrapper">\r\n      <div class="vision-mission">\r\n        <div class="vm-card">\r\n          <div class="vm-icon">\u{1F3AF}</div>\r\n          <h5>Visi Kami</h5>\r\n          <p>Menjadi tempat belajar renang\r\n            terbaik berstandar internasional\r\n            yang ramah bagi semua usia,\r\n            serta membentuk siswa yang\r\n            mengutamakan keselamatan di\r\n            air (water safety)</p>\r\n        </div>\r\n        <div class="vm-card">\r\n          <div class="vm-icon">\u{1F4AA}</div>\r\n          <h5>Misi Kami</h5>\r\n          <p>Memberikan pembelajaran\r\n            renang yang berkualitas, aman,\r\n            dan menyenangkan bagi semua\r\n            usia melalui metode yang\r\n            terstruktur dan sesuai dengan\r\n            kebutuhan setiap individu</p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</section>', styles: ["/* src/app/components/swimming/about/about.scss */\n.about-section {\n  padding: 100px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #e8f1f8 100%);\n}\n@media (max-width: 768px) {\n  .about-section {\n    padding: 60px 20px;\n  }\n}\n.about-section .container {\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.about-header-top {\n  text-align: center;\n  margin-bottom: 60px;\n}\n@media (max-width: 768px) {\n  .about-header-top {\n    margin-bottom: 40px;\n  }\n}\n.about-header-top .about-label {\n  display: inline-block;\n  font-size: 13px;\n  font-weight: 700;\n  color: #4a90e2;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  margin-bottom: 10px;\n}\n.about-header-top .about-main-title {\n  font-size: 44px;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 10px 0;\n  line-height: 1.2;\n}\n@media (max-width: 768px) {\n  .about-header-top .about-main-title {\n    font-size: 32px;\n  }\n}\n.about-header-top .about-intro {\n  font-size: 16px;\n  color: #666;\n  margin: 0;\n  font-weight: 500;\n}\n.about-grid {\n  display: grid;\n  grid-template-columns: 380px 1fr;\n  gap: 60px;\n  align-items: flex-start;\n  margin-bottom: 70px;\n}\n@media (max-width: 1024px) {\n  .about-grid {\n    grid-template-columns: 1fr 1fr;\n    gap: 40px;\n    margin-bottom: 50px;\n  }\n}\n@media (max-width: 768px) {\n  .about-grid {\n    grid-template-columns: 1fr;\n    gap: 30px;\n    margin-bottom: 40px;\n  }\n}\n.about-image-side {\n  display: flex;\n  flex-direction: column;\n  gap: 25px;\n}\n.image-container {\n  position: relative;\n}\n.image-wrapper {\n  position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  box-shadow: 0 20px 60px rgba(74, 144, 226, 0.25);\n  aspect-ratio: 1;\n}\n@media (max-width: 768px) {\n  .image-wrapper {\n    aspect-ratio: auto;\n    height: 350px;\n  }\n}\n.image-wrapper img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.image-wrapper .image-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(74, 144, 226, 0.1) 0%,\n      rgba(53, 122, 189, 0.1) 100%);\n}\n.floating-badge {\n  position: absolute;\n  bottom: 20px;\n  left: 15px;\n  background: white;\n  padding: 16px 20px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);\n  animation: floatUp 3s ease-in-out infinite;\n}\n.floating-badge .badge-icon {\n  font-size: 2rem;\n}\n.floating-badge .badge-text strong {\n  display: block;\n  font-size: 14px;\n  color: #1a3a52;\n  margin-bottom: 2px;\n}\n.floating-badge .badge-text p {\n  font-size: 12px;\n  color: #666;\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .floating-badge {\n    position: static;\n  }\n}\n@keyframes floatUp {\n  0%, 100% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 15px;\n}\n.stat-box {\n  background: white;\n  padding: 20px;\n  border-radius: 12px;\n  text-align: center;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);\n  transition: all 0.3s ease;\n}\n.stat-box:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.15);\n}\n.stat-box .stat-number {\n  font-size: 24px;\n  font-weight: 800;\n  color: #4a90e2;\n  margin-bottom: 6px;\n}\n.stat-box .stat-label {\n  font-size: 12px;\n  color: #666;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.about-content {\n  display: flex;\n  flex-direction: column;\n  gap: 30px;\n}\n.content-text h3 {\n  font-size: 26px;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 16px 0;\n  line-height: 1.3;\n}\n.content-text p {\n  font-size: 15px;\n  color: #555;\n  line-height: 1.7;\n  margin-bottom: 14px;\n}\n.content-text p strong {\n  color: #4a90e2;\n  font-weight: 700;\n}\n.content-text p:last-child {\n  margin-bottom: 0;\n}\n.two-column-section {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 30px;\n}\n@media (max-width: 1024px) {\n  .two-column-section {\n    grid-template-columns: 1fr;\n    gap: 30px;\n  }\n}\n.program-highlights h4 {\n  font-size: 18px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 16px 0;\n  text-transform: capitalize;\n}\n.program-highlights .highlight-cards {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.highlight-card {\n  background: white;\n  padding: 18px 16px;\n  border-radius: 12px;\n  border-left: 4px solid #4a90e2;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  transition: all 0.3s ease;\n  text-align: left;\n}\n.highlight-card:hover {\n  box-shadow: 0 6px 16px rgba(74, 144, 226, 0.15);\n  transform: translateY(-2px);\n}\n.highlight-card .card-icon {\n  font-size: 28px;\n  margin-bottom: 10px;\n  display: block;\n}\n.highlight-card h5 {\n  font-size: 14px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 6px 0;\n}\n.highlight-card p {\n  font-size: 12px;\n  color: #666;\n  margin: 0;\n  line-height: 1.5;\n}\n.why-choose-box h4 {\n  font-size: 18px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 16px 0;\n  text-transform: capitalize;\n}\n.why-choose-box .benefit-cards {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.benefit-card {\n  background: white;\n  padding: 18px 16px;\n  border-radius: 12px;\n  border-top: 4px solid #4a90e2;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  transition: all 0.3s ease;\n  text-align: center;\n}\n.benefit-card:hover {\n  box-shadow: 0 6px 16px rgba(74, 144, 226, 0.15);\n  transform: translateY(-2px);\n}\n.benefit-card .benefit-icon {\n  font-size: 28px;\n  margin-bottom: 10px;\n  display: block;\n}\n.benefit-card p {\n  font-size: 12px;\n  color: #666;\n  margin: 0;\n  line-height: 1.5;\n  font-weight: 500;\n}\n.vision-mission-wrapper {\n  display: flex;\n  justify-content: center;\n  width: 100%;\n  padding-top: 40px;\n  border-top: 1px solid rgba(74, 144, 226, 0.1);\n}\n@media (max-width: 768px) {\n  .vision-mission-wrapper {\n    padding-top: 30px;\n  }\n}\n.vision-mission {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 30px;\n  max-width: 700px;\n  width: 100%;\n}\n@media (max-width: 768px) {\n  .vision-mission {\n    grid-template-columns: 1fr;\n    gap: 20px;\n    max-width: 100%;\n  }\n}\n.vision-mission .vm-card {\n  background: white;\n  padding: 28px;\n  border-radius: 12px;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);\n  transition: all 0.3s ease;\n  text-align: center;\n  border-bottom: 4px solid #4a90e2;\n}\n.vision-mission .vm-card:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 12px 30px rgba(74, 144, 226, 0.15);\n}\n.vision-mission .vm-card .vm-icon {\n  font-size: 2.5rem;\n  margin-bottom: 12px;\n  display: block;\n}\n.vision-mission .vm-card h5 {\n  font-size: 18px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 12px 0;\n}\n.vision-mission .vm-card p {\n  font-size: 14px;\n  color: #666;\n  line-height: 1.6;\n  margin: 0;\n}\n@keyframes floatUp {\n  0%, 100% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n/*# sourceMappingURL=about.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(About, { className: "About", filePath: "src/app/components/swimming/about/about.ts", lineNumber: 11 });
})();

// src/app/components/swimming/coaches/coaches.ts
var _forTrack0 = ($index, $item) => $item._id || $item.fullName;
function Coaches_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 6);
    \u0275\u0275domElement(1, "div", 9);
    \u0275\u0275domElementStart(2, "p");
    \u0275\u0275text(3, "Memuat data pelatih...");
    \u0275\u0275domElementEnd()();
  }
}
function Coaches_Conditional_10_For_4_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const coach_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(coach_r4.bio);
  }
}
function Coaches_Conditional_10_For_4_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 20)(1, "div", 21)(2, "img", 22);
    \u0275\u0275domListener("error", function Coaches_Conditional_10_For_4_For_3_Template_img_error_2_listener($event) {
      \u0275\u0275restoreView(_r3);
      return \u0275\u0275resetView($event.target.src = "assets/images/default-avatar.svg");
    });
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "div", 23)(4, "span", 24);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(6, "div", 25)(7, "h3", 26);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(9, Coaches_Conditional_10_For_4_For_3_Conditional_9_Template, 2, 1, "p", 27);
    \u0275\u0275domElementStart(10, "div", 28)(11, "span", 29);
    \u0275\u0275text(12);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const coach_r4 = ctx.$implicit;
    const slideIndex_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.getIsCoachActiveForSlide(slideIndex_r5, coach_r4));
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("src", ctx_r1.getPhotoUrl(coach_r4.photo), \u0275\u0275sanitizeUrl)("alt", coach_r4.fullName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", coach_r4.experience, " Tahun Pengalaman ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(coach_r4.fullName);
    \u0275\u0275advance();
    \u0275\u0275conditional(coach_r4.bio ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", coach_r4.status === "Aktif");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", coach_r4.status, " ");
  }
}
function Coaches_Conditional_10_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 13)(1, "div", 18);
    \u0275\u0275repeaterCreate(2, Coaches_Conditional_10_For_4_For_3_Template, 13, 10, "div", 19, _forTrack0);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const slideIndex_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.getCoachesForSlide(slideIndex_r5));
  }
}
function Coaches_Conditional_10_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "button", 31);
    \u0275\u0275domListener("click", function Coaches_Conditional_10_Conditional_9_For_2_Template_button_click_0_listener() {
      const dot_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.goToSlide(dot_r7));
    });
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const dot_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", dot_r7 === ctx_r1.currentIndex());
    \u0275\u0275attribute("aria-label", "Go to slide " + (dot_r7 + 1));
  }
}
function Coaches_Conditional_10_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 16);
    \u0275\u0275repeaterCreate(1, Coaches_Conditional_10_Conditional_9_For_2_Template, 1, 3, "button", 30, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.getSlideArray());
  }
}
function Coaches_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 10);
    \u0275\u0275domListener("mouseenter", function Coaches_Conditional_10_Template_div_mouseenter_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pauseAutoSlide());
    })("mouseleave", function Coaches_Conditional_10_Template_div_mouseleave_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resumeAutoSlide());
    });
    \u0275\u0275domElementStart(1, "div", 11)(2, "div", 12);
    \u0275\u0275repeaterCreate(3, Coaches_Conditional_10_For_4_Template, 4, 0, "div", 13, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(5, "button", 14);
    \u0275\u0275domListener("click", function Coaches_Conditional_10_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevSlide());
    });
    \u0275\u0275text(6, " \u2039 ");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "button", 15);
    \u0275\u0275domListener("click", function Coaches_Conditional_10_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextSlide());
    });
    \u0275\u0275text(8, " \u203A ");
    \u0275\u0275domElementEnd();
    \u0275\u0275conditionalCreate(9, Coaches_Conditional_10_Conditional_9_Template, 3, 0, "div", 16);
    \u0275\u0275domElementStart(10, "button", 17);
    \u0275\u0275domListener("click", function Coaches_Conditional_10_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleAutoSlide());
    });
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("transform", "translateX(-" + ctx_r1.currentIndex() * 100 + "%)");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.getSlideArray());
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx_r1.getTotalSlides() <= 1);
    \u0275\u0275attribute("aria-label", "Previous slide");
    \u0275\u0275advance(2);
    \u0275\u0275domProperty("disabled", ctx_r1.getTotalSlides() <= 1);
    \u0275\u0275attribute("aria-label", "Next slide");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.getTotalSlides() > 1 ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.isAutoSliding());
    \u0275\u0275domProperty("title", ctx_r1.isAutoSliding() ? "Pause auto slide" : "Resume auto slide");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isAutoSliding() ? "\u23F8" : "\u25B6", " ");
  }
}
function Coaches_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 8)(1, "div", 32);
    \u0275\u0275text(2, "\u{1F465}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(3, "h3");
    \u0275\u0275text(4, "Belum Ada Data Pelatih");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "p");
    \u0275\u0275text(6, "Data pelatih akan ditampilkan di sini");
    \u0275\u0275domElementEnd()();
  }
}
var Coaches = class _Coaches {
  coachService;
  // ==================== SIGNALS ====================
  coaches = signal([], ...ngDevMode ? [{ debugName: "coaches" }] : []);
  currentIndex = signal(0, ...ngDevMode ? [{ debugName: "currentIndex" }] : []);
  isAutoSliding = signal(true, ...ngDevMode ? [{ debugName: "isAutoSliding" }] : []);
  isLoading = signal(true, ...ngDevMode ? [{ debugName: "isLoading" }] : []);
  screenWidth = signal(typeof window !== "undefined" ? window.innerWidth : 1024, ...ngDevMode ? [{ debugName: "screenWidth" }] : []);
  // ==================== RXJS ====================
  destroy$ = new Subject();
  // ==================== COMPUTED SIGNALS ====================
  coachesPerSlide = computed(() => {
    const width = this.screenWidth();
    if (width <= 768)
      return 1;
    if (width <= 1024)
      return 2;
    return 3;
  }, ...ngDevMode ? [{ debugName: "coachesPerSlide" }] : []);
  totalSlides = computed(() => {
    const coaches = this.coaches();
    if (coaches.length === 0)
      return 1;
    return Math.ceil(coaches.length / this.coachesPerSlide());
  }, ...ngDevMode ? [{ debugName: "totalSlides" }] : []);
  // ==================== PRIVATE PROPERTIES ====================
  autoSlideInterval;
  autoSlideDelay = 5e3;
  resizeListener;
  // ==================== CONSTRUCTOR ====================
  constructor(coachService) {
    this.coachService = coachService;
  }
  // ==================== LIFECYCLE HOOKS ====================
  ngOnInit() {
    console.log("\u{1F3CA} Coaches component initialized");
    this.loadCoaches();
    this.setupResizeListener();
    this.startAutoSlide();
  }
  ngOnDestroy() {
    console.log("\u{1F3CA} Coaches component destroyed");
    this.stopAutoSlide();
    this.removeResizeListener();
    this.destroy$.next();
    this.destroy$.complete();
  }
  // ==================== SCREEN SIZE DETECTION ====================
  setupResizeListener() {
    if (typeof window === "undefined")
      return;
    this.resizeListener = () => {
      const newWidth = window.innerWidth;
      const oldWidth = this.screenWidth();
      if (Math.abs(newWidth - oldWidth) > 50) {
        console.log("\u{1F4F1} Screen resized:", oldWidth, "\u2192", newWidth);
        this.screenWidth.set(newWidth);
        if (this.currentIndex() >= this.totalSlides()) {
          this.currentIndex.set(0);
        }
      }
    };
    window.addEventListener("resize", this.resizeListener);
  }
  removeResizeListener() {
    if (this.resizeListener && typeof window !== "undefined") {
      window.removeEventListener("resize", this.resizeListener);
    }
  }
  onOrientationChange(event) {
    console.log("\u{1F504} Orientation changed");
    setTimeout(() => {
      if (typeof window !== "undefined") {
        this.screenWidth.set(window.innerWidth);
      }
    }, 100);
  }
  // ==================== DATA LOADING ====================
  /**
   * ✅ FIXED: Use pagination endpoint instead of /simple
   */
  loadCoaches() {
    console.log("\u{1F4CA} Loading coaches...");
    this.isLoading.set(true);
    this.coachService.getCoaches(
      1,
      // page 1
      1e3,
      // large limit to get all
      "Semua",
      // all statuses
      "",
      // no search
      "fullName",
      // sort by name
      "asc"
      // ascending
    ).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        console.log("\u2705 API Response:", response);
        const allCoaches = response.data || [];
        console.log(`\u2705 Total coaches loaded: ${allCoaches.length}`);
        const activeCoaches = allCoaches.filter((c) => {
          console.log(`Coach ${c.fullName}: status = "${c.status}"`);
          return c.status === "Aktif";
        });
        console.log("\u{1F4CA} Stats:", {
          total: allCoaches.length,
          active: activeCoaches.length,
          inactive: allCoaches.filter((c) => c.status === "Non-Aktif").length,
          onLeave: allCoaches.filter((c) => c.status === "Cuti").length
        });
        console.log("\u2705 Active coaches for display:", activeCoaches);
        this.coaches.set(activeCoaches);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error("\u274C Error loading coaches:", error);
        this.coaches.set([]);
        this.isLoading.set(false);
      }
    });
  }
  // ==================== PHOTO HANDLING ====================
  getPhotoUrl(photoPath) {
    if (!photoPath || photoPath.trim() === "") {
      return "assets/images/default-avatar.svg";
    }
    if (photoPath.startsWith("http") || photoPath.startsWith("https") || photoPath.startsWith("data:")) {
      return photoPath;
    }
    if (photoPath.startsWith("/uploads") || photoPath.startsWith("uploads")) {
      const baseUrl = environment.apiUrl.replace("/api", "");
      return `${baseUrl}${photoPath.startsWith("/") ? "" : "/"}${photoPath}`;
    }
    return "assets/images/default-avatar.svg";
  }
  // ==================== SLIDE DATA GETTERS ====================
  getCoachesForSlide(slideIndex) {
    const start = slideIndex * this.coachesPerSlide();
    const end = start + this.coachesPerSlide();
    return this.coaches().slice(start, end);
  }
  getIsCoachActiveForSlide(slideIndex, coach) {
    return slideIndex === this.currentIndex();
  }
  // ==================== CAROUSEL NAVIGATION ====================
  nextSlide() {
    const max = this.totalSlides() - 1;
    this.currentIndex.update((current) => current >= max ? 0 : current + 1);
    console.log("\u27A1\uFE0F Next slide:", this.currentIndex());
  }
  prevSlide() {
    const max = this.totalSlides() - 1;
    this.currentIndex.update((current) => current <= 0 ? max : current - 1);
    console.log("\u2B05\uFE0F Previous slide:", this.currentIndex());
  }
  goToSlide(index) {
    if (index >= 0 && index < this.totalSlides()) {
      this.currentIndex.set(index);
      this.resetAutoSlide();
      console.log("\u{1F3AF} Go to slide:", index);
    }
  }
  isCoachActive(coachIndex) {
    const slideIndex = Math.floor(coachIndex / this.coachesPerSlide());
    return slideIndex === this.currentIndex();
  }
  // ==================== AUTO SLIDE CONTROLS ====================
  startAutoSlide() {
    this.stopAutoSlide();
    if (typeof window === "undefined")
      return;
    this.autoSlideInterval = setInterval(() => {
      if (this.isAutoSliding()) {
        this.nextSlide();
      }
    }, this.autoSlideDelay);
    console.log("\u25B6\uFE0F Auto slide started");
  }
  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }
  resetAutoSlide() {
    if (this.isAutoSliding()) {
      this.startAutoSlide();
    }
  }
  toggleAutoSlide() {
    this.isAutoSliding.update((val) => !val);
    if (this.isAutoSliding()) {
      this.startAutoSlide();
      console.log("\u25B6\uFE0F Auto slide enabled");
    } else {
      this.stopAutoSlide();
      console.log("\u23F8\uFE0F Auto slide disabled");
    }
  }
  pauseAutoSlide() {
    this.stopAutoSlide();
  }
  resumeAutoSlide() {
    if (this.isAutoSliding()) {
      this.startAutoSlide();
    }
  }
  // ==================== HELPER METHODS ====================
  getTotalSlides() {
    return this.totalSlides();
  }
  getCoachesPerSlide() {
    return this.coachesPerSlide();
  }
  getSlideArray() {
    return Array(this.totalSlides()).fill(0).map((_, i) => i);
  }
  trackByCoach(index, coach) {
    return coach._id || coach.coachId || coach.fullName;
  }
  trackBySlide(index) {
    return index;
  }
  static \u0275fac = function Coaches_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Coaches)(\u0275\u0275directiveInject(CoachService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Coaches, selectors: [["app-coaches"]], hostBindings: function Coaches_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("orientationchange", function Coaches_orientationchange_HostBindingHandler($event) {
        return ctx.onOrientationChange($event);
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 12, vars: 3, consts: [["id", "coaches", 1, "coaches-section"], [1, "container"], [1, "section-header"], [1, "section-badge"], [1, "section-title"], [1, "section-description"], [1, "loading-container"], [1, "coaches-carousel"], [1, "empty-state"], [1, "spinner"], [1, "coaches-carousel", 3, "mouseenter", "mouseleave"], [1, "carousel-track"], [1, "carousel-slides"], [1, "carousel-slide"], ["type", "button", 1, "carousel-btn", "prev", 3, "click", "disabled"], ["type", "button", 1, "carousel-btn", "next", 3, "click", "disabled"], [1, "carousel-dots"], ["type", "button", 1, "auto-slide-toggle", 3, "click", "title"], [1, "coaches-grid"], [1, "coach-card", 3, "active"], [1, "coach-card"], [1, "coach-photo-container"], ["loading", "lazy", 1, "coach-photo", 3, "error", "src", "alt"], [1, "coach-overlay"], [1, "coach-experience"], [1, "coach-info"], [1, "coach-name"], [1, "coach-bio"], [1, "coach-status"], [1, "status-badge"], ["type", "button", 1, "dot", 3, "active"], ["type", "button", 1, "dot", 3, "click"], [1, "empty-icon"]], template: function Coaches_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "Tim Profesional");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "h2", 4);
      \u0275\u0275text(6, "Pelatih Berpengalaman");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "p", 5);
      \u0275\u0275text(8, " Dipandu oleh pelatih tersertifikasi dengan pengalaman bertahun-tahun dalam membimbing siswa mencapai potensi terbaiknya ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275conditionalCreate(9, Coaches_Conditional_9_Template, 4, 0, "div", 6);
      \u0275\u0275conditionalCreate(10, Coaches_Conditional_10_Template, 12, 11, "div", 7);
      \u0275\u0275conditionalCreate(11, Coaches_Conditional_11_Template, 7, 0, "div", 8);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.isLoading() ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.isLoading() && ctx.coaches().length > 0 ? 10 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.isLoading() && ctx.coaches().length === 0 ? 11 : -1);
    }
  }, dependencies: [CommonModule], styles: ["\n\n.coaches-section[_ngcontent-%COMP%] {\n  padding: 100px 0;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  position: relative;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .coaches-section[_ngcontent-%COMP%] {\n    padding: 60px 0;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-section[_ngcontent-%COMP%] {\n    padding: 40px 0;\n  }\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 2rem;\n}\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    padding: 0 1rem;\n  }\n}\n.section-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 4rem;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%] {\n    margin-bottom: 3rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header[_ngcontent-%COMP%] {\n    margin-bottom: 2rem;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.5rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-radius: 50px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-badge[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n    padding: 0.4rem 1.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header[_ngcontent-%COMP%]   .section-badge[_ngcontent-%COMP%] {\n    font-size: 0.8rem;\n    padding: 0.35rem 1rem;\n    margin-bottom: 0.8rem;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  color: #1a3a52;\n  margin: 0 0 1rem 0;\n  font-weight: 800;\n  line-height: 1.2;\n}\n@media (max-width: 1024px) {\n  .section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    font-size: 2.2rem;\n  }\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n    margin-bottom: 0.8rem;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #5a6c7d;\n  max-width: 600px;\n  margin: 0 auto;\n  line-height: 1.6;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n    font-size: 1rem;\n    line-height: 1.5;\n  }\n}\n@media (max-width: 480px) {\n  .section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n  }\n}\n.loading-container[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 4rem 0;\n}\n@media (max-width: 480px) {\n  .loading-container[_ngcontent-%COMP%] {\n    padding: 3rem 0;\n  }\n}\n.loading-container[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #3b6fad;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n  margin: 0 auto 1rem;\n}\n@media (max-width: 480px) {\n  .loading-container[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n    width: 40px;\n    height: 40px;\n    border: 3px solid #f3f3f3;\n    border-top: 3px solid #3b6fad;\n  }\n}\n.loading-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n  font-size: 1rem;\n  margin: 0;\n}\n@media (max-width: 480px) {\n  .loading-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 0 60px;\n  margin: 0 auto;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel[_ngcontent-%COMP%] {\n    padding: 0 50px;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%] {\n    padding: 0 45px;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%] {\n    padding: 0 40px;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-track[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border-radius: 20px;\n  background: white;\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-track[_ngcontent-%COMP%] {\n    border-radius: 15px;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-slides[_ngcontent-%COMP%] {\n  display: flex;\n  transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-slide[_ngcontent-%COMP%] {\n  min-width: 100%;\n  flex-shrink: 0;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coaches-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 2rem;\n  padding: 1rem;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coaches-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 1.5rem;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coaches-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1.5rem;\n    padding: 0.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coaches-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n    padding: 0;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 20px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  opacity: 0.7;\n  transform: scale(0.95);\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%] {\n    border-radius: 15px;\n    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card.active[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: scale(1);\n  box-shadow: 0 15px 40px rgba(59, 111, 173, 0.3);\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card.active[_ngcontent-%COMP%] {\n    box-shadow: 0 12px 30px rgba(59, 111, 173, 0.25);\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-10px) scale(1);\n  box-shadow: 0 20px 50px rgba(59, 111, 173, 0.4);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]:hover   .coach-photo[_ngcontent-%COMP%] {\n  transform: scale(1.1);\n  filter: grayscale(0) !important;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]:hover   .coach-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]:hover {\n    transform: translateY(-8px) scale(1);\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]:hover {\n    transform: translateY(-5px) scale(1);\n    box-shadow: 0 15px 40px rgba(59, 111, 173, 0.3);\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 3/4;\n  min-height: 300px;\n  max-height: 400px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  flex-shrink: 0;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%] {\n    aspect-ratio: 3/4;\n    min-height: 280px;\n    max-height: 380px;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%] {\n    aspect-ratio: 16/12;\n    min-height: 250px;\n    max-height: 350px;\n  }\n}\n@media (max-width: 640px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%] {\n    aspect-ratio: 4/5;\n    min-height: 280px;\n    max-height: 360px;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%] {\n    aspect-ratio: 16/20;\n    min-height: 250px;\n    max-height: 320px;\n  }\n}\n@media (max-width: 380px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%] {\n    min-height: 220px;\n    max-height: 280px;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%]   .coach-photo[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 30%;\n  transition: all 0.5s ease;\n  display: block;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%]   .coach-photo.grayscale[_ngcontent-%COMP%] {\n  filter: grayscale(100%);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%]   .coach-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(59, 111, 173, 0.95) 0%,\n      rgba(59, 111, 173, 0.7) 30%,\n      transparent 100%);\n  padding: 2rem 1rem 1.5rem;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%]   .coach-overlay[_ngcontent-%COMP%] {\n    padding: 1.5rem 1rem 1rem;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%]   .coach-overlay[_ngcontent-%COMP%]   .coach-experience[_ngcontent-%COMP%] {\n  color: white;\n  font-size: 0.9rem;\n  font-weight: 600;\n  display: block;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n  margin: 0;\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-photo-container[_ngcontent-%COMP%]   .coach-overlay[_ngcontent-%COMP%]   .coach-experience[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%] {\n    padding: 1.3rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-name[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  color: #1a3a52;\n  margin: 0 0 0.5rem 0;\n  font-weight: 700;\n  line-height: 1.3;\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-name[_ngcontent-%COMP%] {\n    font-size: 1.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-name[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n    margin-bottom: 0.4rem;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-bio[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n  font-size: 0.95rem;\n  line-height: 1.6;\n  margin: 0 0 1rem 0;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  flex: 1;\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-bio[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n    line-height: 1.5;\n    -webkit-line-clamp: 2;\n    margin-bottom: 0.8rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-bio[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n    line-height: 1.4;\n    -webkit-line-clamp: 2;\n    margin-bottom: 0.6rem;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-status[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  margin-top: auto;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-status[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n  padding: 0.4rem 1rem;\n  background: #e0e0e0;\n  color: #757575;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  white-space: nowrap;\n  border: none;\n  transition: all 0.3s ease;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-status[_ngcontent-%COMP%]   .status-badge.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  color: white;\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-status[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n    font-size: 0.8rem;\n    padding: 0.35rem 0.9rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .coach-card[_ngcontent-%COMP%]   .coach-info[_ngcontent-%COMP%]   .coach-status[_ngcontent-%COMP%]   .status-badge[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n    padding: 0.3rem 0.8rem;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 50px;\n  height: 50px;\n  background: white;\n  border: 2px solid #3b6fad;\n  border-radius: 50%;\n  font-size: 2rem;\n  color: #3b6fad;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);\n  padding: 0;\n  line-height: 1;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  transform: translateY(-50%) scale(1.1);\n  box-shadow: 0 6px 20px rgba(59, 111, 173, 0.3);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(-50%) scale(0.95);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-btn.prev[_ngcontent-%COMP%] {\n  left: 0;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-btn.next[_ngcontent-%COMP%] {\n  right: 0;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-btn[_ngcontent-%COMP%] {\n    width: 45px;\n    height: 45px;\n    font-size: 1.8rem;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-btn[_ngcontent-%COMP%] {\n    width: 40px;\n    height: 40px;\n    font-size: 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-btn[_ngcontent-%COMP%] {\n    width: 35px;\n    height: 35px;\n    font-size: 1.2rem;\n    border: 1.5px solid #3b6fad;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n  margin-top: 2rem;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%] {\n    margin-top: 1.5rem;\n    gap: 8px;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%] {\n    gap: 6px;\n    margin-top: 1.2rem;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: #d0d0d0;\n  border: none;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  padding: 0;\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%]:hover {\n  background: #3b6fad;\n  transform: scale(1.2);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%]:active {\n  transform: scale(0.9);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  width: 30px;\n  border-radius: 10px;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n    width: 11px;\n    height: 11px;\n  }\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot.active[_ngcontent-%COMP%] {\n    width: 28px;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n    width: 10px;\n    height: 10px;\n  }\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot.active[_ngcontent-%COMP%] {\n    width: 26px;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n    width: 8px;\n    height: 8px;\n  }\n  .coaches-carousel[_ngcontent-%COMP%]   .carousel-dots[_ngcontent-%COMP%]   .dot.active[_ngcontent-%COMP%] {\n    width: 20px;\n    border-radius: 8px;\n  }\n}\n.coaches-carousel[_ngcontent-%COMP%]   .auto-slide-toggle[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -50px;\n  right: 0;\n  width: 40px;\n  height: 40px;\n  background: white;\n  border: 2px solid #3b6fad;\n  border-radius: 50%;\n  font-size: 1.2rem;\n  color: #3b6fad;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .auto-slide-toggle[_ngcontent-%COMP%]:hover {\n  background: #3b6fad;\n  color: white;\n  transform: scale(1.1);\n  box-shadow: 0 6px 15px rgba(59, 111, 173, 0.2);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .auto-slide-toggle[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n.coaches-carousel[_ngcontent-%COMP%]   .auto-slide-toggle.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  border-color: #4caf50;\n  color: white;\n  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);\n}\n@media (max-width: 1024px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .auto-slide-toggle[_ngcontent-%COMP%] {\n    top: -45px;\n    width: 37px;\n    height: 37px;\n    font-size: 1.1rem;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .auto-slide-toggle[_ngcontent-%COMP%] {\n    top: -40px;\n    width: 35px;\n    height: 35px;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel[_ngcontent-%COMP%]   .auto-slide-toggle[_ngcontent-%COMP%] {\n    top: -35px;\n    width: 30px;\n    height: 30px;\n    font-size: 0.85rem;\n    border: 1.5px solid #3b6fad;\n  }\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 4rem 2rem;\n}\n@media (max-width: 768px) {\n  .empty-state[_ngcontent-%COMP%] {\n    padding: 3rem 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .empty-state[_ngcontent-%COMP%] {\n    padding: 2rem 1rem;\n  }\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 5rem;\n  margin-bottom: 1rem;\n  animation: _ngcontent-%COMP%_float 3s ease-in-out infinite;\n}\n@media (max-width: 480px) {\n  .empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n    font-size: 3.5rem;\n    margin-bottom: 0.8rem;\n  }\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #1a3a52;\n  font-size: 1.5rem;\n  margin: 0 0 0.5rem 0;\n  font-weight: 700;\n}\n@media (max-width: 480px) {\n  .empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n  }\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n  font-size: 1rem;\n  margin: 0;\n}\n@media (max-width: 480px) {\n  .empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n  }\n}\n@keyframes _ngcontent-%COMP%_float {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n*[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n}\nbutton[_ngcontent-%COMP%] {\n  font-family: inherit;\n}\nbutton[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #3b6fad;\n  outline-offset: 2px;\n}\n@media print {\n  .coaches-carousel[_ngcontent-%COMP%], \n   .carousel-btn[_ngcontent-%COMP%], \n   .carousel-dots[_ngcontent-%COMP%], \n   .auto-slide-toggle[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=coaches.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Coaches, [{
    type: Component,
    args: [{ selector: "app-coaches", standalone: true, imports: [CommonModule], template: `<!-- src/app/pages/coaches/coaches.html -->\r
\r
<section class="coaches-section" id="coaches">\r
  <div class="container">\r
    \r
    <!-- Section Header -->\r
    <div class="section-header">\r
      <span class="section-badge">Tim Profesional</span>\r
      <h2 class="section-title">Pelatih Berpengalaman</h2>\r
      <p class="section-description">\r
        Dipandu oleh pelatih tersertifikasi dengan pengalaman bertahun-tahun \r
        dalam membimbing siswa mencapai potensi terbaiknya\r
      </p>\r
    </div>\r
\r
    <!-- Loading State -->\r
    @if (isLoading()) {\r
      <div class="loading-container">\r
        <div class="spinner"></div>\r
        <p>Memuat data pelatih...</p>\r
      </div>\r
    }\r
\r
    <!-- Coaches Carousel -->\r
    @if (!isLoading() && coaches().length > 0) {\r
      <div class="coaches-carousel"\r
           (mouseenter)="pauseAutoSlide()"\r
           (mouseleave)="resumeAutoSlide()">\r
        \r
        <!-- Carousel Track -->\r
        <div class="carousel-track">\r
          <div class="carousel-slides" \r
               [style.transform]="'translateX(-' + (currentIndex() * 100) + '%)'">\r
            \r
            <!-- Generate slides dynamically -->\r
            @for (slideIndex of getSlideArray(); track slideIndex) {\r
              <div class="carousel-slide">\r
                <div class="coaches-grid">\r
                  \r
                  <!-- Show coaches for this slide -->\r
                  @for (coach of getCoachesForSlide(slideIndex); track coach._id || coach.fullName) {\r
                    \r
                    <div class="coach-card" \r
                         [class.active]="getIsCoachActiveForSlide(slideIndex, coach)">\r
                      \r
                      <!-- Photo -->\r
                      <div class="coach-photo-container">\r
                        <img [src]="getPhotoUrl(coach.photo)" \r
                             [alt]="coach.fullName"\r
                             class="coach-photo"\r
                             loading="lazy"\r
                             (error)="$event.target.src='assets/images/default-avatar.svg'">\r
                        <div class="coach-overlay">\r
                          <span class="coach-experience">\r
                            {{ coach.experience }} Tahun Pengalaman\r
                          </span>\r
                        </div>\r
                      </div>\r
\r
                      <!-- Info -->\r
                      <div class="coach-info">\r
                        <h3 class="coach-name">{{ coach.fullName }}</h3>\r
                        \r
                        @if (coach.bio) {\r
                          <p class="coach-bio">{{ coach.bio }}</p>\r
                        }\r
                        \r
                        <div class="coach-status">\r
                          <span class="status-badge" \r
                                [class.active]="coach.status === 'Aktif'">\r
                            {{ coach.status }}\r
                          </span>\r
                        </div>\r
                      </div>\r
                      \r
                    </div>\r
                  }\r
                  \r
                </div>\r
              </div>\r
            }\r
            \r
          </div>\r
        </div>\r
\r
        <!-- Navigation Arrows -->\r
        <button class="carousel-btn prev" \r
                (click)="prevSlide()"\r
                [disabled]="getTotalSlides() <= 1"\r
                [attr.aria-label]="'Previous slide'"\r
                type="button">\r
          \u2039\r
        </button>\r
        \r
        <button class="carousel-btn next" \r
                (click)="nextSlide()"\r
                [disabled]="getTotalSlides() <= 1"\r
                [attr.aria-label]="'Next slide'"\r
                type="button">\r
          \u203A\r
        </button>\r
\r
        <!-- Dots Indicator -->\r
        @if (getTotalSlides() > 1) {\r
          <div class="carousel-dots">\r
            @for (dot of getSlideArray(); track dot) {\r
              <button class="dot"\r
                      [class.active]="dot === currentIndex()"\r
                      (click)="goToSlide(dot)"\r
                      [attr.aria-label]="'Go to slide ' + (dot + 1)"\r
                      type="button">\r
              </button>\r
            }\r
          </div>\r
        }\r
\r
        <!-- Auto Slide Toggle -->\r
        <button class="auto-slide-toggle" \r
                (click)="toggleAutoSlide()"\r
                [class.active]="isAutoSliding()"\r
                [title]="isAutoSliding() ? 'Pause auto slide' : 'Resume auto slide'"\r
                type="button">\r
          {{ isAutoSliding() ? '\u23F8' : '\u25B6' }}\r
        </button>\r
        \r
      </div>\r
    }\r
\r
    <!-- Empty State -->\r
    @if (!isLoading() && coaches().length === 0) {\r
      <div class="empty-state">\r
        <div class="empty-icon">\u{1F465}</div>\r
        <h3>Belum Ada Data Pelatih</h3>\r
        <p>Data pelatih akan ditampilkan di sini</p>\r
      </div>\r
    }\r
    \r
  </div>\r
</section>\r
`, styles: ["/* src/app/components/swimming/coaches/coaches.scss */\n.coaches-section {\n  padding: 100px 0;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  position: relative;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .coaches-section {\n    padding: 60px 0;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-section {\n    padding: 40px 0;\n  }\n}\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 2rem;\n}\n@media (max-width: 768px) {\n  .container {\n    padding: 0 1rem;\n  }\n}\n.section-header {\n  text-align: center;\n  margin-bottom: 4rem;\n}\n@media (max-width: 768px) {\n  .section-header {\n    margin-bottom: 3rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header {\n    margin-bottom: 2rem;\n  }\n}\n.section-header .section-badge {\n  display: inline-block;\n  padding: 0.5rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-radius: 50px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}\n@media (max-width: 768px) {\n  .section-header .section-badge {\n    font-size: 0.85rem;\n    padding: 0.4rem 1.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header .section-badge {\n    font-size: 0.8rem;\n    padding: 0.35rem 1rem;\n    margin-bottom: 0.8rem;\n  }\n}\n.section-header .section-title {\n  font-size: 2.5rem;\n  color: #1a3a52;\n  margin: 0 0 1rem 0;\n  font-weight: 800;\n  line-height: 1.2;\n}\n@media (max-width: 1024px) {\n  .section-header .section-title {\n    font-size: 2.2rem;\n  }\n}\n@media (max-width: 768px) {\n  .section-header .section-title {\n    font-size: 2rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header .section-title {\n    font-size: 1.6rem;\n    margin-bottom: 0.8rem;\n  }\n}\n.section-header .section-description {\n  font-size: 1.1rem;\n  color: #5a6c7d;\n  max-width: 600px;\n  margin: 0 auto;\n  line-height: 1.6;\n}\n@media (max-width: 768px) {\n  .section-header .section-description {\n    font-size: 1rem;\n    line-height: 1.5;\n  }\n}\n@media (max-width: 480px) {\n  .section-header .section-description {\n    font-size: 0.95rem;\n  }\n}\n.loading-container {\n  text-align: center;\n  padding: 4rem 0;\n}\n@media (max-width: 480px) {\n  .loading-container {\n    padding: 3rem 0;\n  }\n}\n.loading-container .spinner {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #3b6fad;\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n  margin: 0 auto 1rem;\n}\n@media (max-width: 480px) {\n  .loading-container .spinner {\n    width: 40px;\n    height: 40px;\n    border: 3px solid #f3f3f3;\n    border-top: 3px solid #3b6fad;\n  }\n}\n.loading-container p {\n  color: #5a6c7d;\n  font-size: 1rem;\n  margin: 0;\n}\n@media (max-width: 480px) {\n  .loading-container p {\n    font-size: 0.95rem;\n  }\n}\n@keyframes spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.coaches-carousel {\n  position: relative;\n  padding: 0 60px;\n  margin: 0 auto;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel {\n    padding: 0 50px;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel {\n    padding: 0 45px;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel {\n    padding: 0 40px;\n  }\n}\n.coaches-carousel .carousel-track {\n  overflow: hidden;\n  border-radius: 20px;\n  background: white;\n}\n@media (max-width: 480px) {\n  .coaches-carousel .carousel-track {\n    border-radius: 15px;\n  }\n}\n.coaches-carousel .carousel-slides {\n  display: flex;\n  transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.coaches-carousel .carousel-slide {\n  min-width: 100%;\n  flex-shrink: 0;\n}\n.coaches-carousel .coaches-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 2rem;\n  padding: 1rem;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel .coaches-grid {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 1.5rem;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel .coaches-grid {\n    grid-template-columns: 1fr;\n    gap: 1.5rem;\n    padding: 0.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coaches-grid {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n    padding: 0;\n  }\n}\n.coaches-carousel .coach-card {\n  background: white;\n  border-radius: 20px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  opacity: 0.7;\n  transform: scale(0.95);\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card {\n    border-radius: 15px;\n    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);\n  }\n}\n.coaches-carousel .coach-card.active {\n  opacity: 1;\n  transform: scale(1);\n  box-shadow: 0 15px 40px rgba(59, 111, 173, 0.3);\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card.active {\n    box-shadow: 0 12px 30px rgba(59, 111, 173, 0.25);\n  }\n}\n.coaches-carousel .coach-card:hover {\n  transform: translateY(-10px) scale(1);\n  box-shadow: 0 20px 50px rgba(59, 111, 173, 0.4);\n}\n.coaches-carousel .coach-card:hover .coach-photo {\n  transform: scale(1.1);\n  filter: grayscale(0) !important;\n}\n.coaches-carousel .coach-card:hover .coach-overlay {\n  opacity: 1;\n}\n@media (max-width: 768px) {\n  .coaches-carousel .coach-card:hover {\n    transform: translateY(-8px) scale(1);\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card:hover {\n    transform: translateY(-5px) scale(1);\n    box-shadow: 0 15px 40px rgba(59, 111, 173, 0.3);\n  }\n}\n.coaches-carousel .coach-card .coach-photo-container {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 3/4;\n  min-height: 300px;\n  max-height: 400px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  flex-shrink: 0;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel .coach-card .coach-photo-container {\n    aspect-ratio: 3/4;\n    min-height: 280px;\n    max-height: 380px;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel .coach-card .coach-photo-container {\n    aspect-ratio: 16/12;\n    min-height: 250px;\n    max-height: 350px;\n  }\n}\n@media (max-width: 640px) {\n  .coaches-carousel .coach-card .coach-photo-container {\n    aspect-ratio: 4/5;\n    min-height: 280px;\n    max-height: 360px;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card .coach-photo-container {\n    aspect-ratio: 16/20;\n    min-height: 250px;\n    max-height: 320px;\n  }\n}\n@media (max-width: 380px) {\n  .coaches-carousel .coach-card .coach-photo-container {\n    min-height: 220px;\n    max-height: 280px;\n  }\n}\n.coaches-carousel .coach-card .coach-photo-container .coach-photo {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 30%;\n  transition: all 0.5s ease;\n  display: block;\n}\n.coaches-carousel .coach-card .coach-photo-container .coach-photo.grayscale {\n  filter: grayscale(100%);\n}\n.coaches-carousel .coach-card .coach-photo-container .coach-overlay {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(59, 111, 173, 0.95) 0%,\n      rgba(59, 111, 173, 0.7) 30%,\n      transparent 100%);\n  padding: 2rem 1rem 1.5rem;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card .coach-photo-container .coach-overlay {\n    padding: 1.5rem 1rem 1rem;\n  }\n}\n.coaches-carousel .coach-card .coach-photo-container .coach-overlay .coach-experience {\n  color: white;\n  font-size: 0.9rem;\n  font-weight: 600;\n  display: block;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n  margin: 0;\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card .coach-photo-container .coach-overlay .coach-experience {\n    font-size: 0.85rem;\n  }\n}\n.coaches-carousel .coach-card .coach-info {\n  padding: 1.5rem;\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n@media (max-width: 768px) {\n  .coaches-carousel .coach-card .coach-info {\n    padding: 1.3rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card .coach-info {\n    padding: 1rem;\n  }\n}\n.coaches-carousel .coach-card .coach-info .coach-name {\n  font-size: 1.3rem;\n  color: #1a3a52;\n  margin: 0 0 0.5rem 0;\n  font-weight: 700;\n  line-height: 1.3;\n}\n@media (max-width: 768px) {\n  .coaches-carousel .coach-card .coach-info .coach-name {\n    font-size: 1.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card .coach-info .coach-name {\n    font-size: 1.1rem;\n    margin-bottom: 0.4rem;\n  }\n}\n.coaches-carousel .coach-card .coach-info .coach-bio {\n  color: #5a6c7d;\n  font-size: 0.95rem;\n  line-height: 1.6;\n  margin: 0 0 1rem 0;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  flex: 1;\n}\n@media (max-width: 768px) {\n  .coaches-carousel .coach-card .coach-info .coach-bio {\n    font-size: 0.9rem;\n    line-height: 1.5;\n    -webkit-line-clamp: 2;\n    margin-bottom: 0.8rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card .coach-info .coach-bio {\n    font-size: 0.85rem;\n    line-height: 1.4;\n    -webkit-line-clamp: 2;\n    margin-bottom: 0.6rem;\n  }\n}\n.coaches-carousel .coach-card .coach-info .coach-status {\n  display: flex;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n  margin-top: auto;\n}\n.coaches-carousel .coach-card .coach-info .coach-status .status-badge {\n  padding: 0.4rem 1rem;\n  background: #e0e0e0;\n  color: #757575;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  white-space: nowrap;\n  border: none;\n  transition: all 0.3s ease;\n}\n.coaches-carousel .coach-card .coach-info .coach-status .status-badge.active {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  color: white;\n}\n@media (max-width: 768px) {\n  .coaches-carousel .coach-card .coach-info .coach-status .status-badge {\n    font-size: 0.8rem;\n    padding: 0.35rem 0.9rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .coach-card .coach-info .coach-status .status-badge {\n    font-size: 0.75rem;\n    padding: 0.3rem 0.8rem;\n  }\n}\n.coaches-carousel .carousel-btn {\n  position: absolute;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 50px;\n  height: 50px;\n  background: white;\n  border: 2px solid #3b6fad;\n  border-radius: 50%;\n  font-size: 2rem;\n  color: #3b6fad;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);\n  padding: 0;\n  line-height: 1;\n}\n.coaches-carousel .carousel-btn:hover:not(:disabled) {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  transform: translateY(-50%) scale(1.1);\n  box-shadow: 0 6px 20px rgba(59, 111, 173, 0.3);\n}\n.coaches-carousel .carousel-btn:active:not(:disabled) {\n  transform: translateY(-50%) scale(0.95);\n}\n.coaches-carousel .carousel-btn:disabled {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.coaches-carousel .carousel-btn.prev {\n  left: 0;\n}\n.coaches-carousel .carousel-btn.next {\n  right: 0;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel .carousel-btn {\n    width: 45px;\n    height: 45px;\n    font-size: 1.8rem;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel .carousel-btn {\n    width: 40px;\n    height: 40px;\n    font-size: 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .carousel-btn {\n    width: 35px;\n    height: 35px;\n    font-size: 1.2rem;\n    border: 1.5px solid #3b6fad;\n  }\n}\n.coaches-carousel .carousel-dots {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n  margin-top: 2rem;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .coaches-carousel .carousel-dots {\n    margin-top: 1.5rem;\n    gap: 8px;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .carousel-dots {\n    gap: 6px;\n    margin-top: 1.2rem;\n  }\n}\n.coaches-carousel .carousel-dots .dot {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: #d0d0d0;\n  border: none;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  padding: 0;\n}\n.coaches-carousel .carousel-dots .dot:hover {\n  background: #3b6fad;\n  transform: scale(1.2);\n}\n.coaches-carousel .carousel-dots .dot:active {\n  transform: scale(0.9);\n}\n.coaches-carousel .carousel-dots .dot.active {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  width: 30px;\n  border-radius: 10px;\n}\n@media (max-width: 1024px) {\n  .coaches-carousel .carousel-dots .dot {\n    width: 11px;\n    height: 11px;\n  }\n  .coaches-carousel .carousel-dots .dot.active {\n    width: 28px;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel .carousel-dots .dot {\n    width: 10px;\n    height: 10px;\n  }\n  .coaches-carousel .carousel-dots .dot.active {\n    width: 26px;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .carousel-dots .dot {\n    width: 8px;\n    height: 8px;\n  }\n  .coaches-carousel .carousel-dots .dot.active {\n    width: 20px;\n    border-radius: 8px;\n  }\n}\n.coaches-carousel .auto-slide-toggle {\n  position: absolute;\n  top: -50px;\n  right: 0;\n  width: 40px;\n  height: 40px;\n  background: white;\n  border: 2px solid #3b6fad;\n  border-radius: 50%;\n  font-size: 1.2rem;\n  color: #3b6fad;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n}\n.coaches-carousel .auto-slide-toggle:hover {\n  background: #3b6fad;\n  color: white;\n  transform: scale(1.1);\n  box-shadow: 0 6px 15px rgba(59, 111, 173, 0.2);\n}\n.coaches-carousel .auto-slide-toggle:active {\n  transform: scale(0.95);\n}\n.coaches-carousel .auto-slide-toggle.active {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #45a049 100%);\n  border-color: #4caf50;\n  color: white;\n  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);\n}\n@media (max-width: 1024px) {\n  .coaches-carousel .auto-slide-toggle {\n    top: -45px;\n    width: 37px;\n    height: 37px;\n    font-size: 1.1rem;\n  }\n}\n@media (max-width: 768px) {\n  .coaches-carousel .auto-slide-toggle {\n    top: -40px;\n    width: 35px;\n    height: 35px;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .coaches-carousel .auto-slide-toggle {\n    top: -35px;\n    width: 30px;\n    height: 30px;\n    font-size: 0.85rem;\n    border: 1.5px solid #3b6fad;\n  }\n}\n.empty-state {\n  text-align: center;\n  padding: 4rem 2rem;\n}\n@media (max-width: 768px) {\n  .empty-state {\n    padding: 3rem 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .empty-state {\n    padding: 2rem 1rem;\n  }\n}\n.empty-state .empty-icon {\n  font-size: 5rem;\n  margin-bottom: 1rem;\n  animation: float 3s ease-in-out infinite;\n}\n@media (max-width: 480px) {\n  .empty-state .empty-icon {\n    font-size: 3.5rem;\n    margin-bottom: 0.8rem;\n  }\n}\n.empty-state h3 {\n  color: #1a3a52;\n  font-size: 1.5rem;\n  margin: 0 0 0.5rem 0;\n  font-weight: 700;\n}\n@media (max-width: 480px) {\n  .empty-state h3 {\n    font-size: 1.3rem;\n  }\n}\n.empty-state p {\n  color: #5a6c7d;\n  font-size: 1rem;\n  margin: 0;\n}\n@media (max-width: 480px) {\n  .empty-state p {\n    font-size: 0.95rem;\n  }\n}\n@keyframes float {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n* {\n  box-sizing: border-box;\n}\nbutton {\n  font-family: inherit;\n}\nbutton:focus-visible {\n  outline: 2px solid #3b6fad;\n  outline-offset: 2px;\n}\n@media print {\n  .coaches-carousel,\n  .carousel-btn,\n  .carousel-dots,\n  .auto-slide-toggle {\n    display: none;\n  }\n}\n/*# sourceMappingURL=coaches.css.map */\n"] }]
  }], () => [{ type: CoachService }], { onOrientationChange: [{
    type: HostListener,
    args: ["window:orientationchange", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Coaches, { className: "Coaches", filePath: "src/app/components/swimming/coaches/coaches.ts", lineNumber: 18 });
})();

// src/app/components/swimming/gallery/gallery.ts
function Gallery_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 9);
    \u0275\u0275domElement(1, "img", 13);
    \u0275\u0275domElementStart(2, "div", 14)(3, "span", 15);
    \u0275\u0275text(4, "\u2728");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const image_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275domProperty("src", image_r1, \u0275\u0275sanitizeUrl);
  }
}
function Gallery_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 9);
    \u0275\u0275domElement(1, "img", 13);
    \u0275\u0275domElementStart(2, "div", 14)(3, "span", 15);
    \u0275\u0275text(4, "\u2728");
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const image_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275domProperty("src", image_r2, \u0275\u0275sanitizeUrl);
  }
}
var Gallery = class _Gallery {
  router = inject(Router);
  // 6 Gallery Images dari folder assets/gallery
  galleryImages = signal([
    "/assets/gallery/DSC00031.jpg",
    "/assets/gallery/DSC06275.jpg",
    "/assets/gallery/DSC06469.jpg",
    "/assets/gallery/DSC07243.jpg",
    "/assets/gallery/DSC07624.jpg",
    "/assets/gallery/DSC07655.jpg"
  ], ...ngDevMode ? [{ debugName: "galleryImages" }] : []);
  // First row (3 images - runs right)
  getFirstRow() {
    return this.galleryImages().slice(0, 3);
  }
  // Second row (3 images - runs left)
  getSecondRow() {
    return this.galleryImages().slice(3, 6);
  }
  // Navigate to registration page
  navigateToRegistration() {
    this.router.navigate(["/registration"]);
  }
  static \u0275fac = function Gallery_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Gallery)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Gallery, selectors: [["app-gallery"]], decls: 26, vars: 0, consts: [[1, "gallery-section"], [1, "container"], [1, "section-header"], [1, "section-badge"], [1, "section-title"], [1, "section-description"], [1, "gallery-running"], [1, "gallery-row", "gallery-row-right"], [1, "gallery-track"], [1, "gallery-card"], [1, "gallery-row", "gallery-row-left"], [1, "gallery-cta"], [1, "btn-cta", 3, "click"], ["loading", "lazy", 3, "src"], [1, "image-overlay"], [1, "view-icon"]], template: function Gallery_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "Galeri Foto");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "h2", 4);
      \u0275\u0275text(6, "Momen Berharga Kami");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "p", 5);
      \u0275\u0275text(8, " Lihat kebahagiaan dan pencapaian siswa Lafi Swimming Academy ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(9, "div", 6)(10, "div", 7)(11, "div", 8);
      \u0275\u0275repeaterCreate(12, Gallery_For_13_Template, 5, 1, "div", 9, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(14, "div", 10)(15, "div", 8);
      \u0275\u0275repeaterCreate(16, Gallery_For_17_Template, 5, 1, "div", 9, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(18, "div", 11)(19, "p");
      \u0275\u0275text(20, "Ingin menjadi bagian dari keluarga Lafi Swimming Academy?");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(21, "button", 12);
      \u0275\u0275domListener("click", function Gallery_Template_button_click_21_listener() {
        return ctx.navigateToRegistration();
      });
      \u0275\u0275domElementStart(22, "span");
      \u0275\u0275text(23, "\u{1F4DD}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(24, "span");
      \u0275\u0275text(25, "Daftar Sekarang");
      \u0275\u0275domElementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275repeater(ctx.getFirstRow().concat(ctx.getFirstRow()));
      \u0275\u0275advance(4);
      \u0275\u0275repeater(ctx.getSecondRow().concat(ctx.getSecondRow()));
    }
  }, dependencies: [CommonModule], styles: ['\n\n.gallery-section[_ngcontent-%COMP%] {\n  padding: 100px 0;\n  background:\n    linear-gradient(\n      180deg,\n      #ffffff 0%,\n      #f8f9ff 50%,\n      #e8ebff 100%);\n  position: relative;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .gallery-section[_ngcontent-%COMP%] {\n    padding: 60px 0;\n  }\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 2rem;\n}\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    padding: 0 1rem;\n  }\n}\n.section-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 4rem;\n}\n.section-header[_ngcontent-%COMP%]   .section-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.5rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-radius: 50px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n}\n.section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  color: #1a3a52;\n  margin: 0 0 1rem 0;\n  font-weight: 800;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #5a6c7d;\n  max-width: 600px;\n  margin: 0 auto;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n.gallery-running[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%] {\n  overflow: hidden;\n  padding: 1rem 0;\n  margin-bottom: 2rem;\n  position: relative;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]::before, \n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 150px;\n  z-index: 2;\n  pointer-events: none;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]::before {\n  left: 0;\n  background:\n    linear-gradient(\n      to right,\n      #f8f9ff,\n      transparent);\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]::after {\n  right: 0;\n  background:\n    linear-gradient(\n      to left,\n      #f8f9ff,\n      transparent);\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2rem;\n  width: fit-content;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]:hover {\n  animation-play-state: paused;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 400px;\n  height: 300px;\n  position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n@media (max-width: 768px) {\n  .gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%] {\n    width: 320px;\n    height: 240px;\n  }\n}\n@media (max-width: 480px) {\n  .gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%] {\n    width: 280px;\n    height: 210px;\n  }\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.5s ease;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%]   .image-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(59, 111, 173, 0.9) 0%,\n      transparent 100%);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%]   .image-overlay[_ngcontent-%COMP%]   .view-icon[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  transform: scale(0);\n  transition: transform 0.3s ease;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-10px) scale(1.05);\n  box-shadow: 0 20px 50px rgba(59, 111, 173, 0.4);\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.1);\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%]:hover   .image-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%]   .gallery-card[_ngcontent-%COMP%]:hover   .image-overlay[_ngcontent-%COMP%]   .view-icon[_ngcontent-%COMP%] {\n  transform: scale(1);\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row.gallery-row-right[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_scrollRight 30s linear infinite;\n}\n.gallery-running[_ngcontent-%COMP%]   .gallery-row.gallery-row-left[_ngcontent-%COMP%]   .gallery-track[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_scrollLeft 30s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_scrollRight {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(calc(-1200px - 6rem));\n  }\n}\n@keyframes _ngcontent-%COMP%_scrollLeft {\n  0% {\n    transform: translateX(calc(-1200px - 6rem));\n  }\n  100% {\n    transform: translateX(0);\n  }\n}\n.gallery-cta[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 2rem;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  border-radius: 20px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n}\n.gallery-cta[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  color: #1a3a52;\n  margin: 0 0 1.5rem 0;\n  font-weight: 600;\n}\n@media (max-width: 768px) {\n  .gallery-cta[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n}\n.gallery-cta[_ngcontent-%COMP%]   .btn-cta[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 1rem 2.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border: none;\n  border-radius: 50px;\n  font-size: 1.1rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 6px 20px rgba(59, 111, 173, 0.4);\n  transition: all 0.3s ease;\n}\n.gallery-cta[_ngcontent-%COMP%]   .btn-cta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  font-size: 1.3rem;\n}\n.gallery-cta[_ngcontent-%COMP%]   .btn-cta[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 10px 30px rgba(59, 111, 173, 0.5);\n}\n.gallery-cta[_ngcontent-%COMP%]   .btn-cta[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n@media (max-width: 768px) {\n  .gallery-cta[_ngcontent-%COMP%]   .btn-cta[_ngcontent-%COMP%] {\n    padding: 0.875rem 2rem;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 768px) {\n  @keyframes scrollRight {\n    0% {\n      transform: translateX(0);\n    }\n    100% {\n      transform: translateX(calc(-960px - 6rem));\n    }\n  }\n  @keyframes scrollLeft {\n    0% {\n      transform: translateX(calc(-960px - 6rem));\n    }\n    100% {\n      transform: translateX(0);\n    }\n  }\n}\n@media (max-width: 480px) {\n  @keyframes scrollRight {\n    0% {\n      transform: translateX(0);\n    }\n    100% {\n      transform: translateX(calc(-840px - 6rem));\n    }\n  }\n  @keyframes scrollLeft {\n    0% {\n      transform: translateX(calc(-840px - 6rem));\n    }\n    100% {\n      transform: translateX(0);\n    }\n  }\n}\n/*# sourceMappingURL=gallery.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Gallery, [{
    type: Component,
    args: [{ selector: "app-gallery", standalone: true, imports: [CommonModule], template: '<section class="gallery-section">\r\n  <div class="container">\r\n    <!-- Section Header -->\r\n    <div class="section-header">\r\n      <span class="section-badge">Galeri Foto</span>\r\n      <h2 class="section-title">Momen Berharga Kami</h2>\r\n      <p class="section-description">\r\n        Lihat kebahagiaan dan pencapaian siswa Lafi Swimming Academy\r\n      </p>\r\n    </div>\r\n\r\n    <!-- Gallery Running Animation -->\r\n    <div class="gallery-running">\r\n      <!-- First Row - Running Right -->\r\n      <div class="gallery-row gallery-row-right">\r\n        <div class="gallery-track">\r\n          @for (image of getFirstRow().concat(getFirstRow()); track $index) {\r\n            <div class="gallery-card">\r\n              <img [src]="image" loading="lazy">\r\n              <div class="image-overlay">\r\n                <span class="view-icon">\u2728</span>\r\n              </div>\r\n            </div>\r\n          }\r\n        </div>\r\n      </div>\r\n\r\n      <!-- Second Row - Running Left -->\r\n      <div class="gallery-row gallery-row-left">\r\n        <div class="gallery-track">\r\n          @for (image of getSecondRow().concat(getSecondRow()); track $index) {\r\n            <div class="gallery-card">\r\n              <img [src]="image" loading="lazy">\r\n              <div class="image-overlay">\r\n                <span class="view-icon">\u2728</span>\r\n              </div>\r\n            </div>\r\n          }\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Call to Action -->\r\n    <div class="gallery-cta">\r\n      <p>Ingin menjadi bagian dari keluarga Lafi Swimming Academy?</p>\r\n      <button class="btn-cta" (click)="navigateToRegistration()">\r\n        <span>\u{1F4DD}</span>\r\n        <span>Daftar Sekarang</span>\r\n      </button>\r\n    </div>\r\n  </div>\r\n</section>\r\n', styles: ['/* src/app/components/swimming/gallery/gallery.scss */\n.gallery-section {\n  padding: 100px 0;\n  background:\n    linear-gradient(\n      180deg,\n      #ffffff 0%,\n      #f8f9ff 50%,\n      #e8ebff 100%);\n  position: relative;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .gallery-section {\n    padding: 60px 0;\n  }\n}\n.container {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 2rem;\n}\n@media (max-width: 768px) {\n  .container {\n    padding: 0 1rem;\n  }\n}\n.section-header {\n  text-align: center;\n  margin-bottom: 4rem;\n}\n.section-header .section-badge {\n  display: inline-block;\n  padding: 0.5rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-radius: 50px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n}\n.section-header .section-title {\n  font-size: 2.5rem;\n  color: #1a3a52;\n  margin: 0 0 1rem 0;\n  font-weight: 800;\n}\n@media (max-width: 768px) {\n  .section-header .section-title {\n    font-size: 2rem;\n  }\n}\n.section-header .section-description {\n  font-size: 1.1rem;\n  color: #5a6c7d;\n  max-width: 600px;\n  margin: 0 auto;\n}\n@media (max-width: 768px) {\n  .section-header .section-description {\n    font-size: 1rem;\n  }\n}\n.gallery-running {\n  margin-bottom: 3rem;\n}\n.gallery-running .gallery-row {\n  overflow: hidden;\n  padding: 1rem 0;\n  margin-bottom: 2rem;\n  position: relative;\n}\n.gallery-running .gallery-row::before,\n.gallery-running .gallery-row::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 150px;\n  z-index: 2;\n  pointer-events: none;\n}\n.gallery-running .gallery-row::before {\n  left: 0;\n  background:\n    linear-gradient(\n      to right,\n      #f8f9ff,\n      transparent);\n}\n.gallery-running .gallery-row::after {\n  right: 0;\n  background:\n    linear-gradient(\n      to left,\n      #f8f9ff,\n      transparent);\n}\n.gallery-running .gallery-row .gallery-track {\n  display: flex;\n  gap: 2rem;\n  width: fit-content;\n}\n.gallery-running .gallery-row .gallery-track:hover {\n  animation-play-state: paused;\n}\n.gallery-running .gallery-row .gallery-track .gallery-card {\n  flex-shrink: 0;\n  width: 400px;\n  height: 300px;\n  position: relative;\n  border-radius: 20px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);\n  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n@media (max-width: 768px) {\n  .gallery-running .gallery-row .gallery-track .gallery-card {\n    width: 320px;\n    height: 240px;\n  }\n}\n@media (max-width: 480px) {\n  .gallery-running .gallery-row .gallery-track .gallery-card {\n    width: 280px;\n    height: 210px;\n  }\n}\n.gallery-running .gallery-row .gallery-track .gallery-card img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.5s ease;\n}\n.gallery-running .gallery-row .gallery-track .gallery-card .image-overlay {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(59, 111, 173, 0.9) 0%,\n      transparent 100%);\n  opacity: 0;\n  transition: opacity 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.gallery-running .gallery-row .gallery-track .gallery-card .image-overlay .view-icon {\n  font-size: 3rem;\n  transform: scale(0);\n  transition: transform 0.3s ease;\n}\n.gallery-running .gallery-row .gallery-track .gallery-card:hover {\n  transform: translateY(-10px) scale(1.05);\n  box-shadow: 0 20px 50px rgba(59, 111, 173, 0.4);\n}\n.gallery-running .gallery-row .gallery-track .gallery-card:hover img {\n  transform: scale(1.1);\n}\n.gallery-running .gallery-row .gallery-track .gallery-card:hover .image-overlay {\n  opacity: 1;\n}\n.gallery-running .gallery-row .gallery-track .gallery-card:hover .image-overlay .view-icon {\n  transform: scale(1);\n}\n.gallery-running .gallery-row.gallery-row-right .gallery-track {\n  animation: scrollRight 30s linear infinite;\n}\n.gallery-running .gallery-row.gallery-row-left .gallery-track {\n  animation: scrollLeft 30s linear infinite;\n}\n@keyframes scrollRight {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(calc(-1200px - 6rem));\n  }\n}\n@keyframes scrollLeft {\n  0% {\n    transform: translateX(calc(-1200px - 6rem));\n  }\n  100% {\n    transform: translateX(0);\n  }\n}\n.gallery-cta {\n  text-align: center;\n  padding: 3rem 2rem;\n  background:\n    linear-gradient(\n      135deg,\n      #f8f9ff 0%,\n      #e8ebff 100%);\n  border-radius: 20px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n}\n.gallery-cta p {\n  font-size: 1.3rem;\n  color: #1a3a52;\n  margin: 0 0 1.5rem 0;\n  font-weight: 600;\n}\n@media (max-width: 768px) {\n  .gallery-cta p {\n    font-size: 1.1rem;\n  }\n}\n.gallery-cta .btn-cta {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 1rem 2.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border: none;\n  border-radius: 50px;\n  font-size: 1.1rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 6px 20px rgba(59, 111, 173, 0.4);\n  transition: all 0.3s ease;\n}\n.gallery-cta .btn-cta span:first-child {\n  font-size: 1.3rem;\n}\n.gallery-cta .btn-cta:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 10px 30px rgba(59, 111, 173, 0.5);\n}\n.gallery-cta .btn-cta:active {\n  transform: translateY(0);\n}\n@media (max-width: 768px) {\n  .gallery-cta .btn-cta {\n    padding: 0.875rem 2rem;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 768px) {\n  @keyframes scrollRight {\n    0% {\n      transform: translateX(0);\n    }\n    100% {\n      transform: translateX(calc(-960px - 6rem));\n    }\n  }\n  @keyframes scrollLeft {\n    0% {\n      transform: translateX(calc(-960px - 6rem));\n    }\n    100% {\n      transform: translateX(0);\n    }\n  }\n}\n@media (max-width: 480px) {\n  @keyframes scrollRight {\n    0% {\n      transform: translateX(0);\n    }\n    100% {\n      transform: translateX(calc(-840px - 6rem));\n    }\n  }\n  @keyframes scrollLeft {\n    0% {\n      transform: translateX(calc(-840px - 6rem));\n    }\n    100% {\n      transform: translateX(0);\n    }\n  }\n}\n/*# sourceMappingURL=gallery.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Gallery, { className: "Gallery", filePath: "src/app/components/swimming/gallery/gallery.ts", lineNumber: 12 });
})();

// src/app/components/swimming/hero/hero.ts
var Hero = class _Hero {
  router = inject(Router);
  // Navigate to registration page
  navigateToRegistration() {
    this.router.navigate(["/registration"]);
  }
  // Scroll to programs section
  scrollToPrograms(event) {
    event.preventDefault();
    const element = document.querySelector("#programs");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  static \u0275fac = function Hero_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Hero)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Hero, selectors: [["app-hero"]], decls: 54, vars: 0, consts: [[1, "hero-swimming"], [1, "hero-overlay"], [1, "hero-content"], [1, "hero-text"], [1, "hero-title"], [1, "hero-subtitle"], [1, "hero-description"], [1, "hero-buttons"], [1, "btn-primary-hero", 3, "click"], [1, "btn-secondary-hero", 3, "click"], [1, "hero-features"], [1, "feature-badge"], [1, "badge-icon"], [1, "badge-text"], [1, "wave-divider"], ["viewBox", "0 0 1200 120", "preserveAspectRatio", "none"], ["d", "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"]], template: function Hero_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "section", 0);
      \u0275\u0275domElement(1, "div", 1);
      \u0275\u0275domElementStart(2, "div", 2)(3, "div", 3)(4, "h1", 4);
      \u0275\u0275text(5, "Lafi Swimming Academy");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(6, "p", 5);
      \u0275\u0275text(7, "Teman belajar berenang anda");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(8, "p", 6);
      \u0275\u0275text(9, " Akademi renang profesional di Surabaya untuk semua usia \u2014 dari bayi hingga dewasa. Bangun kepercayaan diri dan kuasai teknik renang bersama instruktur bersertifikat ");
      \u0275\u0275domElementStart(10, "strong");
      \u0275\u0275text(11, "SSI");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(12, " melalui metode pembelajaran yang aman, menyenangkan, dan efektif. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(13, "div", 7)(14, "button", 8);
      \u0275\u0275domListener("click", function Hero_Template_button_click_14_listener() {
        return ctx.navigateToRegistration();
      });
      \u0275\u0275text(15, " DAFTAR SEKARANG ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(16, "button", 9);
      \u0275\u0275domListener("click", function Hero_Template_button_click_16_listener($event) {
        return ctx.scrollToPrograms($event);
      });
      \u0275\u0275text(17, " LIHAT PROGRAM ");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(18, "div", 10)(19, "div", 11)(20, "span", 12);
      \u0275\u0275text(21, "\u{1F4A7}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(22, "div", 13)(23, "h4");
      \u0275\u0275text(24, "Focus on Water Safety");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(25, "p");
      \u0275\u0275text(26, "Keselamatan dalam air adalah prioritas utama kami");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(27, "div", 11)(28, "span", 12);
      \u0275\u0275text(29, "\u{1F4DA}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(30, "div", 13)(31, "h4");
      \u0275\u0275text(32, "SSI Curriculum");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(33, "p");
      \u0275\u0275text(34, "Kurikulum internasional yang terstandar");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(35, "div", 11)(36, "span", 12);
      \u0275\u0275text(37, "\u{1F389}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(38, "div", 13)(39, "h4");
      \u0275\u0275text(40, "Based on Fun Swimming");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(41, "p");
      \u0275\u0275text(42, "Belajar renang dengan cara yang menyenangkan");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(43, "div", 11)(44, "span", 12);
      \u0275\u0275text(45, "\u{1F468}\u200D\u{1F3EB}");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(46, "div", 13)(47, "h4");
      \u0275\u0275text(48, "Qualified Instructor");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(49, "p");
      \u0275\u0275text(50, "Tim pelatih profesional bersertifikat internasional");
      \u0275\u0275domElementEnd()()()()();
      \u0275\u0275domElementStart(51, "div", 14);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(52, "svg", 15);
      \u0275\u0275domElement(53, "path", 16);
      \u0275\u0275domElementEnd()()();
    }
  }, dependencies: [CommonModule], styles: ['\n\n[_ngcontent-%COMP%]:root {\n  --gradient-ocean:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 50%,\n      #4a90e2 100%);\n  --gradient-overlay:\n    linear-gradient(\n      135deg,\n      rgba(59, 111, 173, 0.8) 0%,\n      rgba(97, 153, 196, 0.9) 100%);\n  --primary-light: #9dd8e5;\n  --primary-lightest: #c8e8e0;\n  --primary-dark: #1a3a52;\n  --card-gradient:\n    linear-gradient(\n      135deg,\n      #4A90E2 0%,\n      #357ABD 100%);\n  --card-border: #2E5C99;\n  --bg-light:\n    linear-gradient(\n      to bottom,\n      #E8F4F8 0%,\n      #D4EBF0 100%);\n}\n.hero-swimming[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 100vh;\n  background: var(--gradient-ocean);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  padding: 120px 20px 80px;\n}\n.hero-swimming[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: url(/assets/swimming-pool-bg.jpg) center/cover no-repeat;\n  opacity: 0.15;\n  animation: _ngcontent-%COMP%_waterFlow 20s ease-in-out infinite;\n  z-index: 0;\n}\n@media (max-width: 968px) {\n  .hero-swimming[_ngcontent-%COMP%] {\n    min-height: auto;\n    padding: 100px 20px 60px;\n  }\n}\n@media (max-width: 480px) {\n  .hero-swimming[_ngcontent-%COMP%] {\n    padding: 80px 20px 50px;\n  }\n}\n.hero-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: var(--gradient-overlay);\n  z-index: 1;\n}\n.hero-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  max-width: 1200px;\n  margin: 0 auto;\n  text-align: center;\n  color: white;\n  width: 100%;\n}\n.hero-text[_ngcontent-%COMP%] {\n  margin-bottom: 60px;\n}\n@media (max-width: 768px) {\n  .hero-text[_ngcontent-%COMP%] {\n    margin-bottom: 40px;\n  }\n}\n.hero-title[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  font-weight: 800;\n  margin-bottom: 15px;\n  text-shadow: 2px 4px 8px rgba(0, 0, 0, 0.3);\n  animation: _ngcontent-%COMP%_fadeInUp 1s ease-out;\n  line-height: 1.2;\n}\n@media (max-width: 968px) {\n  .hero-title[_ngcontent-%COMP%] {\n    font-size: 3rem;\n  }\n}\n@media (max-width: 768px) {\n  .hero-title[_ngcontent-%COMP%] {\n    font-size: 2.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .hero-title[_ngcontent-%COMP%] {\n    font-size: 1.8rem;\n  }\n}\n.hero-subtitle[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 300;\n  margin-bottom: 20px;\n  color: var(--primary-lightest);\n  animation: _ngcontent-%COMP%_fadeInUp 1.2s ease-out;\n  letter-spacing: 1px;\n}\n@media (max-width: 968px) {\n  .hero-subtitle[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n}\n@media (max-width: 768px) {\n  .hero-subtitle[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n  }\n}\n@media (max-width: 480px) {\n  .hero-subtitle[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n    letter-spacing: 0.5px;\n  }\n}\n.hero-description[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  max-width: 800px;\n  margin: 0 auto 30px;\n  line-height: 1.8;\n  animation: _ngcontent-%COMP%_fadeInUp 1.4s ease-out;\n  text-shadow: 1px 2px 4px rgba(0, 0, 0, 0.2);\n}\n.hero-description[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--primary-lightest);\n  font-weight: 700;\n}\n@media (max-width: 968px) {\n  .hero-description[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n}\n@media (max-width: 768px) {\n  .hero-description[_ngcontent-%COMP%] {\n    font-size: 1rem;\n    line-height: 1.6;\n  }\n}\n@media (max-width: 480px) {\n  .hero-description[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n    line-height: 1.5;\n  }\n}\n.hero-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  justify-content: center;\n  flex-wrap: wrap;\n  animation: _ngcontent-%COMP%_fadeInUp 1.6s ease-out;\n  margin-bottom: 20px;\n}\n@media (max-width: 480px) {\n  .hero-buttons[_ngcontent-%COMP%] {\n    gap: 15px;\n  }\n}\n.btn-primary-hero[_ngcontent-%COMP%], \n.btn-secondary-hero[_ngcontent-%COMP%] {\n  transition: all 0.3s ease;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.btn-primary-hero[_ngcontent-%COMP%]:active, \n.btn-secondary-hero[_ngcontent-%COMP%]:active {\n  transform: translateY(-1px);\n}\n@media (max-width: 768px) {\n  .btn-primary-hero[_ngcontent-%COMP%], \n   .btn-secondary-hero[_ngcontent-%COMP%] {\n    padding: 14px 35px;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .btn-primary-hero[_ngcontent-%COMP%], \n   .btn-secondary-hero[_ngcontent-%COMP%] {\n    padding: 12px 28px;\n    font-size: 0.9rem;\n  }\n}\n.btn-primary-hero[_ngcontent-%COMP%] {\n  padding: 16px 45px;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  border: none;\n  border-radius: 50px;\n  font-size: 1.15rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 4px 20px rgba(157, 216, 229, 0.5);\n}\n.btn-primary-hero[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 8px 30px rgba(157, 216, 229, 0.7);\n  background: var(--primary-lightest);\n}\n.btn-secondary-hero[_ngcontent-%COMP%] {\n  padding: 16px 45px;\n  background: transparent;\n  color: white;\n  border: 2px solid white;\n  border-radius: 50px;\n  font-size: 1.15rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.btn-secondary-hero[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.15);\n  transform: translateY(-3px);\n  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.3);\n}\n.hero-features[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 25px;\n  margin-top: 60px;\n  animation: _ngcontent-%COMP%_fadeInUp 1.8s ease-out;\n}\n@media (max-width: 968px) {\n  .hero-features[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .hero-features[_ngcontent-%COMP%] {\n    gap: 20px;\n    margin-top: 40px;\n  }\n}\n@media (max-width: 480px) {\n  .hero-features[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 15px;\n    margin-top: 30px;\n  }\n}\n.feature-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  padding: 30px 25px;\n  border-radius: 15px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  transition: all 0.3s ease;\n  text-align: left;\n}\n.feature-badge[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n  transform: translateY(-5px);\n  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);\n}\n@media (max-width: 768px) {\n  .feature-badge[_ngcontent-%COMP%] {\n    padding: 25px 20px;\n    gap: 15px;\n  }\n}\n@media (max-width: 480px) {\n  .feature-badge[_ngcontent-%COMP%] {\n    padding: 20px 15px;\n    gap: 12px;\n  }\n}\n.badge-icon[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n@media (max-width: 768px) {\n  .badge-icon[_ngcontent-%COMP%] {\n    font-size: 2.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .badge-icon[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n}\n.badge-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.badge-text[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  margin: 0 0 5px 0;\n  font-weight: 700;\n  line-height: 1.3;\n}\n@media (max-width: 768px) {\n  .badge-text[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n}\n@media (max-width: 480px) {\n  .badge-text[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n  }\n}\n.badge-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  opacity: 0.9;\n  margin: 0;\n  line-height: 1.5;\n}\n@media (max-width: 768px) {\n  .badge-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n  }\n}\n@media (max-width: 480px) {\n  .badge-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 0.8rem;\n  }\n}\n.wave-divider[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  overflow: hidden;\n  line-height: 0;\n  transform: rotate(180deg);\n  z-index: 2;\n}\n.wave-divider[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  width: calc(100% + 1.3px);\n  height: 80px;\n  fill: #ffffff;\n}\n@media (max-width: 968px) {\n  .wave-divider[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n    height: 60px;\n  }\n}\n@media (max-width: 768px) {\n  .wave-divider[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n    height: 50px;\n  }\n}\n@media (max-width: 480px) {\n  .wave-divider[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n    height: 40px;\n  }\n}\n.features-section[_ngcontent-%COMP%] {\n  padding: 80px 20px;\n  background: var(--bg-light);\n}\n@media (max-width: 768px) {\n  .features-section[_ngcontent-%COMP%] {\n    padding: 60px 20px;\n  }\n}\n@media (max-width: 480px) {\n  .features-section[_ngcontent-%COMP%] {\n    padding: 40px 20px;\n  }\n}\n.features-section[_ngcontent-%COMP%]   .features-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 24px;\n}\n@media (max-width: 768px) {\n  .features-section[_ngcontent-%COMP%]   .features-container[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .features-section[_ngcontent-%COMP%]   .features-container[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n}\n.feature-card[_ngcontent-%COMP%] {\n  background: var(--card-gradient);\n  border: 3px solid var(--card-border);\n  border-radius: 12px;\n  padding: 40px 24px;\n  min-height: 180px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);\n  position: relative;\n  overflow: hidden;\n}\n.feature-card[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  right: -50%;\n  width: 100%;\n  height: 100%;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.1) 0%,\n      transparent 70%);\n  transition: all 0.3s ease;\n  pointer-events: none;\n}\n.feature-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.18);\n  border-color: #1a3a5c;\n}\n.feature-card[_ngcontent-%COMP%]:hover   .card-icon[_ngcontent-%COMP%] {\n  transform: scale(1.1) rotate(5deg);\n}\n.feature-card[_ngcontent-%COMP%]:hover   .card-title[_ngcontent-%COMP%] {\n  color: #FFE066;\n}\n@media (max-width: 768px) {\n  .feature-card[_ngcontent-%COMP%] {\n    padding: 35px 20px;\n    min-height: 160px;\n  }\n}\n@media (max-width: 480px) {\n  .feature-card[_ngcontent-%COMP%] {\n    padding: 30px 18px;\n    min-height: 140px;\n  }\n}\n.feature-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  display: flex;\n  justify-content: center;\n  z-index: 2;\n  position: relative;\n}\n.feature-card[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  display: inline-block;\n  transition: all 0.3s ease;\n  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));\n}\n@media (max-width: 768px) {\n  .feature-card[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n    font-size: 40px;\n  }\n}\n@media (max-width: 480px) {\n  .feature-card[_ngcontent-%COMP%]   .card-icon[_ngcontent-%COMP%] {\n    font-size: 36px;\n  }\n}\n.feature-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 100%;\n  z-index: 2;\n  position: relative;\n}\n.feature-card[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: #ffffff;\n  margin: 0;\n  letter-spacing: 0.8px;\n  line-height: 1.4;\n  transition: all 0.3s ease;\n  text-transform: uppercase;\n}\n@media (max-width: 768px) {\n  .feature-card[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%] {\n    font-size: 16px;\n    letter-spacing: 0.5px;\n  }\n}\n@media (max-width: 480px) {\n  .feature-card[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%] {\n    font-size: 14px;\n    letter-spacing: 0.3px;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_waterFlow {\n  0%, 100% {\n    transform: scale(1) translateX(0);\n  }\n  50% {\n    transform: scale(1.1) translateX(20px);\n  }\n}\n/*# sourceMappingURL=hero.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Hero, [{
    type: Component,
    args: [{ selector: "app-hero", standalone: true, imports: [CommonModule], template: '<section class="hero-swimming">\r\n  <div class="hero-overlay"></div>\r\n  \r\n  <div class="hero-content">\r\n    <div class="hero-text">\r\n      <h1 class="hero-title">Lafi Swimming Academy</h1>\r\n      <p class="hero-subtitle">Teman belajar berenang anda</p>\r\n      <p class="hero-description">\r\n        Akademi renang profesional di Surabaya untuk semua usia \u2014 dari bayi hingga dewasa.\r\n        Bangun kepercayaan diri dan kuasai teknik renang bersama instruktur bersertifikat \r\n        <strong>SSI</strong> melalui metode pembelajaran yang aman, menyenangkan, dan efektif.\r\n      </p>\r\n      <div class="hero-buttons">\r\n        <button class="btn-primary-hero" (click)="navigateToRegistration()">\r\n          DAFTAR SEKARANG\r\n        </button>\r\n        <button class="btn-secondary-hero" (click)="scrollToPrograms($event)">\r\n          LIHAT PROGRAM\r\n        </button>\r\n      </div>\r\n    </div>\r\n\r\n    <div class="hero-features">\r\n      <div class="feature-badge">\r\n        <span class="badge-icon">\u{1F4A7}</span>\r\n        <div class="badge-text">\r\n          <h4>Focus on Water Safety</h4>\r\n          <p>Keselamatan dalam air adalah prioritas utama kami</p>\r\n        </div>\r\n      </div>\r\n      <div class="feature-badge">\r\n        <span class="badge-icon">\u{1F4DA}</span>\r\n        <div class="badge-text">\r\n          <h4>SSI Curriculum</h4>\r\n          <p>Kurikulum internasional yang terstandar</p>\r\n        </div>\r\n      </div>\r\n      <div class="feature-badge">\r\n        <span class="badge-icon">\u{1F389}</span>\r\n        <div class="badge-text">\r\n          <h4>Based on Fun Swimming</h4>\r\n          <p>Belajar renang dengan cara yang menyenangkan</p>\r\n        </div>\r\n      </div>\r\n      <div class="feature-badge">\r\n        <span class="badge-icon">\u{1F468}\u200D\u{1F3EB}</span>\r\n        <div class="badge-text">\r\n          <h4>Qualified Instructor</h4>\r\n          <p>Tim pelatih profesional bersertifikat internasional</p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <div class="wave-divider">\r\n    <svg viewBox="0 0 1200 120" preserveAspectRatio="none">\r\n      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>\r\n    </svg>\r\n  </div>\r\n</section>\r\n', styles: ['/* src/app/components/swimming/hero/hero.scss */\n:root {\n  --gradient-ocean:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 50%,\n      #4a90e2 100%);\n  --gradient-overlay:\n    linear-gradient(\n      135deg,\n      rgba(59, 111, 173, 0.8) 0%,\n      rgba(97, 153, 196, 0.9) 100%);\n  --primary-light: #9dd8e5;\n  --primary-lightest: #c8e8e0;\n  --primary-dark: #1a3a52;\n  --card-gradient:\n    linear-gradient(\n      135deg,\n      #4A90E2 0%,\n      #357ABD 100%);\n  --card-border: #2E5C99;\n  --bg-light:\n    linear-gradient(\n      to bottom,\n      #E8F4F8 0%,\n      #D4EBF0 100%);\n}\n.hero-swimming {\n  position: relative;\n  min-height: 100vh;\n  background: var(--gradient-ocean);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  padding: 120px 20px 80px;\n}\n.hero-swimming::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: url(/assets/swimming-pool-bg.jpg) center/cover no-repeat;\n  opacity: 0.15;\n  animation: waterFlow 20s ease-in-out infinite;\n  z-index: 0;\n}\n@media (max-width: 968px) {\n  .hero-swimming {\n    min-height: auto;\n    padding: 100px 20px 60px;\n  }\n}\n@media (max-width: 480px) {\n  .hero-swimming {\n    padding: 80px 20px 50px;\n  }\n}\n.hero-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: var(--gradient-overlay);\n  z-index: 1;\n}\n.hero-content {\n  position: relative;\n  z-index: 2;\n  max-width: 1200px;\n  margin: 0 auto;\n  text-align: center;\n  color: white;\n  width: 100%;\n}\n.hero-text {\n  margin-bottom: 60px;\n}\n@media (max-width: 768px) {\n  .hero-text {\n    margin-bottom: 40px;\n  }\n}\n.hero-title {\n  font-size: 4rem;\n  font-weight: 800;\n  margin-bottom: 15px;\n  text-shadow: 2px 4px 8px rgba(0, 0, 0, 0.3);\n  animation: fadeInUp 1s ease-out;\n  line-height: 1.2;\n}\n@media (max-width: 968px) {\n  .hero-title {\n    font-size: 3rem;\n  }\n}\n@media (max-width: 768px) {\n  .hero-title {\n    font-size: 2.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .hero-title {\n    font-size: 1.8rem;\n  }\n}\n.hero-subtitle {\n  font-size: 1.8rem;\n  font-weight: 300;\n  margin-bottom: 20px;\n  color: var(--primary-lightest);\n  animation: fadeInUp 1.2s ease-out;\n  letter-spacing: 1px;\n}\n@media (max-width: 968px) {\n  .hero-subtitle {\n    font-size: 1.5rem;\n  }\n}\n@media (max-width: 768px) {\n  .hero-subtitle {\n    font-size: 1.3rem;\n  }\n}\n@media (max-width: 480px) {\n  .hero-subtitle {\n    font-size: 1.1rem;\n    letter-spacing: 0.5px;\n  }\n}\n.hero-description {\n  font-size: 1.2rem;\n  max-width: 800px;\n  margin: 0 auto 30px;\n  line-height: 1.8;\n  animation: fadeInUp 1.4s ease-out;\n  text-shadow: 1px 2px 4px rgba(0, 0, 0, 0.2);\n}\n.hero-description strong {\n  color: var(--primary-lightest);\n  font-weight: 700;\n}\n@media (max-width: 968px) {\n  .hero-description {\n    font-size: 1.1rem;\n  }\n}\n@media (max-width: 768px) {\n  .hero-description {\n    font-size: 1rem;\n    line-height: 1.6;\n  }\n}\n@media (max-width: 480px) {\n  .hero-description {\n    font-size: 0.9rem;\n    line-height: 1.5;\n  }\n}\n.hero-buttons {\n  display: flex;\n  gap: 20px;\n  justify-content: center;\n  flex-wrap: wrap;\n  animation: fadeInUp 1.6s ease-out;\n  margin-bottom: 20px;\n}\n@media (max-width: 480px) {\n  .hero-buttons {\n    gap: 15px;\n  }\n}\n.btn-primary-hero,\n.btn-secondary-hero {\n  transition: all 0.3s ease;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.btn-primary-hero:active,\n.btn-secondary-hero:active {\n  transform: translateY(-1px);\n}\n@media (max-width: 768px) {\n  .btn-primary-hero,\n  .btn-secondary-hero {\n    padding: 14px 35px;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .btn-primary-hero,\n  .btn-secondary-hero {\n    padding: 12px 28px;\n    font-size: 0.9rem;\n  }\n}\n.btn-primary-hero {\n  padding: 16px 45px;\n  background: var(--primary-light);\n  color: var(--primary-dark);\n  border: none;\n  border-radius: 50px;\n  font-size: 1.15rem;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 4px 20px rgba(157, 216, 229, 0.5);\n}\n.btn-primary-hero:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 8px 30px rgba(157, 216, 229, 0.7);\n  background: var(--primary-lightest);\n}\n.btn-secondary-hero {\n  padding: 16px 45px;\n  background: transparent;\n  color: white;\n  border: 2px solid white;\n  border-radius: 50px;\n  font-size: 1.15rem;\n  font-weight: 700;\n  cursor: pointer;\n}\n.btn-secondary-hero:hover {\n  background: rgba(255, 255, 255, 0.15);\n  transform: translateY(-3px);\n  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.3);\n}\n.hero-features {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 25px;\n  margin-top: 60px;\n  animation: fadeInUp 1.8s ease-out;\n}\n@media (max-width: 968px) {\n  .hero-features {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .hero-features {\n    gap: 20px;\n    margin-top: 40px;\n  }\n}\n@media (max-width: 480px) {\n  .hero-features {\n    grid-template-columns: 1fr;\n    gap: 15px;\n    margin-top: 30px;\n  }\n}\n.feature-badge {\n  background: rgba(255, 255, 255, 0.15);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  padding: 30px 25px;\n  border-radius: 15px;\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  transition: all 0.3s ease;\n  text-align: left;\n}\n.feature-badge:hover {\n  background: rgba(255, 255, 255, 0.25);\n  transform: translateY(-5px);\n  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);\n}\n@media (max-width: 768px) {\n  .feature-badge {\n    padding: 25px 20px;\n    gap: 15px;\n  }\n}\n@media (max-width: 480px) {\n  .feature-badge {\n    padding: 20px 15px;\n    gap: 12px;\n  }\n}\n.badge-icon {\n  font-size: 3rem;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n@media (max-width: 768px) {\n  .badge-icon {\n    font-size: 2.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .badge-icon {\n    font-size: 2rem;\n  }\n}\n.badge-text {\n  flex: 1;\n}\n.badge-text h4 {\n  font-size: 1.25rem;\n  margin: 0 0 5px 0;\n  font-weight: 700;\n  line-height: 1.3;\n}\n@media (max-width: 768px) {\n  .badge-text h4 {\n    font-size: 1.1rem;\n  }\n}\n@media (max-width: 480px) {\n  .badge-text h4 {\n    font-size: 0.95rem;\n  }\n}\n.badge-text p {\n  font-size: 0.95rem;\n  opacity: 0.9;\n  margin: 0;\n  line-height: 1.5;\n}\n@media (max-width: 768px) {\n  .badge-text p {\n    font-size: 0.85rem;\n  }\n}\n@media (max-width: 480px) {\n  .badge-text p {\n    font-size: 0.8rem;\n  }\n}\n.wave-divider {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  overflow: hidden;\n  line-height: 0;\n  transform: rotate(180deg);\n  z-index: 2;\n}\n.wave-divider svg {\n  position: relative;\n  display: block;\n  width: calc(100% + 1.3px);\n  height: 80px;\n  fill: #ffffff;\n}\n@media (max-width: 968px) {\n  .wave-divider svg {\n    height: 60px;\n  }\n}\n@media (max-width: 768px) {\n  .wave-divider svg {\n    height: 50px;\n  }\n}\n@media (max-width: 480px) {\n  .wave-divider svg {\n    height: 40px;\n  }\n}\n.features-section {\n  padding: 80px 20px;\n  background: var(--bg-light);\n}\n@media (max-width: 768px) {\n  .features-section {\n    padding: 60px 20px;\n  }\n}\n@media (max-width: 480px) {\n  .features-section {\n    padding: 40px 20px;\n  }\n}\n.features-section .features-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 24px;\n}\n@media (max-width: 768px) {\n  .features-section .features-container {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .features-section .features-container {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n}\n.feature-card {\n  background: var(--card-gradient);\n  border: 3px solid var(--card-border);\n  border-radius: 12px;\n  padding: 40px 24px;\n  min-height: 180px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);\n  position: relative;\n  overflow: hidden;\n}\n.feature-card::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  right: -50%;\n  width: 100%;\n  height: 100%;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.1) 0%,\n      transparent 70%);\n  transition: all 0.3s ease;\n  pointer-events: none;\n}\n.feature-card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.18);\n  border-color: #1a3a5c;\n}\n.feature-card:hover .card-icon {\n  transform: scale(1.1) rotate(5deg);\n}\n.feature-card:hover .card-title {\n  color: #FFE066;\n}\n@media (max-width: 768px) {\n  .feature-card {\n    padding: 35px 20px;\n    min-height: 160px;\n  }\n}\n@media (max-width: 480px) {\n  .feature-card {\n    padding: 30px 18px;\n    min-height: 140px;\n  }\n}\n.feature-card .card-header {\n  margin-bottom: 16px;\n  display: flex;\n  justify-content: center;\n  z-index: 2;\n  position: relative;\n}\n.feature-card .card-icon {\n  font-size: 48px;\n  display: inline-block;\n  transition: all 0.3s ease;\n  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));\n}\n@media (max-width: 768px) {\n  .feature-card .card-icon {\n    font-size: 40px;\n  }\n}\n@media (max-width: 480px) {\n  .feature-card .card-icon {\n    font-size: 36px;\n  }\n}\n.feature-card .card-content {\n  text-align: center;\n  width: 100%;\n  z-index: 2;\n  position: relative;\n}\n.feature-card .card-title {\n  font-size: 18px;\n  font-weight: 700;\n  color: #ffffff;\n  margin: 0;\n  letter-spacing: 0.8px;\n  line-height: 1.4;\n  transition: all 0.3s ease;\n  text-transform: uppercase;\n}\n@media (max-width: 768px) {\n  .feature-card .card-title {\n    font-size: 16px;\n    letter-spacing: 0.5px;\n  }\n}\n@media (max-width: 480px) {\n  .feature-card .card-title {\n    font-size: 14px;\n    letter-spacing: 0.3px;\n  }\n}\n@keyframes fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes waterFlow {\n  0%, 100% {\n    transform: scale(1) translateX(0);\n  }\n  50% {\n    transform: scale(1.1) translateX(20px);\n  }\n}\n/*# sourceMappingURL=hero.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Hero, { className: "Hero", filePath: "src/app/components/swimming/hero/hero.ts", lineNumber: 12 });
})();

// src/app/components/swimming/pricing/pricing.ts
var _c0 = () => [];
var _forTrack02 = ($index, $item) => $item.code;
function Pricing_For_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const program_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.getBadgeClass(program_r1));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(program_r1.badge);
  }
}
function Pricing_For_11_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "span", 31);
    \u0275\u0275text(2, "\u2713");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 32);
    \u0275\u0275listener("click", function Pricing_For_11_For_17_Template_button_click_5_listener() {
      const subcategory_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const program_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openInfoModal(subcategory_r4, program_r1.name));
    });
    \u0275\u0275text(6, " \u2139\uFE0F ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const subcategory_r4 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(subcategory_r4);
  }
}
function Pricing_For_11_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 29)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const program_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u23F3 ", program_r1.name, " - Segera Hadir");
  }
}
function Pricing_For_11_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function Pricing_For_11_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const program_r1 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleProgramClick(program_r1));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "\u{1F4DE} Tanya Harga & Daftar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 34);
    \u0275\u0275text(4, "\u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const program_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("featured-btn", program_r1.featured);
  }
}
function Pricing_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275conditionalCreate(1, Pricing_For_11_Conditional_1_Template, 2, 3, "div", 7);
    \u0275\u0275elementStart(2, "div", 21)(3, "div", 22);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 23)(6, "span", 24);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h3", 25);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div")(11, "p", 26);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 27);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "ul", 28);
    \u0275\u0275repeaterCreate(16, Pricing_For_11_For_17_Template, 7, 1, "li", null, \u0275\u0275componentInstance().trackBySubcategory, true);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, Pricing_For_11_Conditional_18_Template, 3, 1, "button", 29)(19, Pricing_For_11_Conditional_19_Template, 5, 2, "button", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const program_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.getCardClass(program_r1));
    \u0275\u0275advance();
    \u0275\u0275conditional(program_r1.badge ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(program_r1.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(program_r1.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(program_r1.name);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.getHighlightClass(program_r1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(program_r1.students);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(program_r1.highlightSubtext);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(program_r1.subcategories);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(program_r1.comingSoon ? 18 : 19);
  }
}
function Pricing_Conditional_39_For_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const benefit_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(benefit_r7);
  }
}
function Pricing_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275listener("click", function Pricing_Conditional_39_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView($event.target === $event.currentTarget && ctx_r1.closeInfoModal());
    });
    \u0275\u0275elementStart(1, "div", 36)(2, "button", 37);
    \u0275\u0275listener("click", function Pricing_Conditional_39_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeInfoModal());
    });
    \u0275\u0275text(3, " \xD7 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 39)(7, "p", 40);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 41)(10, "div", 42)(11, "span", 43);
    \u0275\u0275text(12, "\u{1F465} Usia");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 44);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 42)(16, "span", 43);
    \u0275\u0275text(17, "\u23F1\uFE0F Durasi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 44);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 45)(21, "h3", 46);
    \u0275\u0275text(22, "\u2728 Manfaat Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "ul", 47);
    \u0275\u0275repeaterCreate(24, Pricing_Conditional_39_For_25_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 48);
    \u0275\u0275listener("click", function Pricing_Conditional_39_Template_button_click_26_listener() {
      let tmp_2_0;
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openInquiryModal(ctx_r1.selectedProgramForInfo(), (tmp_2_0 = ctx_r1.selectedSubcategoryInfo()) == null ? null : tmp_2_0.name);
      return \u0275\u0275resetView(ctx_r1.closeInfoModal());
    });
    \u0275\u0275text(27, " \u{1F4DE} Daftar Sekarang ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u{1F4DA} ", (tmp_1_0 = ctx_r1.selectedSubcategoryInfo()) == null ? null : tmp_1_0.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r1.selectedSubcategoryInfo()) == null ? null : tmp_2_0.description);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((tmp_3_0 = ctx_r1.selectedSubcategoryInfo()) == null ? null : tmp_3_0.ageRange);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_4_0 = ctx_r1.selectedSubcategoryInfo()) == null ? null : tmp_4_0.duration);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(((tmp_5_0 = ctx_r1.selectedSubcategoryInfo()) == null ? null : tmp_5_0.benefits) || \u0275\u0275pureFunction0(4, _c0));
  }
}
function Pricing_Conditional_40_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.submitMessage(), " ");
  }
}
function Pricing_Conditional_40_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.submitError(), " ");
  }
}
function Pricing_Conditional_40_Conditional_10_For_20_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 65);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const program_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", program_r10.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(program_r10.name);
  }
}
function Pricing_Conditional_40_Conditional_10_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Pricing_Conditional_40_Conditional_10_For_20_Conditional_0_Template, 2, 2, "option", 65);
  }
  if (rf & 2) {
    const program_r10 = ctx.$implicit;
    \u0275\u0275conditional(!program_r10.comingSoon ? 0 : -1);
  }
}
function Pricing_Conditional_40_Conditional_10_Conditional_27_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 65);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const subcat_r11 = ctx.$implicit;
    \u0275\u0275property("value", subcat_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(subcat_r11);
  }
}
function Pricing_Conditional_40_Conditional_10_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, Pricing_Conditional_40_Conditional_10_Conditional_27_For_1_Template, 2, 2, "option", 65, \u0275\u0275componentInstance().trackBySubcategory, true);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r1.getSubcategoriesForProgram(ctx_r1.formProgram));
  }
}
function Pricing_Conditional_40_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 55)(1, "div", 56)(2, "label");
    \u0275\u0275text(3, "Nama Lengkap *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 57);
    \u0275\u0275twoWayListener("ngModelChange", function Pricing_Conditional_40_Conditional_10_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.formName, $event) || (ctx_r1.formName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 56)(6, "label");
    \u0275\u0275text(7, "Email *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function Pricing_Conditional_40_Conditional_10_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.formEmail, $event) || (ctx_r1.formEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 56)(10, "label");
    \u0275\u0275text(11, "Nomor WhatsApp *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function Pricing_Conditional_40_Conditional_10_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.formPhone, $event) || (ctx_r1.formPhone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 56)(14, "label");
    \u0275\u0275text(15, "Program Pilihan *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "select", 60);
    \u0275\u0275twoWayListener("ngModelChange", function Pricing_Conditional_40_Conditional_10_Template_select_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.formProgram, $event) || (ctx_r1.formProgram = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function Pricing_Conditional_40_Conditional_10_Template_select_change_16_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onProgramSelectChange());
    });
    \u0275\u0275elementStart(17, "option", 61);
    \u0275\u0275text(18, "-- Pilih Program --");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(19, Pricing_Conditional_40_Conditional_10_For_20_Template, 1, 1, null, null, _forTrack02);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 56)(22, "label");
    \u0275\u0275text(23, "Tipe Program *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "select", 62);
    \u0275\u0275twoWayListener("ngModelChange", function Pricing_Conditional_40_Conditional_10_Template_select_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.formSubcategory, $event) || (ctx_r1.formSubcategory = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(25, "option", 61);
    \u0275\u0275text(26, "-- Pilih Tipe --");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(27, Pricing_Conditional_40_Conditional_10_Conditional_27_Template, 2, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 56)(29, "label");
    \u0275\u0275text(30, "Pertanyaan / Pesan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "textarea", 63);
    \u0275\u0275twoWayListener("ngModelChange", function Pricing_Conditional_40_Conditional_10_Template_textarea_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.formMessage, $event) || (ctx_r1.formMessage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 64);
    \u0275\u0275listener("click", function Pricing_Conditional_40_Conditional_10_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.sendToWhatsApp());
    });
    \u0275\u0275text(33, " \u{1F4E4} Kirim ke WhatsApp ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formEmail);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formPhone);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formProgram);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.programs());
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formSubcategory);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.formProgram ? 27 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.formMessage);
  }
}
function Pricing_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function Pricing_Conditional_40_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView($event.target === $event.currentTarget && ctx_r1.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 50)(2, "button", 51);
    \u0275\u0275listener("click", function Pricing_Conditional_40_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(3, " \xD7 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 38);
    \u0275\u0275text(5, "\u{1F4CB} Form Inquiry Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 52);
    \u0275\u0275text(7, "Isi data Anda dan kami akan kirim ke WhatsApp Admin");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, Pricing_Conditional_40_Conditional_8_Template, 2, 1, "div", 53);
    \u0275\u0275conditionalCreate(9, Pricing_Conditional_40_Conditional_9_Template, 2, 1, "div", 54);
    \u0275\u0275conditionalCreate(10, Pricing_Conditional_40_Conditional_10_Template, 34, 7, "div", 55);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r1.submitMessage() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.submitError() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.submitMessage() ? 10 : -1);
  }
}
var Pricing = class _Pricing {
  classProgramService = inject(ClassProgramService);
  // ⚠️ PASTIKAN NOMOR INI BENAR (Format: 628...)
  // Tanpa '+', tanpa spasi, tanpa strip.
  ADMIN_WHATSAPP = "628214004677";
  // --- Data Programs (Dinamis dari Konfigurasi Admin) ---
  programs = computed(() => this.classProgramService.homeClasses().map((cls) => {
    const activeCats = (cls.categories || []).filter((cat) => cat.isActive !== false);
    const subcategoryInfo = {};
    activeCats.forEach((cat) => {
      subcategoryInfo[cat.name] = {
        name: cat.name,
        description: cat.description || cls.description || "",
        ageRange: cat.ageRange || cls.participants || "-",
        duration: cat.duration || cls.duration || "60 menit",
        benefits: cat.benefits || []
      };
    });
    return {
      code: cls.code,
      planType: cls.code.toUpperCase(),
      name: cls.name,
      icon: cls.icon || "\u{1F3CA}",
      category: cls.categoryLabel || cls.participants || "",
      students: cls.participants || cls.categoryLabel || "",
      highlightSubtext: cls.highlightSubtext || "\u{1F4DE} Hubungi untuk harga spesial",
      subcategories: activeCats.map((c) => c.name),
      subcategoryInfo,
      featured: Boolean(cls.featured),
      comingSoon: Boolean(cls.comingSoon),
      badge: cls.badge || void 0
    };
  }), ...ngDevMode ? [{ debugName: "programs" }] : []);
  // --- State Signals ---
  showModal = signal(false, ...ngDevMode ? [{ debugName: "showModal" }] : []);
  showInfoModal = signal(false, ...ngDevMode ? [{ debugName: "showInfoModal" }] : []);
  submitMessage = signal("", ...ngDevMode ? [{ debugName: "submitMessage" }] : []);
  submitError = signal("", ...ngDevMode ? [{ debugName: "submitError" }] : []);
  selectedSubcategoryInfo = signal(null, ...ngDevMode ? [{ debugName: "selectedSubcategoryInfo" }] : []);
  selectedProgramForInfo = signal("", ...ngDevMode ? [{ debugName: "selectedProgramForInfo" }] : []);
  // --- Form Models ---
  formName = "";
  formEmail = "";
  formPhone = "";
  formProgram = "";
  formSubcategory = "";
  formMessage = "";
  ngOnInit() {
    this.classProgramService.loadPublicClasses().subscribe();
  }
  // --- Actions ---
  openInquiryModal(program, subcategory) {
    if (program) {
      this.formProgram = program;
      this.formSubcategory = subcategory || "";
    }
    this.showModal.set(true);
  }
  closeModal() {
    this.showModal.set(false);
    this.resetForm();
  }
  openInfoModal(subcategoryName, currentProgram) {
    const program = this.programs().find((p) => p.name === currentProgram);
    if (program && program.subcategoryInfo[subcategoryName]) {
      this.selectedProgramForInfo.set(currentProgram);
      this.selectedSubcategoryInfo.set(program.subcategoryInfo[subcategoryName]);
      this.showInfoModal.set(true);
    }
  }
  closeInfoModal() {
    this.showInfoModal.set(false);
    this.selectedSubcategoryInfo.set(null);
    this.selectedProgramForInfo.set("");
  }
  onProgramSelectChange() {
    this.formSubcategory = "";
  }
  // ✅ LOGIC WHATSAPP YANG AMAN
  sendToWhatsApp() {
    const name = this.formName?.trim() || "";
    const email = this.formEmail?.trim() || "";
    const phone = this.formPhone?.trim() || "";
    const program = this.formProgram?.trim() || "";
    const subcategory = this.formSubcategory?.trim() || "";
    const message = this.formMessage?.trim() || "-";
    if (!name || !email || !phone || !program || !subcategory) {
      this.submitError.set("\u26A0\uFE0F Harap lengkapi semua data wajib!");
      return;
    }
    const rawText = `*INQUIRY FORM - LAFI SWIMMING ACADEMY*

Nama: ${name}
Email: ${email}
No HP: ${phone}
Program: ${program}
Tipe: ${subcategory}
Pesan: ${message}`;
    const encodedText = encodeURIComponent(rawText);
    const targetNumber = "6282140044677";
    const url = `https://wa.me/${targetNumber}?text=${encodedText}`;
    window.open(url, "_blank");
    this.submitMessage.set("\u2705 WhatsApp terbuka!");
    this.submitError.set("");
    setTimeout(() => this.closeModal(), 2e3);
  }
  contactWhatsApp() {
    const cleanNumber = this.ADMIN_WHATSAPP.replace(/\D/g, "");
    const text = encodeURIComponent("Halo Lafi Swimming Academy, saya ingin bertanya info kursus renang.");
    window.open(`https://api.whatsapp.com/send?phone=${cleanNumber}&text=${text}`, "_blank");
  }
  resetForm() {
    this.formName = "";
    this.formEmail = "";
    this.formPhone = "";
    this.formProgram = "";
    this.formSubcategory = "";
    this.formMessage = "";
    this.submitMessage.set("");
    this.submitError.set("");
  }
  handleProgramClick(program) {
    if (program.comingSoon) {
      alert(`${program.name} akan segera hadir!

Hubungi: ${this.ADMIN_WHATSAPP}`);
    } else {
      this.openInquiryModal(program.name);
    }
  }
  contactPhone() {
    window.location.href = `tel:+${this.ADMIN_WHATSAPP}`;
  }
  contactEmail() {
    window.location.href = "mailto:info@lafiswimaacademy.com";
  }
  // --- Helpers ---
  getCardClass(program) {
    const classes = ["pricing-card"];
    if (program.code === "baby")
      classes.push("baby-swimming");
    else if (program.code === "private")
      classes.push("private-training");
    else if (program.code === "semiPrivate")
      classes.push("semi-private");
    else if (program.code === "group")
      classes.push("group-class");
    else
      classes.push("private-training");
    if (program.featured)
      classes.push("featured");
    return classes.join(" ");
  }
  getHighlightClass(program) {
    if (program.featured)
      return "inquiry-highlight featured-highlight";
    if (program.code === "group")
      return "inquiry-highlight group-highlight";
    return "inquiry-highlight";
  }
  getBadgeClass(program) {
    if (program.comingSoon)
      return "coming-soon-badge";
    if (program.featured)
      return "featured-badge";
    if (program.badge?.includes("Terjangkau"))
      return "featured-badge yellow";
    return "featured-badge";
  }
  getSubcategoriesForProgram(programName) {
    return this.programs().find((p) => p.name === programName)?.subcategories || [];
  }
  trackByProgramName(index, program) {
    return program.code || program.name;
  }
  trackBySubcategory(index, subcategory) {
    return subcategory;
  }
  static \u0275fac = function Pricing_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Pricing)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Pricing, selectors: [["app-pricing"]], decls: 41, vars: 2, consts: [["id", "pricing", 1, "pricing-section"], [1, "container"], [1, "section-header"], [1, "section-badge"], [1, "section-title"], [1, "section-description"], [1, "pricing-grid"], [3, "class"], [1, "contact-cta-section"], [1, "cta-content"], [1, "cta-title"], [1, "cta-description"], [1, "contact-methods"], ["type", "button", 1, "contact-btn", "whatsapp-btn", 3, "click"], [1, "contact-icon"], [1, "contact-text"], ["type", "button", 1, "contact-btn", "phone-btn", 3, "click"], ["type", "button", 1, "contact-btn", "email-btn", 3, "click"], ["type", "button", 1, "contact-btn", "form-btn", 3, "click"], [1, "modal", "active", "info-modal-wrapper"], [1, "modal", "active"], [1, "card-header"], [1, "plan-icon"], [1, "plan-titles"], [1, "plan-type"], [1, "plan-name"], [1, "highlight-text"], [1, "highlight-subtext"], [1, "features-list"], ["type", "button", "disabled", "", 1, "btn-plan", "coming-soon-btn"], ["type", "button", 1, "btn-plan", 3, "featured-btn"], [1, "check-icon"], ["type", "button", "title", "Lihat informasi", 1, "info-btn", 3, "click"], ["type", "button", 1, "btn-plan", 3, "click"], [1, "arrow"], [1, "modal", "active", "info-modal-wrapper", 3, "click"], [1, "modal-content", "info-modal"], ["type", "button", 1, "modal-close", 3, "click"], [1, "modal-title"], [1, "info-content"], [1, "description"], [1, "info-grid"], [1, "info-item"], [1, "info-label"], [1, "info-value"], [1, "benefits-section"], [1, "benefits-title"], [1, "benefits-list"], ["type", "button", 1, "btn-inquiry-from-info", 3, "click"], [1, "modal", "active", 3, "click"], [1, "modal-content", "inquiry-modal"], ["type", "button", "aria-label", "Close modal", 1, "modal-close", 3, "click"], [1, "modal-subtitle"], [1, "alert", "alert-success"], [1, "alert", "alert-error"], [1, "inquiry-form"], [1, "form-group"], ["type", "text", "placeholder", "Masukkan nama Anda", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "email@example.com", 3, "ngModelChange", "ngModel"], ["type", "tel", "placeholder", "0821-XXXX-XXXX", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "change", "ngModel"], ["value", ""], [3, "ngModelChange", "ngModel"], ["rows", "4", "placeholder", "Tuliskan pertanyaan Anda...", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-submit", 3, "click"], [3, "value"]], template: function Pricing_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
      \u0275\u0275text(4, "\u{1F4B0} Program & Harga");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h2", 4);
      \u0275\u0275text(6, "Program Renang Kami");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, " Pilih program yang sesuai dengan kebutuhan Anda. Hubungi kami untuk informasi harga lengkap! ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6);
      \u0275\u0275repeaterCreate(10, Pricing_For_11_Template, 20, 11, "div", 7, ctx.trackByProgramName, true);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 8)(13, "div", 9)(14, "h3", 10);
      \u0275\u0275text(15, "Tertarik dengan Program Kami?");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "p", 11);
      \u0275\u0275text(17, " Hubungi kami sekarang untuk konsultasi gratis dan informasi harga terlengkap! ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 12)(19, "button", 13);
      \u0275\u0275listener("click", function Pricing_Template_button_click_19_listener() {
        return ctx.contactWhatsApp();
      });
      \u0275\u0275elementStart(20, "span", 14);
      \u0275\u0275text(21, "\u{1F4AC}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "span", 15);
      \u0275\u0275text(23, "Chat WhatsApp");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "button", 16);
      \u0275\u0275listener("click", function Pricing_Template_button_click_24_listener() {
        return ctx.contactPhone();
      });
      \u0275\u0275elementStart(25, "span", 14);
      \u0275\u0275text(26, "\u260E\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "span", 15);
      \u0275\u0275text(28, "Telepon: 0821-4004-4677");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "button", 17);
      \u0275\u0275listener("click", function Pricing_Template_button_click_29_listener() {
        return ctx.contactEmail();
      });
      \u0275\u0275elementStart(30, "span", 14);
      \u0275\u0275text(31, "\u2709\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "span", 15);
      \u0275\u0275text(33, "Email Kami");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "button", 18);
      \u0275\u0275listener("click", function Pricing_Template_button_click_34_listener() {
        return ctx.openInquiryModal();
      });
      \u0275\u0275elementStart(35, "span", 14);
      \u0275\u0275text(36, "\u{1F4DD}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "span", 15);
      \u0275\u0275text(38, "Isi Form Inquiry");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275conditionalCreate(39, Pricing_Conditional_39_Template, 28, 5, "div", 19);
      \u0275\u0275conditionalCreate(40, Pricing_Conditional_40_Template, 11, 3, "div", 20);
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275repeater(ctx.programs());
      \u0275\u0275advance(29);
      \u0275\u0275conditional(ctx.showInfoModal() && ctx.selectedSubcategoryInfo() ? 39 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showModal() ? 40 : -1);
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['@charset "UTF-8";\n\n\n\n.pricing-section[_ngcontent-%COMP%] {\n  padding: 100px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #e8f1f8 100%);\n}\n@media (max-width: 768px) {\n  .pricing-section[_ngcontent-%COMP%] {\n    padding: 60px 20px;\n  }\n}\n.pricing-section[_ngcontent-%COMP%]   .container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.info-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 14px;\n  padding: 2px 4px;\n  border-radius: 4px;\n  transition: all 0.3s ease;\n  margin-left: 4px;\n  flex-shrink: 0;\n}\n.info-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(74, 144, 226, 0.2);\n  transform: scale(1.2);\n}\n.info-modal-wrapper[_ngcontent-%COMP%] {\n  z-index: 2001;\n}\n.info-modal[_ngcontent-%COMP%] {\n  max-height: 80vh;\n  overflow-y: auto;\n}\n.info-modal[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.info-modal[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.info-modal[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  color: #555;\n  line-height: 1.6;\n  margin: 0;\n}\n.info-modal[_ngcontent-%COMP%]   .info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.info-modal[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%] {\n  background: #f5faff;\n  border: 1px solid #e0e7ee;\n  border-radius: 8px;\n  padding: 12px;\n  text-align: center;\n}\n.info-modal[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   .info-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.9rem;\n  color: #666;\n  margin-bottom: 6px;\n  font-weight: 600;\n}\n.info-modal[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   .info-value[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.95rem;\n  color: #1a3a52;\n  font-weight: 700;\n}\n.info-modal[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%] {\n  border-top: 2px solid #e0e7ee;\n  padding-top: 16px;\n}\n.info-modal[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-title[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 12px 0;\n}\n.info-modal[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.info-modal[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.9rem;\n  color: #555;\n}\n.info-modal[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:before {\n  content: "\\2713";\n  color: #4caf50;\n  font-weight: 700;\n  font-size: 1.2rem;\n  flex-shrink: 0;\n}\n.info-modal[_ngcontent-%COMP%]   .btn-inquiry-from-info[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4a90e2 0%,\n      #357abd 100%);\n  color: white;\n  border: none;\n  padding: 12px 20px;\n  border-radius: 8px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  width: 100%;\n}\n.info-modal[_ngcontent-%COMP%]   .btn-inquiry-from-info[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.3);\n  background:\n    linear-gradient(\n      135deg,\n      #357abd 0%,\n      #2a5a90 100%);\n}\n.section-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 60px;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%] {\n    margin-bottom: 40px;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 13px;\n  font-weight: 700;\n  color: #4a90e2;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  margin-bottom: 12px;\n}\n.section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  font-size: 40px;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 15px 0;\n  line-height: 1.2;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #666;\n  margin: 0;\n  font-weight: 500;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n}\n.pricing-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 25px;\n  margin-bottom: 60px;\n}\n@media (max-width: 1200px) {\n  .pricing-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .pricing-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 20px;\n  }\n}\n.pricing-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 15px;\n  padding: 30px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n  transition: all 0.3s ease;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  border: 2px solid transparent;\n  min-height: 550px;\n}\n.pricing-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 20px 50px rgba(74, 144, 226, 0.2);\n}\n.pricing-card.featured[_ngcontent-%COMP%] {\n  border: 2px solid #4a90e2;\n  background:\n    linear-gradient(\n      135deg,\n      #f5faff 0%,\n      #e8f4ff 100%);\n}\n.pricing-card.baby-swimming[_ngcontent-%COMP%] {\n  opacity: 0.9;\n}\n.pricing-card.baby-swimming[_ngcontent-%COMP%]:hover {\n  transform: none;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n}\n@media (max-width: 768px) {\n  .pricing-card[_ngcontent-%COMP%] {\n    padding: 25px;\n    min-height: auto;\n  }\n}\n.coming-soon-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -12px;\n  left: 20px;\n  background: #ff9a9e;\n  color: white;\n  padding: 8px 16px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n  box-shadow: 0 4px 12px rgba(255, 154, 158, 0.3);\n}\n.featured-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -12px;\n  right: 20px;\n  background: #4a90e2;\n  color: white;\n  padding: 8px 16px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.3);\n}\n.featured-badge.yellow[_ngcontent-%COMP%] {\n  background: #ffc107;\n  color: #333;\n  box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);\n}\n.featured-badge.elite[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ff9800 0%,\n      #f57c00 100%);\n  color: white;\n  box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);\n}\n.card-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 25px;\n  flex-grow: 0;\n}\n.card-header[_ngcontent-%COMP%]   .plan-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  margin-bottom: 12px;\n  display: block;\n}\n@media (max-width: 768px) {\n  .card-header[_ngcontent-%COMP%]   .plan-icon[_ngcontent-%COMP%] {\n    font-size: 40px;\n  }\n}\n.card-header[_ngcontent-%COMP%]   .plan-titles[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.card-header[_ngcontent-%COMP%]   .plan-type[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: #4a90e2;\n  background: rgba(74, 144, 226, 0.1);\n  padding: 4px 12px;\n  border-radius: 6px;\n  display: inline-block;\n  margin-bottom: 8px;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n.card-header[_ngcontent-%COMP%]   .plan-name[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 6px 0;\n}\n@media (max-width: 768px) {\n  .card-header[_ngcontent-%COMP%]   .plan-name[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n}\n.inquiry-highlight[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(74, 144, 226, 0.1) 0%,\n      rgba(74, 144, 226, 0.05) 100%);\n  border-left: 4px solid #4a90e2;\n  padding: 16px;\n  border-radius: 8px;\n  margin-bottom: 25px;\n  text-align: center;\n}\n.inquiry-highlight[_ngcontent-%COMP%]   .highlight-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 4px 0;\n}\n.inquiry-highlight[_ngcontent-%COMP%]   .highlight-subtext[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #4a90e2;\n  margin: 0;\n  font-weight: 600;\n}\n.inquiry-highlight.featured-highlight[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(255, 193, 7, 0.1) 0%,\n      rgba(255, 193, 7, 0.05) 100%);\n  border-left-color: #ffc107;\n}\n.inquiry-highlight.featured-highlight[_ngcontent-%COMP%]   .highlight-text[_ngcontent-%COMP%] {\n  color: #333;\n}\n.inquiry-highlight.featured-highlight[_ngcontent-%COMP%]   .highlight-subtext[_ngcontent-%COMP%] {\n  color: #ffc107;\n}\n.inquiry-highlight.group-highlight[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(76, 175, 80, 0.1) 0%,\n      rgba(76, 175, 80, 0.05) 100%);\n  border-left-color: #4caf50;\n}\n.inquiry-highlight.group-highlight[_ngcontent-%COMP%]   .highlight-text[_ngcontent-%COMP%] {\n  color: #1b5e20;\n}\n.inquiry-highlight.group-highlight[_ngcontent-%COMP%]   .highlight-subtext[_ngcontent-%COMP%] {\n  color: #4caf50;\n}\n.features-list[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0 0 25px 0;\n  flex-grow: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.features-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  font-size: 13px;\n  color: #555;\n  line-height: 1.5;\n}\n.features-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .check-icon[_ngcontent-%COMP%] {\n  color: #4caf50;\n  font-weight: 700;\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.btn-plan[_ngcontent-%COMP%] {\n  padding: 14px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      #4a90e2 0%,\n      #357abd 100%);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  width: 100%;\n}\n.btn-plan[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.3);\n  background:\n    linear-gradient(\n      135deg,\n      #357abd 0%,\n      #2a5a90 100%);\n}\n.btn-plan.featured-btn[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ffc107 0%,\n      #ffb300 100%);\n  color: #333;\n}\n.btn-plan.featured-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  box-shadow: 0 8px 20px rgba(255, 193, 7, 0.3);\n  background:\n    linear-gradient(\n      135deg,\n      #ffb300 0%,\n      #ff9800 100%);\n}\n.btn-plan.coming-soon-btn[_ngcontent-%COMP%] {\n  background: #ccc;\n  color: #666;\n  cursor: not-allowed;\n}\n.btn-plan.coming-soon-btn[_ngcontent-%COMP%]:hover {\n  transform: none;\n  box-shadow: none;\n}\n.btn-plan[_ngcontent-%COMP%]   .arrow[_ngcontent-%COMP%] {\n  font-size: 16px;\n  transition: transform 0.3s ease;\n}\n.btn-plan[_ngcontent-%COMP%]:hover:not(:disabled)   .arrow[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.contact-cta-section[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4a90e2 0%,\n      #357abd 100%);\n  border-radius: 20px;\n  padding: 50px 40px;\n  text-align: center;\n  color: white;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .cta-title[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 12px 0;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .cta-description[_ngcontent-%COMP%] {\n  font-size: 16px;\n  opacity: 0.95;\n  margin: 0 0 30px 0;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-methods[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n@media (max-width: 1200px) {\n  .contact-cta-section[_ngcontent-%COMP%]   .contact-methods[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .contact-cta-section[_ngcontent-%COMP%]   .contact-methods[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  color: white;\n  padding: 16px 20px;\n  border-radius: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  text-decoration: none;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.3);\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-btn[_ngcontent-%COMP%]   .contact-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-btn[_ngcontent-%COMP%]   .contact-text[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-btn.whatsapp-btn[_ngcontent-%COMP%]:hover {\n  background: #25d366;\n  border-color: #25d366;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-btn.phone-btn[_ngcontent-%COMP%]:hover {\n  background: #ff6b6b;\n  border-color: #ff6b6b;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-btn.email-btn[_ngcontent-%COMP%]:hover {\n  background: #ea4335;\n  border-color: #ea4335;\n}\n.contact-cta-section[_ngcontent-%COMP%]   .contact-btn.form-btn[_ngcontent-%COMP%]:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #ffc107 0%,\n      #ff9800 100%);\n  border-color: transparent;\n}\n@media (max-width: 768px) {\n  .contact-cta-section[_ngcontent-%COMP%] {\n    padding: 40px 20px;\n  }\n  .contact-cta-section[_ngcontent-%COMP%]   .cta-title[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .contact-cta-section[_ngcontent-%COMP%]   .cta-description[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n}\n.modal[_ngcontent-%COMP%] {\n  display: none;\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  z-index: 2000;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  overflow: hidden;\n}\n.modal.active[_ngcontent-%COMP%] {\n  display: flex;\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  max-width: 500px;\n  width: 100%;\n  max-height: 90vh;\n  padding: 40px;\n  position: relative;\n  animation: _ngcontent-%COMP%_slideUp 0.3s ease;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(30px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@media (max-width: 768px) {\n  .modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n    max-height: 95vh;\n    padding: 30px 20px;\n    max-width: 100%;\n    border-radius: 20px 20px 0 0;\n  }\n}\n.modal[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  width: 40px;\n  height: 40px;\n  background: #f0f0f0;\n  border: none;\n  border-radius: 50%;\n  font-size: 24px;\n  color: #999;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  z-index: 10;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%]:hover {\n  background: #e0e0e0;\n  color: #1a3a52;\n  transform: scale(1.1);\n}\n.modal[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 8px 0;\n  flex-shrink: 0;\n}\n.modal[_ngcontent-%COMP%]   .modal-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  color: #666;\n  margin: 0 0 24px 0;\n  flex-shrink: 0;\n}\n.modal[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  font-weight: 600;\n  flex-shrink: 0;\n}\n.modal[_ngcontent-%COMP%]   .alert.alert-success[_ngcontent-%COMP%] {\n  background: #d4edda;\n  color: #155724;\n  border: 1px solid #c3e6cb;\n}\n.modal[_ngcontent-%COMP%]   .alert.alert-error[_ngcontent-%COMP%] {\n  background: #f8d7da;\n  color: #721c24;\n  border: 1px solid #f5c6cb;\n}\n.inquiry-form[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 16px;\n  flex: 1;\n  overflow-y: auto;\n  padding-right: 8px;\n}\n.inquiry-form[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.inquiry-form[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f1f1f1;\n  border-radius: 10px;\n}\n.inquiry-form[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #4a90e2;\n  border-radius: 10px;\n}\n.inquiry-form[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #357abd;\n}\n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1a3a52;\n  font-size: 0.95rem;\n}\n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 12px;\n  border: 2px solid #e0e7ee;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-family: inherit;\n  transition: all 0.3s ease;\n}\n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #4a90e2;\n  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);\n}\n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled, \n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:disabled, \n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:disabled {\n  background: #f5f5f5;\n  cursor: not-allowed;\n}\n.inquiry-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: none;\n  min-height: 80px;\n}\n.inquiry-form[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%] {\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #4a90e2 0%,\n      #357abd 100%);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  margin-top: 8px;\n  flex-shrink: 0;\n}\n.inquiry-form[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.3);\n  background:\n    linear-gradient(\n      135deg,\n      #357abd 0%,\n      #2a5a90 100%);\n}\n.inquiry-form[_ngcontent-%COMP%]   .btn-submit[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n@media (max-width: 1200px) {\n  .pricing-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .pricing-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .pricing-card[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .card-header[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .features-list[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .contact-cta-section[_ngcontent-%COMP%] {\n    padding: 30px 20px;\n  }\n}\n/*# sourceMappingURL=pricing.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Pricing, [{
    type: Component,
    args: [{ selector: "app-pricing", standalone: true, imports: [CommonModule, FormsModule], template: '<!-- src/app/pages/pricing/pricing.html -->\r\n\r\n<section class="pricing-section" id="pricing">\r\n  <div class="container">\r\n    <!-- Section Header -->\r\n    <div class="section-header">\r\n      <span class="section-badge">\u{1F4B0} Program & Harga</span>\r\n      <h2 class="section-title">Program Renang Kami</h2>\r\n      <p class="section-description">\r\n        Pilih program yang sesuai dengan kebutuhan Anda. Hubungi kami untuk informasi harga lengkap!\r\n      </p>\r\n    </div>\r\n\r\n    <!-- Program Info Cards Grid (Dinamis dari Konfigurasi Kelas Admin) -->\r\n    <div class="pricing-grid">\r\n      @for (program of programs(); track trackByProgramName($index, program)) {\r\n        <div [class]="getCardClass(program)">\r\n          @if (program.badge) {\r\n          <div [class]="getBadgeClass(program)">{{ program.badge }}</div>\r\n          }\r\n\r\n          <div class="card-header">\r\n            <div class="plan-icon">{{ program.icon }}</div>\r\n            <div class="plan-titles">\r\n              <span class="plan-type">{{ program.category }}</span>\r\n              <h3 class="plan-name">{{ program.name }}</h3>\r\n            </div>\r\n          </div>\r\n\r\n          <div [class]="getHighlightClass(program)">\r\n            <p class="highlight-text">{{ program.students }}</p>\r\n            <p class="highlight-subtext">{{ program.highlightSubtext }}</p>\r\n          </div>\r\n\r\n          <ul class="features-list">\r\n            @for (subcategory of program.subcategories; track trackBySubcategory($index, subcategory)) {\r\n            <li>\r\n              <span class="check-icon">\u2713</span>\r\n              <span>{{ subcategory }}</span>\r\n              <button \r\n                type="button"\r\n                class="info-btn"\r\n                (click)="openInfoModal(subcategory, program.name)"\r\n                title="Lihat informasi">\r\n                \u2139\uFE0F\r\n              </button>\r\n            </li>\r\n            }\r\n          </ul>\r\n\r\n          @if (program.comingSoon) {\r\n          <button \r\n            type="button"\r\n            class="btn-plan coming-soon-btn" \r\n            disabled>\r\n            <span>\u23F3 {{ program.name }} - Segera Hadir</span>\r\n          </button>\r\n          } @else {\r\n          <button \r\n            type="button"\r\n            class="btn-plan"\r\n            [class.featured-btn]="program.featured"\r\n            (click)="handleProgramClick(program)">\r\n            <span>\u{1F4DE} Tanya Harga & Daftar</span>\r\n            <span class="arrow">\u2192</span>\r\n          </button>\r\n          }\r\n        </div>\r\n      }\r\n    </div>\r\n\r\n    <!-- ==================== CONTACT SECTION ==================== -->\r\n    <div class="contact-cta-section">\r\n      <div class="cta-content">\r\n        <h3 class="cta-title">Tertarik dengan Program Kami?</h3>\r\n        <p class="cta-description">\r\n          Hubungi kami sekarang untuk konsultasi gratis dan informasi harga terlengkap!\r\n        </p>\r\n      </div>\r\n\r\n      <div class="contact-methods">\r\n        <button \r\n          type="button" \r\n          class="contact-btn whatsapp-btn" \r\n          (click)="contactWhatsApp()">\r\n          <span class="contact-icon">\u{1F4AC}</span>\r\n          <span class="contact-text">Chat WhatsApp</span>\r\n        </button>\r\n\r\n        <button \r\n          type="button" \r\n          class="contact-btn phone-btn" \r\n          (click)="contactPhone()">\r\n          <span class="contact-icon">\u260E\uFE0F</span>\r\n          <span class="contact-text">Telepon: 0821-4004-4677</span>\r\n        </button>\r\n\r\n        <button \r\n          type="button" \r\n          class="contact-btn email-btn" \r\n          (click)="contactEmail()">\r\n          <span class="contact-icon">\u2709\uFE0F</span>\r\n          <span class="contact-text">Email Kami</span>\r\n        </button>\r\n\r\n        <button \r\n          type="button" \r\n          class="contact-btn form-btn" \r\n          (click)="openInquiryModal()">\r\n          <span class="contact-icon">\u{1F4DD}</span>\r\n          <span class="contact-text">Isi Form Inquiry</span>\r\n        </button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</section>\r\n\r\n<!-- ==================== INFO MODAL ==================== -->\r\n@if (showInfoModal() && selectedSubcategoryInfo()) {\r\n<div class="modal active info-modal-wrapper" (click)="$event.target === $event.currentTarget && closeInfoModal()">\r\n  <div class="modal-content info-modal">\r\n    <button \r\n      type="button" \r\n      class="modal-close" \r\n      (click)="closeInfoModal()">\r\n      &times;\r\n    </button>\r\n\r\n    <h2 class="modal-title">\u{1F4DA} {{ selectedSubcategoryInfo()?.name }}</h2>\r\n    \r\n    <div class="info-content">\r\n      <p class="description">{{ selectedSubcategoryInfo()?.description }}</p>\r\n\r\n      <div class="info-grid">\r\n        <div class="info-item">\r\n          <span class="info-label">\u{1F465} Usia</span>\r\n          <span class="info-value">{{ selectedSubcategoryInfo()?.ageRange }}</span>\r\n        </div>\r\n\r\n        <div class="info-item">\r\n          <span class="info-label">\u23F1\uFE0F Durasi</span>\r\n          <span class="info-value">{{ selectedSubcategoryInfo()?.duration }}</span>\r\n        </div>\r\n      </div>\r\n\r\n      <div class="benefits-section">\r\n        <h3 class="benefits-title">\u2728 Manfaat Program</h3>\r\n        <ul class="benefits-list">\r\n          @for (benefit of selectedSubcategoryInfo()?.benefits || []; track benefit) {\r\n          <li>{{ benefit }}</li>\r\n          }\r\n        </ul>\r\n      </div>\r\n\r\n      <button \r\n        type="button"\r\n        class="btn-inquiry-from-info"\r\n        (click)="openInquiryModal(selectedProgramForInfo(), selectedSubcategoryInfo()?.name); closeInfoModal()">\r\n        \u{1F4DE} Daftar Sekarang\r\n      </button>\r\n    </div>\r\n  </div>\r\n</div>\r\n}\r\n\r\n<!-- ==================== INQUIRY MODAL ==================== -->\r\n@if (showModal()) {\r\n<div class="modal active" (click)="$event.target === $event.currentTarget && closeModal()">\r\n  <div class="modal-content inquiry-modal">\r\n    <button \r\n      type="button" \r\n      class="modal-close" \r\n      (click)="closeModal()"\r\n      aria-label="Close modal">\r\n      &times;\r\n    </button>\r\n\r\n    <h2 class="modal-title">\u{1F4CB} Form Inquiry Program</h2>\r\n    <p class="modal-subtitle">Isi data Anda dan kami akan kirim ke WhatsApp Admin</p>\r\n\r\n    <!-- Success Message -->\r\n    @if (submitMessage()) {\r\n    <div class="alert alert-success">\r\n      {{ submitMessage() }}\r\n    </div>\r\n    }\r\n\r\n    <!-- Error Message -->\r\n    @if (submitError()) {\r\n    <div class="alert alert-error">\r\n      {{ submitError() }}\r\n    </div>\r\n    }\r\n\r\n    <!-- Form -->\r\n    @if (!submitMessage()) {\r\n    <div class="inquiry-form">\r\n      <!-- Name -->\r\n      <div class="form-group">\r\n        <label>Nama Lengkap *</label>\r\n        <input\r\n          type="text"\r\n          [(ngModel)]="formName"\r\n          placeholder="Masukkan nama Anda"\r\n        />\r\n      </div>\r\n\r\n      <!-- Email -->\r\n      <div class="form-group">\r\n        <label>Email *</label>\r\n        <input\r\n          type="email"\r\n          [(ngModel)]="formEmail"\r\n          placeholder="email@example.com"\r\n        />\r\n      </div>\r\n\r\n      <!-- Phone -->\r\n      <div class="form-group">\r\n        <label>Nomor WhatsApp *</label>\r\n        <input\r\n          type="tel"\r\n          [(ngModel)]="formPhone"\r\n          placeholder="0821-XXXX-XXXX"\r\n        />\r\n      </div>\r\n\r\n      <!-- Program -->\r\n      <div class="form-group">\r\n        <label>Program Pilihan *</label>\r\n        <select [(ngModel)]="formProgram" (change)="onProgramSelectChange()">\r\n          <option value="">-- Pilih Program --</option>\r\n          @for (program of programs(); track program.code) {\r\n            @if (!program.comingSoon) {\r\n            <option [value]="program.name">{{ program.name }}</option>\r\n            }\r\n          }\r\n        </select>\r\n      </div>\r\n\r\n      <!-- Subcategory -->\r\n      <div class="form-group">\r\n        <label>Tipe Program *</label>\r\n        <select [(ngModel)]="formSubcategory">\r\n          <option value="">-- Pilih Tipe --</option>\r\n          @if (formProgram) {\r\n            @for (subcat of getSubcategoriesForProgram(formProgram); track trackBySubcategory($index, subcat)) {\r\n            <option [value]="subcat">{{ subcat }}</option>\r\n            }\r\n          }\r\n        </select>\r\n      </div>\r\n\r\n      <!-- Message -->\r\n      <div class="form-group">\r\n        <label>Pertanyaan / Pesan</label>\r\n        <textarea\r\n          [(ngModel)]="formMessage"\r\n          rows="4"\r\n          placeholder="Tuliskan pertanyaan Anda..."\r\n        ></textarea>\r\n      </div>\r\n\r\n      <!-- Submit Button -->\r\n      <button \r\n        type="button"\r\n        class="btn-submit" \r\n        (click)="sendToWhatsApp()">\r\n        \u{1F4E4} Kirim ke WhatsApp\r\n      </button>\r\n    </div>\r\n    }\r\n  </div>\r\n</div>\r\n}\r\n', styles: ['@charset "UTF-8";\n\n/* src/app/components/swimming/pricing/pricing.scss */\n.pricing-section {\n  padding: 100px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #e8f1f8 100%);\n}\n@media (max-width: 768px) {\n  .pricing-section {\n    padding: 60px 20px;\n  }\n}\n.pricing-section .container {\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.info-btn {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 14px;\n  padding: 2px 4px;\n  border-radius: 4px;\n  transition: all 0.3s ease;\n  margin-left: 4px;\n  flex-shrink: 0;\n}\n.info-btn:hover {\n  background: rgba(74, 144, 226, 0.2);\n  transform: scale(1.2);\n}\n.info-modal-wrapper {\n  z-index: 2001;\n}\n.info-modal {\n  max-height: 80vh;\n  overflow-y: auto;\n}\n.info-modal .modal-title {\n  margin-bottom: 20px;\n}\n.info-modal .info-content {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.info-modal .description {\n  font-size: 0.95rem;\n  color: #555;\n  line-height: 1.6;\n  margin: 0;\n}\n.info-modal .info-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n.info-modal .info-item {\n  background: #f5faff;\n  border: 1px solid #e0e7ee;\n  border-radius: 8px;\n  padding: 12px;\n  text-align: center;\n}\n.info-modal .info-item .info-label {\n  display: block;\n  font-size: 0.9rem;\n  color: #666;\n  margin-bottom: 6px;\n  font-weight: 600;\n}\n.info-modal .info-item .info-value {\n  display: block;\n  font-size: 0.95rem;\n  color: #1a3a52;\n  font-weight: 700;\n}\n.info-modal .benefits-section {\n  border-top: 2px solid #e0e7ee;\n  padding-top: 16px;\n}\n.info-modal .benefits-section .benefits-title {\n  font-size: 1rem;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 12px 0;\n}\n.info-modal .benefits-section .benefits-list {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.info-modal .benefits-section .benefits-list li {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.9rem;\n  color: #555;\n}\n.info-modal .benefits-section .benefits-list li:before {\n  content: "\\2713";\n  color: #4caf50;\n  font-weight: 700;\n  font-size: 1.2rem;\n  flex-shrink: 0;\n}\n.info-modal .btn-inquiry-from-info {\n  background:\n    linear-gradient(\n      135deg,\n      #4a90e2 0%,\n      #357abd 100%);\n  color: white;\n  border: none;\n  padding: 12px 20px;\n  border-radius: 8px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  width: 100%;\n}\n.info-modal .btn-inquiry-from-info:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.3);\n  background:\n    linear-gradient(\n      135deg,\n      #357abd 0%,\n      #2a5a90 100%);\n}\n.section-header {\n  text-align: center;\n  margin-bottom: 60px;\n}\n@media (max-width: 768px) {\n  .section-header {\n    margin-bottom: 40px;\n  }\n}\n.section-header .section-badge {\n  display: inline-block;\n  font-size: 13px;\n  font-weight: 700;\n  color: #4a90e2;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  margin-bottom: 12px;\n}\n.section-header .section-title {\n  font-size: 40px;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 15px 0;\n  line-height: 1.2;\n}\n@media (max-width: 768px) {\n  .section-header .section-title {\n    font-size: 28px;\n  }\n}\n.section-header .section-description {\n  font-size: 16px;\n  color: #666;\n  margin: 0;\n  font-weight: 500;\n}\n@media (max-width: 768px) {\n  .section-header .section-description {\n    font-size: 14px;\n  }\n}\n.pricing-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 25px;\n  margin-bottom: 60px;\n}\n@media (max-width: 1200px) {\n  .pricing-grid {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .pricing-grid {\n    grid-template-columns: 1fr;\n    gap: 20px;\n  }\n}\n.pricing-card {\n  background: white;\n  border-radius: 15px;\n  padding: 30px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n  transition: all 0.3s ease;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  border: 2px solid transparent;\n  min-height: 550px;\n}\n.pricing-card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 20px 50px rgba(74, 144, 226, 0.2);\n}\n.pricing-card.featured {\n  border: 2px solid #4a90e2;\n  background:\n    linear-gradient(\n      135deg,\n      #f5faff 0%,\n      #e8f4ff 100%);\n}\n.pricing-card.baby-swimming {\n  opacity: 0.9;\n}\n.pricing-card.baby-swimming:hover {\n  transform: none;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n}\n@media (max-width: 768px) {\n  .pricing-card {\n    padding: 25px;\n    min-height: auto;\n  }\n}\n.coming-soon-badge {\n  position: absolute;\n  top: -12px;\n  left: 20px;\n  background: #ff9a9e;\n  color: white;\n  padding: 8px 16px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n  box-shadow: 0 4px 12px rgba(255, 154, 158, 0.3);\n}\n.featured-badge {\n  position: absolute;\n  top: -12px;\n  right: 20px;\n  background: #4a90e2;\n  color: white;\n  padding: 8px 16px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n  box-shadow: 0 4px 12px rgba(74, 144, 226, 0.3);\n}\n.featured-badge.yellow {\n  background: #ffc107;\n  color: #333;\n  box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);\n}\n.featured-badge.elite {\n  background:\n    linear-gradient(\n      135deg,\n      #ff9800 0%,\n      #f57c00 100%);\n  color: white;\n  box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);\n}\n.card-header {\n  text-align: center;\n  margin-bottom: 25px;\n  flex-grow: 0;\n}\n.card-header .plan-icon {\n  font-size: 48px;\n  margin-bottom: 12px;\n  display: block;\n}\n@media (max-width: 768px) {\n  .card-header .plan-icon {\n    font-size: 40px;\n  }\n}\n.card-header .plan-titles {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.card-header .plan-type {\n  font-size: 11px;\n  font-weight: 700;\n  color: #4a90e2;\n  background: rgba(74, 144, 226, 0.1);\n  padding: 4px 12px;\n  border-radius: 6px;\n  display: inline-block;\n  margin-bottom: 8px;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n.card-header .plan-name {\n  font-size: 20px;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 6px 0;\n}\n@media (max-width: 768px) {\n  .card-header .plan-name {\n    font-size: 18px;\n  }\n}\n.inquiry-highlight {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(74, 144, 226, 0.1) 0%,\n      rgba(74, 144, 226, 0.05) 100%);\n  border-left: 4px solid #4a90e2;\n  padding: 16px;\n  border-radius: 8px;\n  margin-bottom: 25px;\n  text-align: center;\n}\n.inquiry-highlight .highlight-text {\n  font-size: 14px;\n  font-weight: 700;\n  color: #1a3a52;\n  margin: 0 0 4px 0;\n}\n.inquiry-highlight .highlight-subtext {\n  font-size: 12px;\n  color: #4a90e2;\n  margin: 0;\n  font-weight: 600;\n}\n.inquiry-highlight.featured-highlight {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(255, 193, 7, 0.1) 0%,\n      rgba(255, 193, 7, 0.05) 100%);\n  border-left-color: #ffc107;\n}\n.inquiry-highlight.featured-highlight .highlight-text {\n  color: #333;\n}\n.inquiry-highlight.featured-highlight .highlight-subtext {\n  color: #ffc107;\n}\n.inquiry-highlight.group-highlight {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(76, 175, 80, 0.1) 0%,\n      rgba(76, 175, 80, 0.05) 100%);\n  border-left-color: #4caf50;\n}\n.inquiry-highlight.group-highlight .highlight-text {\n  color: #1b5e20;\n}\n.inquiry-highlight.group-highlight .highlight-subtext {\n  color: #4caf50;\n}\n.features-list {\n  list-style: none;\n  padding: 0;\n  margin: 0 0 25px 0;\n  flex-grow: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.features-list li {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  font-size: 13px;\n  color: #555;\n  line-height: 1.5;\n}\n.features-list li .check-icon {\n  color: #4caf50;\n  font-weight: 700;\n  font-size: 16px;\n  flex-shrink: 0;\n  margin-top: 2px;\n}\n.btn-plan {\n  padding: 14px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      #4a90e2 0%,\n      #357abd 100%);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  width: 100%;\n}\n.btn-plan:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.3);\n  background:\n    linear-gradient(\n      135deg,\n      #357abd 0%,\n      #2a5a90 100%);\n}\n.btn-plan.featured-btn {\n  background:\n    linear-gradient(\n      135deg,\n      #ffc107 0%,\n      #ffb300 100%);\n  color: #333;\n}\n.btn-plan.featured-btn:hover:not(:disabled) {\n  box-shadow: 0 8px 20px rgba(255, 193, 7, 0.3);\n  background:\n    linear-gradient(\n      135deg,\n      #ffb300 0%,\n      #ff9800 100%);\n}\n.btn-plan.coming-soon-btn {\n  background: #ccc;\n  color: #666;\n  cursor: not-allowed;\n}\n.btn-plan.coming-soon-btn:hover {\n  transform: none;\n  box-shadow: none;\n}\n.btn-plan .arrow {\n  font-size: 16px;\n  transition: transform 0.3s ease;\n}\n.btn-plan:hover:not(:disabled) .arrow {\n  transform: translateX(3px);\n}\n.contact-cta-section {\n  background:\n    linear-gradient(\n      135deg,\n      #4a90e2 0%,\n      #357abd 100%);\n  border-radius: 20px;\n  padding: 50px 40px;\n  text-align: center;\n  color: white;\n}\n.contact-cta-section .cta-title {\n  font-size: 28px;\n  font-weight: 800;\n  margin: 0 0 12px 0;\n}\n.contact-cta-section .cta-description {\n  font-size: 16px;\n  opacity: 0.95;\n  margin: 0 0 30px 0;\n}\n.contact-cta-section .contact-methods {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n@media (max-width: 1200px) {\n  .contact-cta-section .contact-methods {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .contact-cta-section .contact-methods {\n    grid-template-columns: 1fr;\n  }\n}\n.contact-cta-section .contact-btn {\n  background: rgba(255, 255, 255, 0.2);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  color: white;\n  padding: 16px 20px;\n  border-radius: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  text-decoration: none;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.contact-cta-section .contact-btn:hover {\n  background: rgba(255, 255, 255, 0.3);\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);\n}\n.contact-cta-section .contact-btn .contact-icon {\n  font-size: 24px;\n}\n.contact-cta-section .contact-btn .contact-text {\n  font-size: 13px;\n}\n.contact-cta-section .contact-btn.whatsapp-btn:hover {\n  background: #25d366;\n  border-color: #25d366;\n}\n.contact-cta-section .contact-btn.phone-btn:hover {\n  background: #ff6b6b;\n  border-color: #ff6b6b;\n}\n.contact-cta-section .contact-btn.email-btn:hover {\n  background: #ea4335;\n  border-color: #ea4335;\n}\n.contact-cta-section .contact-btn.form-btn:hover {\n  background:\n    linear-gradient(\n      135deg,\n      #ffc107 0%,\n      #ff9800 100%);\n  border-color: transparent;\n}\n@media (max-width: 768px) {\n  .contact-cta-section {\n    padding: 40px 20px;\n  }\n  .contact-cta-section .cta-title {\n    font-size: 22px;\n  }\n  .contact-cta-section .cta-description {\n    font-size: 14px;\n  }\n}\n.modal {\n  display: none;\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.6);\n  z-index: 2000;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  overflow: hidden;\n}\n.modal.active {\n  display: flex;\n  animation: fadeIn 0.3s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal .modal-content {\n  background: white;\n  border-radius: 16px;\n  max-width: 500px;\n  width: 100%;\n  max-height: 90vh;\n  padding: 40px;\n  position: relative;\n  animation: slideUp 0.3s ease;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(30px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@media (max-width: 768px) {\n  .modal .modal-content {\n    max-height: 95vh;\n    padding: 30px 20px;\n    max-width: 100%;\n    border-radius: 20px 20px 0 0;\n  }\n}\n.modal .modal-close {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  width: 40px;\n  height: 40px;\n  background: #f0f0f0;\n  border: none;\n  border-radius: 50%;\n  font-size: 24px;\n  color: #999;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  z-index: 10;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.modal .modal-close:hover {\n  background: #e0e0e0;\n  color: #1a3a52;\n  transform: scale(1.1);\n}\n.modal .modal-title {\n  font-size: 1.5rem;\n  font-weight: 800;\n  color: #1a3a52;\n  margin: 0 0 8px 0;\n  flex-shrink: 0;\n}\n.modal .modal-subtitle {\n  font-size: 0.95rem;\n  color: #666;\n  margin: 0 0 24px 0;\n  flex-shrink: 0;\n}\n.modal .alert {\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  font-weight: 600;\n  flex-shrink: 0;\n}\n.modal .alert.alert-success {\n  background: #d4edda;\n  color: #155724;\n  border: 1px solid #c3e6cb;\n}\n.modal .alert.alert-error {\n  background: #f8d7da;\n  color: #721c24;\n  border: 1px solid #f5c6cb;\n}\n.inquiry-form {\n  display: grid;\n  gap: 16px;\n  flex: 1;\n  overflow-y: auto;\n  padding-right: 8px;\n}\n.inquiry-form::-webkit-scrollbar {\n  width: 6px;\n}\n.inquiry-form::-webkit-scrollbar-track {\n  background: #f1f1f1;\n  border-radius: 10px;\n}\n.inquiry-form::-webkit-scrollbar-thumb {\n  background: #4a90e2;\n  border-radius: 10px;\n}\n.inquiry-form::-webkit-scrollbar-thumb:hover {\n  background: #357abd;\n}\n.inquiry-form .form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.inquiry-form .form-group label {\n  font-weight: 600;\n  color: #1a3a52;\n  font-size: 0.95rem;\n}\n.inquiry-form .form-group input,\n.inquiry-form .form-group select,\n.inquiry-form .form-group textarea {\n  padding: 12px;\n  border: 2px solid #e0e7ee;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-family: inherit;\n  transition: all 0.3s ease;\n}\n.inquiry-form .form-group input:focus,\n.inquiry-form .form-group select:focus,\n.inquiry-form .form-group textarea:focus {\n  outline: none;\n  border-color: #4a90e2;\n  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);\n}\n.inquiry-form .form-group input:disabled,\n.inquiry-form .form-group select:disabled,\n.inquiry-form .form-group textarea:disabled {\n  background: #f5f5f5;\n  cursor: not-allowed;\n}\n.inquiry-form .form-group textarea {\n  resize: none;\n  min-height: 80px;\n}\n.inquiry-form .btn-submit {\n  padding: 14px 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #4a90e2 0%,\n      #357abd 100%);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  margin-top: 8px;\n  flex-shrink: 0;\n}\n.inquiry-form .btn-submit:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(74, 144, 226, 0.3);\n  background:\n    linear-gradient(\n      135deg,\n      #357abd 0%,\n      #2a5a90 100%);\n}\n.inquiry-form .btn-submit:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n@media (max-width: 1200px) {\n  .pricing-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .pricing-grid {\n    grid-template-columns: 1fr;\n  }\n  .pricing-card {\n    padding: 20px;\n  }\n  .card-header {\n    margin-bottom: 20px;\n  }\n  .features-list {\n    margin-bottom: 20px;\n  }\n  .contact-cta-section {\n    padding: 30px 20px;\n  }\n}\n/*# sourceMappingURL=pricing.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Pricing, { className: "Pricing", filePath: "src/app/components/swimming/pricing/pricing.ts", lineNumber: 40 });
})();

// src/app/components/swimming/news/news.ts
function NewsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "div", 13);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat berita terbaru...");
    \u0275\u0275elementEnd()();
  }
}
function NewsComponent_ng_container_10_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275listener("click", function NewsComponent_ng_container_10_div_5_Template_div_click_0_listener() {
      const news_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openNewsDetail(news_r2));
    });
    \u0275\u0275elementStart(1, "div", 19);
    \u0275\u0275element(2, "img", 20);
    \u0275\u0275elementStart(3, "span", 21);
    \u0275\u0275text(4, "FEATURED");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 22)(6, "div", 23)(7, "span", 24);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 25);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "h3", 26);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 27);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 28)(16, "span", 29);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 30);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const news_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.getCoverImageUrl(news_r2.coverImage), \u0275\u0275sanitizeUrl)("alt", news_r2.title);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r2.getCategoryClass(news_r2.category));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", news_r2.category, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getReadingTime(news_r2.content));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(news_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.truncateText(news_r2.excerpt || news_r2.content, 150), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(news_r2.publishDate));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(news_r2.author || "Admin");
  }
}
function NewsComponent_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 14)(2, "h3", 15);
    \u0275\u0275text(3, "\u2B50 Berita Unggulan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 16);
    \u0275\u0275template(5, NewsComponent_ng_container_10_div_5_Template, 20, 9, "div", 17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r2.featuredNews())("ngForTrackBy", ctx_r2.trackByNewsId);
  }
}
function NewsComponent_div_11_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function NewsComponent_div_11_button_1_Template_button_click_0_listener() {
      const category_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.filterByCategory(category_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r2.selectedCategory() === category_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r5, " ");
  }
}
function NewsComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275template(1, NewsComponent_div_11_button_1_Template, 2, 3, "button", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.categories);
  }
}
function NewsComponent_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function NewsComponent_div_12_div_1_Template_div_click_0_listener() {
      const news_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openNewsDetail(news_r7));
    });
    \u0275\u0275elementStart(1, "div", 37);
    \u0275\u0275element(2, "img", 20);
    \u0275\u0275elementStart(3, "div", 38)(4, "span", 39);
    \u0275\u0275text(5, "Baca Selengkapnya \u2192");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 40)(7, "div", 23)(8, "span", 24);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 29);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "h3", 26);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 27);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 28)(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 41);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const news_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.getCoverImageUrl(news_r7.coverImage), \u0275\u0275sanitizeUrl)("alt", news_r7.title);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", ctx_r2.getCategoryClass(news_r7.category));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", news_r7.category, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(news_r7.publishDate));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(news_r7.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.truncateText(news_r7.excerpt || news_r7.content, 120), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(news_r7.author || "Admin");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F441}\uFE0F ", news_r7.views || 0, " views");
  }
}
function NewsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275template(1, NewsComponent_div_12_div_1_Template, 21, 9, "div", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.getPaginatedNews())("ngForTrackBy", ctx_r2.trackByNewsId);
  }
}
function NewsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43);
    \u0275\u0275text(2, "\u{1F4ED}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Belum ada berita");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Berita untuk kategori ini sedang dipersiapkan");
    \u0275\u0275elementEnd()();
  }
}
function NewsComponent_div_14_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function NewsComponent_div_14_button_4_Template_button_click_0_listener() {
      const page_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.changePage(page_r10));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r10 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r2.currentPage() === page_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", page_r10, " ");
  }
}
function NewsComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "button", 45);
    \u0275\u0275listener("click", function NewsComponent_div_14_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.changePage(ctx_r2.currentPage() - 1));
    });
    \u0275\u0275text(2, " \u2190 Sebelumnya ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 46);
    \u0275\u0275template(4, NewsComponent_div_14_button_4_Template, 2, 3, "button", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 45);
    \u0275\u0275listener("click", function NewsComponent_div_14_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.changePage(ctx_r2.currentPage() + 1));
    });
    \u0275\u0275text(6, " Selanjutnya \u2192 ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === 1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.getPageNumbers());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage() === ctx_r2.getTotalPages());
  }
}
function NewsComponent_ng_container_15_div_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const paragraph_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", paragraph_r12, " ");
  }
}
function NewsComponent_ng_container_15_div_41_button_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tag_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tag_r13, " ");
  }
}
function NewsComponent_ng_container_15_div_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "span", 69);
    \u0275\u0275text(2, "\u{1F3F7}\uFE0F Tags:");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, NewsComponent_ng_container_15_div_41_button_3_Template, 2, 1, "button", 70);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const news_r14 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", news_r14.tags);
  }
}
function NewsComponent_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 49);
    \u0275\u0275listener("click", function NewsComponent_ng_container_15_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementStart(2, "div", 50);
    \u0275\u0275listener("click", function NewsComponent_ng_container_15_Template_div_click_2_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "div", 51)(4, "button", 52);
    \u0275\u0275listener("click", function NewsComponent_ng_container_15_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(5, " \u2715 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 53);
    \u0275\u0275element(7, "img", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 55)(9, "div", 56)(10, "span", 24);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 57);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 25);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 41);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "h1", 58);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 59)(21, "div", 60)(22, "span");
    \u0275\u0275text(23, "\u270D\uFE0F Penulis:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "strong");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 60)(27, "span");
    \u0275\u0275text(28, "\u{1F4C5} Dipublikasikan:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "strong");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 60)(32, "span");
    \u0275\u0275text(33, "\u23F1\uFE0F Waktu Baca:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "strong");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 61)(37, "p");
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 62);
    \u0275\u0275template(40, NewsComponent_ng_container_15_div_40_Template, 2, 1, "div", 63);
    \u0275\u0275elementEnd();
    \u0275\u0275template(41, NewsComponent_ng_container_15_div_41_Template, 4, 1, "div", 64);
    \u0275\u0275elementStart(42, "div", 65)(43, "p", 66);
    \u0275\u0275text(44, " Terima kasih telah membaca artikel ini. Jika Anda memiliki pertanyaan atau ingin informasi lebih lanjut, silakan hubungi kami melalui WhatsApp atau formulir kontak. ");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const news_r14 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("src", ctx_r2.getCoverImageUrl(news_r14.coverImage), \u0275\u0275sanitizeUrl)("alt", news_r14.title);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.getCategoryClass(news_r14.category));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", news_r14.category, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(news_r14.publishDate));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u23F1\uFE0F ", ctx_r2.getReadingTime(news_r14.content));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F441}\uFE0F ", news_r14.views || 0, " views");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(news_r14.title);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(news_r14.author || "Admin");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.formatDate(news_r14.publishDate));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.getReadingTime(news_r14.content));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(news_r14.excerpt || news_r14.content);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.getParagraphs(news_r14.content));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", news_r14.tags && news_r14.tags.length > 0);
  }
}
var NewsComponent = class _NewsComponent {
  newsService;
  newsList = signal([], ...ngDevMode ? [{ debugName: "newsList" }] : []);
  featuredNews = signal([], ...ngDevMode ? [{ debugName: "featuredNews" }] : []);
  selectedNews = signal(null, ...ngDevMode ? [{ debugName: "selectedNews" }] : []);
  isLoading = signal(true, ...ngDevMode ? [{ debugName: "isLoading" }] : []);
  showModal = signal(false, ...ngDevMode ? [{ debugName: "showModal" }] : []);
  // Pagination (frontend only, all data in newsList)
  currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : []);
  itemsPerPage = 6;
  // Filter
  selectedCategory = signal("Semua", ...ngDevMode ? [{ debugName: "selectedCategory" }] : []);
  categories = ["Semua", "Berita", "Pengumuman", "Event", "Artikel", "Tips"];
  destroy$ = new Subject();
  constructor(newsService) {
    this.newsService = newsService;
  }
  ngOnInit() {
    this.loadAllNews();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadAllNews() {
    this.isLoading.set(true);
    this.newsService.getAllNewsSimple().pipe(takeUntil(this.destroy$)).subscribe({
      next: (news) => {
        const publishedNews = news.filter((n) => n.status === "Published");
        const sortedNews = publishedNews.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
        this.newsList.set(sortedNews);
        const featured = sortedNews.filter((n) => n.featured).slice(0, 3);
        this.featuredNews.set(featured);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error("\u274C Error loading news:", error);
        this.isLoading.set(false);
        this.newsList.set([]);
        this.featuredNews.set([]);
      }
    });
  }
  // UI/Template helpers
  getParagraphs(content) {
    if (!content)
      return [];
    return content.split(/\n\n+/).map((p) => p.trim()).filter((p) => p.length > 0);
  }
  getFilteredNews() {
    const category = this.selectedCategory();
    const allNews = this.newsList();
    if (category === "Semua")
      return allNews;
    return allNews.filter((news) => news.category === category);
  }
  getPaginatedNews() {
    const filtered = this.getFilteredNews();
    const startIndex = (this.currentPage() - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return filtered.slice(startIndex, endIndex);
  }
  getTotalPages() {
    const filtered = this.getFilteredNews();
    return Math.ceil(filtered.length / this.itemsPerPage);
  }
  changePage(page) {
    const totalPages = this.getTotalPages();
    if (page >= 1 && page <= totalPages) {
      this.currentPage.set(page);
    }
  }
  filterByCategory(category) {
    this.selectedCategory.set(category);
    this.currentPage.set(1);
  }
  getCoverImageUrl(imagePath) {
    if (!imagePath)
      return "/assets/images/default-news.jpg";
    if (imagePath.startsWith("http") || imagePath.startsWith("data:"))
      return imagePath;
    const baseUrl = environment.apiUrl.replace("/api", "");
    return `${baseUrl}${imagePath}`;
  }
  openNewsDetail(news) {
    this.selectedNews.set(news);
    this.showModal.set(true);
    document.body.style.overflow = "hidden";
    if (news._id) {
      this.newsService.incrementViews(news._id).pipe(takeUntil(this.destroy$)).subscribe({
        next: (updatedNews) => {
          const list = this.newsList();
          const idx = list.findIndex((n) => n._id === news._id);
          if (idx !== -1) {
            list[idx] = updatedNews;
            this.newsList.set([...list]);
          }
        }
      });
    }
  }
  closeModal() {
    this.showModal.set(false);
    this.selectedNews.set(null);
    document.body.style.overflow = "";
  }
  formatDate(date) {
    if (!date)
      return "-";
    const d = new Date(date);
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
  getReadingTime(content) {
    if (!content)
      return "1 min";
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min`;
  }
  getCategoryClass(category) {
    const classes = {
      "Berita": "category-berita",
      "Pengumuman": "category-pengumuman",
      "Event": "category-event",
      "Artikel": "category-artikel",
      "Tips": "category-tips"
    };
    return classes[category] || "category-berita";
  }
  getPageNumbers() {
    const totalPages = this.getTotalPages();
    const currentPage = this.currentPage();
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }
  trackByNewsId(index, news) {
    return news._id || index.toString();
  }
  static \u0275fac = function NewsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NewsComponent)(\u0275\u0275directiveInject(NewsService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NewsComponent, selectors: [["app-news"]], decls: 16, vars: 7, consts: [[1, "news-section"], [1, "container"], [1, "section-header"], [1, "section-badge"], [1, "section-title"], [1, "section-description"], ["class", "loading-container", 4, "ngIf"], [4, "ngIf"], ["class", "category-filter", 4, "ngIf"], ["class", "news-grid", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], ["class", "pagination", 4, "ngIf"], [1, "loading-container"], [1, "spinner"], [1, "featured-news"], [1, "featured-title"], [1, "featured-grid"], ["class", "featured-card", 3, "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "featured-card", 3, "click"], [1, "featured-image"], ["loading", "lazy", 3, "src", "alt"], [1, "featured-badge"], [1, "featured-content"], [1, "news-meta"], [1, "category-badge", 3, "ngClass"], [1, "reading-time"], [1, "news-title"], [1, "news-excerpt"], [1, "news-footer"], [1, "news-date"], [1, "news-author"], [1, "category-filter"], ["class", "filter-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "filter-btn", 3, "click"], [1, "news-grid"], ["class", "news-card", 3, "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "news-card", 3, "click"], [1, "news-image"], [1, "image-overlay"], [1, "read-more"], [1, "news-content"], [1, "views"], [1, "empty-state"], [1, "empty-icon"], [1, "pagination"], [1, "page-btn", 3, "click", "disabled"], [1, "page-numbers"], ["class", "page-number", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "page-number", 3, "click"], [1, "news-modal-overlay", 3, "click"], [1, "news-modal", 3, "click"], [1, "modal-header"], ["aria-label", "Close modal", 1, "modal-close", 3, "click"], [1, "modal-cover"], [3, "src", "alt"], [1, "modal-content"], [1, "modal-meta"], [1, "modal-date"], [1, "modal-title"], [1, "modal-info"], [1, "info-item"], [1, "modal-excerpt"], [1, "modal-body"], ["class", "content-paragraph", 4, "ngFor", "ngForOf"], ["class", "modal-tags", 4, "ngIf"], [1, "modal-footer"], [1, "footer-text"], [1, "content-paragraph"], [1, "modal-tags"], [1, "tag-label"], ["class", "tag", 4, "ngFor", "ngForOf"], [1, "tag"]], template: function NewsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275text(4, "\u{1F4F0} BERITA & ARTIKEL");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h2", 4);
      \u0275\u0275text(6, "Berita Terbaru Lafi");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, " Dapatkan informasi terkini tentang program, event, dan artikel menarik dari Lafi Swimming Academy ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(9, NewsComponent_div_9_Template, 4, 0, "div", 6)(10, NewsComponent_ng_container_10_Template, 6, 2, "ng-container", 7)(11, NewsComponent_div_11_Template, 2, 1, "div", 8)(12, NewsComponent_div_12_Template, 2, 2, "div", 9)(13, NewsComponent_div_13_Template, 7, 0, "div", 10)(14, NewsComponent_div_14_Template, 7, 3, "div", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(15, NewsComponent_ng_container_15_Template, 45, 14, "ng-container", 7);
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275property("ngIf", ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading() && ctx.featuredNews().length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading() && ctx.getPaginatedNews().length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading() && ctx.getPaginatedNews().length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading() && ctx.getTotalPages() > 1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showModal() && ctx.selectedNews());
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf], styles: ['\n\n.news-section[_ngcontent-%COMP%] {\n  padding: 100px 0;\n  background:\n    linear-gradient(\n      180deg,\n      #ffffff 0%,\n      #f8f9ff 100%);\n  position: relative;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .news-section[_ngcontent-%COMP%] {\n    padding: 60px 0;\n  }\n}\n@media (max-width: 480px) {\n  .news-section[_ngcontent-%COMP%] {\n    padding: 40px 0;\n  }\n}\n.news-section[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  right: -20%;\n  width: 600px;\n  height: 600px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(59, 111, 173, 0.05) 0%,\n      transparent 70%);\n  border-radius: 50%;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .news-section[_ngcontent-%COMP%]::before {\n    width: 400px;\n    height: 400px;\n  }\n}\n.container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 2rem;\n  position: relative;\n  z-index: 1;\n}\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    padding: 0 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .container[_ngcontent-%COMP%] {\n    padding: 0 1rem;\n  }\n}\n.section-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 4rem;\n  animation: _ngcontent-%COMP%_slideInUp 0.6s ease;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%] {\n    margin-bottom: 3rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header[_ngcontent-%COMP%] {\n    margin-bottom: 2rem;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.5rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-radius: 50px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n  letter-spacing: 0.5px;\n}\n@media (max-width: 480px) {\n  .section-header[_ngcontent-%COMP%]   .section-badge[_ngcontent-%COMP%] {\n    font-size: 0.8rem;\n    padding: 0.4rem 1.2rem;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  color: #1a3a52;\n  margin: 0 0 1rem 0;\n  font-weight: 800;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    font-size: 1.75rem;\n  }\n}\n.section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #5a6c7d;\n  max-width: 600px;\n  margin: 0 auto;\n  line-height: 1.6;\n}\n@media (max-width: 768px) {\n  .section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header[_ngcontent-%COMP%]   .section-description[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n  }\n}\n.loading-container[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 4rem 0;\n}\n@media (max-width: 768px) {\n  .loading-container[_ngcontent-%COMP%] {\n    padding: 2rem 0;\n  }\n}\n.loading-container[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #3b6fad;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n  margin: 0 auto 1rem;\n}\n.loading-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n  font-size: 1rem;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.featured-news[_ngcontent-%COMP%] {\n  margin-bottom: 4rem;\n}\n@media (max-width: 768px) {\n  .featured-news[_ngcontent-%COMP%] {\n    margin-bottom: 3rem;\n  }\n}\n.featured-news[_ngcontent-%COMP%]   .featured-title[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: #1a3a52;\n  margin-bottom: 2rem;\n  font-weight: 700;\n}\n@media (max-width: 480px) {\n  .featured-news[_ngcontent-%COMP%]   .featured-title[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n    margin-bottom: 1.5rem;\n  }\n}\n.featured-news[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 2rem;\n}\n@media (max-width: 768px) {\n  .featured-news[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%] {\n    gap: 1.5rem;\n  }\n}\n@media (max-width: 640px) {\n  .featured-news[_ngcontent-%COMP%]   .featured-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n  }\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-10px);\n  box-shadow: 0 15px 40px rgba(59, 111, 173, 0.25);\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]:hover   .featured-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.1);\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-image[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 220px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n}\n@media (max-width: 480px) {\n  .featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-image[_ngcontent-%COMP%] {\n    height: 180px;\n  }\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.5s ease;\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-image[_ngcontent-%COMP%]   .featured-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  background: rgba(255, 107, 107, 0.9);\n  color: white;\n  padding: 0.4rem 1rem;\n  border-radius: 20px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n@media (max-width: 480px) {\n  .featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-meta[_ngcontent-%COMP%]   .reading-time[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #5a6c7d;\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-title[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  color: #1a3a52;\n  margin: 0 0 0.75rem 0;\n  font-weight: 700;\n  line-height: 1.4;\n}\n@media (max-width: 480px) {\n  .featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-title[_ngcontent-%COMP%] {\n    font-size: 1.15rem;\n  }\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-excerpt[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n  font-size: 0.95rem;\n  line-height: 1.6;\n  margin: 0 0 1rem 0;\n}\n@media (max-width: 480px) {\n  .featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-excerpt[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n  }\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 1rem;\n  border-top: 1px solid #e0e7ee;\n  font-size: 0.85rem;\n  color: #5a6c7d;\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-footer[_ngcontent-%COMP%]   .news-date[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.featured-news[_ngcontent-%COMP%]   .featured-card[_ngcontent-%COMP%]   .featured-content[_ngcontent-%COMP%]   .news-footer[_ngcontent-%COMP%]   .news-author[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #3b6fad;\n}\n.category-filter[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 1rem;\n  margin-bottom: 3rem;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .category-filter[_ngcontent-%COMP%] {\n    margin-bottom: 2rem;\n  }\n}\n.category-filter[_ngcontent-%COMP%]   .filter-btn[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  border: 2px solid #e0e7ee;\n  background: white;\n  color: #5a6c7d;\n  border-radius: 50px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .category-filter[_ngcontent-%COMP%]   .filter-btn[_ngcontent-%COMP%] {\n    padding: 0.6rem 1.2rem;\n    font-size: 0.9rem;\n  }\n}\n.category-filter[_ngcontent-%COMP%]   .filter-btn[_ngcontent-%COMP%]:hover {\n  border-color: #3b6fad;\n  color: #3b6fad;\n  transform: translateY(-2px);\n}\n.category-filter[_ngcontent-%COMP%]   .filter-btn.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-color: transparent;\n  box-shadow: 0 4px 15px rgba(59, 111, 173, 0.3);\n}\n.news-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 2rem;\n  margin-bottom: 3rem;\n}\n@media (max-width: 768px) {\n  .news-grid[_ngcontent-%COMP%] {\n    gap: 1.5rem;\n    margin-bottom: 2rem;\n  }\n}\n@media (max-width: 640px) {\n  .news-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n    margin-bottom: 1.5rem;\n  }\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 12px 30px rgba(59, 111, 173, 0.2);\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]:hover   .news-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.1);\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]:hover   .news-image[_ngcontent-%COMP%]   .image-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-image[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 200px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n}\n@media (max-width: 480px) {\n  .news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-image[_ngcontent-%COMP%] {\n    height: 160px;\n  }\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.5s ease;\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-image[_ngcontent-%COMP%]   .image-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(0, 0, 0, 0.8),\n      transparent);\n  padding: 1rem;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-image[_ngcontent-%COMP%]   .image-overlay[_ngcontent-%COMP%]   .read-more[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: 600;\n  font-size: 0.95rem;\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n@media (max-width: 480px) {\n  .news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%]   .news-meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n  gap: 0.5rem;\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%]   .news-meta[_ngcontent-%COMP%]   .news-date[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #5a6c7d;\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%]   .news-title[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #1a3a52;\n  margin: 0 0 0.75rem 0;\n  font-weight: 700;\n  line-height: 1.4;\n}\n@media (max-width: 480px) {\n  .news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%]   .news-title[_ngcontent-%COMP%] {\n    font-size: 1.05rem;\n  }\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%]   .news-excerpt[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n  font-size: 0.9rem;\n  line-height: 1.6;\n  margin: 0 0 1rem 0;\n}\n@media (max-width: 480px) {\n  .news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%]   .news-excerpt[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n  }\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%]   .news-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 1rem;\n  border-top: 1px solid #e0e7ee;\n  font-size: 0.85rem;\n  color: #5a6c7d;\n}\n.news-grid[_ngcontent-%COMP%]   .news-card[_ngcontent-%COMP%]   .news-content[_ngcontent-%COMP%]   .news-footer[_ngcontent-%COMP%]   .views[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #3b6fad;\n}\n.category-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.4rem 1rem;\n  border-radius: 20px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.category-badge.category-berita[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #2196f3 0%,\n      #1976d2 100%);\n  color: white;\n}\n.category-badge.category-pengumuman[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #ff9800 0%,\n      #f57c00 100%);\n  color: white;\n}\n.category-badge.category-event[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #9c27b0 0%,\n      #7b1fa2 100%);\n  color: white;\n}\n.category-badge.category-artikel[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #388e3c 100%);\n  color: white;\n}\n.category-badge.category-tips[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #e91e63 0%,\n      #c2185b 100%);\n  color: white;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 4rem 0;\n}\n@media (max-width: 768px) {\n  .empty-state[_ngcontent-%COMP%] {\n    padding: 2rem 0;\n  }\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 5rem;\n  margin-bottom: 1rem;\n}\n@media (max-width: 480px) {\n  .empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n    font-size: 3rem;\n  }\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #1a3a52;\n  font-size: 1.5rem;\n  margin: 0 0 0.5rem 0;\n}\n@media (max-width: 480px) {\n  .empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n  }\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n  font-size: 1rem;\n}\n@media (max-width: 480px) {\n  .empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n  }\n}\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n  margin-top: 3rem;\n}\n@media (max-width: 768px) {\n  .pagination[_ngcontent-%COMP%] {\n    margin-top: 2rem;\n    gap: 0.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .pagination[_ngcontent-%COMP%] {\n    gap: 0.5rem;\n    flex-wrap: wrap;\n  }\n}\n.pagination[_ngcontent-%COMP%]   .page-btn[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  border: 2px solid #3b6fad;\n  background: white;\n  color: #3b6fad;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .pagination[_ngcontent-%COMP%]   .page-btn[_ngcontent-%COMP%] {\n    padding: 0.6rem 1.2rem;\n    font-size: 0.9rem;\n  }\n}\n.pagination[_ngcontent-%COMP%]   .page-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #3b6fad;\n  color: white;\n  transform: translateY(-2px);\n}\n.pagination[_ngcontent-%COMP%]   .page-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n@media (max-width: 480px) {\n  .pagination[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%] {\n    gap: 0.25rem;\n    order: 3;\n    width: 100%;\n    justify-content: center;\n  }\n}\n.pagination[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .page-number[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 2px solid #e0e7ee;\n  background: white;\n  color: #5a6c7d;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .pagination[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .page-number[_ngcontent-%COMP%] {\n    width: 35px;\n    height: 35px;\n    font-size: 0.9rem;\n  }\n}\n.pagination[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .page-number[_ngcontent-%COMP%]:hover {\n  border-color: #3b6fad;\n  color: #3b6fad;\n}\n.pagination[_ngcontent-%COMP%]   .page-numbers[_ngcontent-%COMP%]   .page-number.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-color: transparent;\n}\n.news-modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.6);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 1rem;\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n@media (max-width: 768px) {\n  .news-modal-overlay[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    padding-top: 2rem;\n  }\n}\n@media (max-width: 480px) {\n  .news-modal-overlay[_ngcontent-%COMP%] {\n    padding: 0.5rem;\n  }\n}\n.news-modal[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  max-width: 900px;\n  width: 100%;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);\n  animation: _ngcontent-%COMP%_slideUp 0.3s ease;\n}\n@media (max-width: 768px) {\n  .news-modal[_ngcontent-%COMP%] {\n    max-height: 95vh;\n    border-radius: 16px;\n  }\n}\n@media (max-width: 480px) {\n  .news-modal[_ngcontent-%COMP%] {\n    max-height: 98vh;\n    border-radius: 12px;\n  }\n}\n.news-modal[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 8px;\n}\n.news-modal[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f1f1f1;\n}\n.news-modal[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  border-radius: 4px;\n}\n.news-modal[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #3b6fad;\n}\n.modal-header[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  display: flex;\n  justify-content: flex-end;\n  padding: 1.5rem;\n  background: white;\n  border-bottom: 1px solid #e0e7ee;\n  z-index: 10;\n}\n@media (max-width: 768px) {\n  .modal-header[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.modal-header[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%] {\n  background: #f8f9ff;\n  border: 2px solid #e0e7ee;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  cursor: pointer;\n  font-size: 1.5rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  color: #1a3a52;\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .modal-header[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%] {\n    width: 36px;\n    height: 36px;\n    font-size: 1.25rem;\n  }\n}\n.modal-header[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%]:hover {\n  background: #ef4444;\n  color: white;\n  border-color: #ef4444;\n  transform: rotate(90deg);\n}\n.modal-cover[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 400px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n}\n@media (max-width: 768px) {\n  .modal-cover[_ngcontent-%COMP%] {\n    height: 250px;\n  }\n}\n@media (max-width: 480px) {\n  .modal-cover[_ngcontent-%COMP%] {\n    height: 200px;\n  }\n}\n.modal-cover[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.modal-content[_ngcontent-%COMP%] {\n  padding: 3rem;\n  color: #1a3a52;\n}\n@media (max-width: 768px) {\n  .modal-content[_ngcontent-%COMP%] {\n    padding: 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .modal-content[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n}\n.modal-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n}\n@media (max-width: 480px) {\n  .modal-meta[_ngcontent-%COMP%] {\n    gap: 0.75rem;\n    margin-bottom: 1rem;\n  }\n}\n.modal-title[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #1a3a52;\n  margin: 1rem 0 1.5rem 0;\n  letter-spacing: -0.5px;\n}\n@media (max-width: 768px) {\n  .modal-title[_ngcontent-%COMP%] {\n    font-size: 1.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .modal-title[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n    margin: 0.75rem 0 1rem 0;\n  }\n}\n.modal-info[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2rem;\n  padding: 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(59, 111, 173, 0.05),\n      rgba(33, 150, 243, 0.05));\n  border-radius: 8px;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .modal-info[_ngcontent-%COMP%] {\n    gap: 1rem;\n    padding: 1rem;\n    font-size: 0.9rem;\n  }\n}\n@media (max-width: 480px) {\n  .modal-info[_ngcontent-%COMP%] {\n    gap: 0.75rem;\n    padding: 0.75rem;\n    font-size: 0.85rem;\n    margin-bottom: 1rem;\n  }\n}\n.modal-info[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-weight: 500;\n  color: #1a3a52;\n}\n.modal-info[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #3b6fad;\n  font-weight: 700;\n}\n.modal-excerpt[_ngcontent-%COMP%] {\n  margin: 2rem 0;\n  padding: 1.5rem;\n  background: #f8f9ff;\n  border-left: 5px solid #3b6fad;\n  border-radius: 8px;\n  font-style: italic;\n}\n@media (max-width: 768px) {\n  .modal-excerpt[_ngcontent-%COMP%] {\n    padding: 1rem;\n    margin: 1.5rem 0;\n  }\n}\n@media (max-width: 480px) {\n  .modal-excerpt[_ngcontent-%COMP%] {\n    padding: 0.75rem;\n    margin: 1rem 0;\n  }\n}\n.modal-excerpt[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  line-height: 1.7;\n  color: #5a6c7d;\n}\n@media (max-width: 480px) {\n  .modal-excerpt[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n    line-height: 1.6;\n  }\n}\n.modal-body[_ngcontent-%COMP%] {\n  margin: 2rem 0;\n  line-height: 1.9;\n}\n@media (max-width: 768px) {\n  .modal-body[_ngcontent-%COMP%] {\n    margin: 1.5rem 0;\n  }\n}\n@media (max-width: 480px) {\n  .modal-body[_ngcontent-%COMP%] {\n    margin: 1rem 0;\n  }\n}\n.modal-body[_ngcontent-%COMP%]   .content-paragraph[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  line-height: 1.9;\n  color: #2c3e50;\n  margin-bottom: 1.75rem;\n  text-align: justify;\n  letter-spacing: 0.3px;\n}\n@media (max-width: 768px) {\n  .modal-body[_ngcontent-%COMP%]   .content-paragraph[_ngcontent-%COMP%] {\n    font-size: 1rem;\n    text-align: left;\n    line-height: 1.8;\n  }\n}\n@media (max-width: 480px) {\n  .modal-body[_ngcontent-%COMP%]   .content-paragraph[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n    text-align: left;\n    line-height: 1.7;\n    margin-bottom: 1.25rem;\n  }\n}\n.modal-body[_ngcontent-%COMP%]   .content-paragraph[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.modal-tags[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  padding-top: 2rem;\n  border-top: 2px solid #e0e7ee;\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n  align-items: center;\n}\n@media (max-width: 768px) {\n  .modal-tags[_ngcontent-%COMP%] {\n    margin-top: 2rem;\n    padding-top: 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .modal-tags[_ngcontent-%COMP%] {\n    margin-top: 1.5rem;\n    padding-top: 1rem;\n    gap: 0.75rem;\n  }\n}\n.modal-tags[_ngcontent-%COMP%]   .tag-label[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #1a3a52;\n  font-size: 0.95rem;\n}\n@media (max-width: 480px) {\n  .modal-tags[_ngcontent-%COMP%]   .tag-label[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n  }\n}\n.modal-tags[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.5rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(59, 111, 173, 0.1),\n      rgba(33, 150, 243, 0.1));\n  color: #3b6fad;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  border: 1px solid rgba(59, 111, 173, 0.3);\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .modal-tags[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%] {\n    padding: 0.4rem 0.8rem;\n    font-size: 0.75rem;\n  }\n}\n.modal-tags[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%]:hover {\n  background: #3b6fad;\n  color: white;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(59, 111, 173, 0.3);\n}\n.modal-footer[_ngcontent-%COMP%] {\n  margin-top: 2rem;\n  padding-top: 2rem;\n  border-top: 2px solid #e0e7ee;\n}\n@media (max-width: 768px) {\n  .modal-footer[_ngcontent-%COMP%] {\n    margin-top: 1.5rem;\n    padding-top: 1.5rem;\n  }\n}\n.modal-footer[_ngcontent-%COMP%]   .footer-text[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  line-height: 1.7;\n  color: #5a6c7d;\n  text-align: center;\n  margin: 0;\n}\n@media (max-width: 480px) {\n  .modal-footer[_ngcontent-%COMP%]   .footer-text[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n    line-height: 1.6;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_slideInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%] {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n@media print {\n  .news-modal-overlay[_ngcontent-%COMP%] {\n    background: transparent;\n    position: static;\n    display: block;\n  }\n  .news-modal[_ngcontent-%COMP%] {\n    box-shadow: none;\n    max-height: none;\n  }\n  .modal-header[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .modal-body[_ngcontent-%COMP%] {\n    break-inside: avoid;\n  }\n  .category-filter[_ngcontent-%COMP%], \n   .pagination[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=news.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NewsComponent, [{
    type: Component,
    args: [{ selector: "app-news", standalone: true, imports: [CommonModule], template: `<section class="news-section">\r
  <div class="container">\r
    <!-- SECTION HEADER -->\r
    <div class="section-header">\r
      <div class="section-badge">\u{1F4F0} BERITA & ARTIKEL</div>\r
      <h2 class="section-title">Berita Terbaru Lafi</h2>\r
      <p class="section-description">\r
        Dapatkan informasi terkini tentang program, event, dan artikel menarik dari Lafi Swimming Academy\r
      </p>\r
    </div>\r
\r
    <!-- LOADING STATE -->\r
    <div *ngIf="isLoading()" class="loading-container">\r
      <div class="spinner"></div>\r
      <p>Memuat berita terbaru...</p>\r
    </div>\r
\r
    <!-- FEATURED NEWS SECTION -->\r
    <ng-container *ngIf="!isLoading() && featuredNews().length > 0">\r
      <div class="featured-news">\r
        <h3 class="featured-title">\u2B50 Berita Unggulan</h3>\r
        <div class="featured-grid">\r
          <div \r
            *ngFor="let news of featuredNews(); trackBy: trackByNewsId"\r
            class="featured-card"\r
            (click)="openNewsDetail(news)">\r
            <!-- Featured Image -->\r
            <div class="featured-image">\r
              <img \r
                [src]="getCoverImageUrl(news.coverImage)" \r
                [alt]="news.title"\r
                loading="lazy" />\r
              <span class="featured-badge">FEATURED</span>\r
            </div>\r
\r
            <!-- Featured Content -->\r
            <div class="featured-content">\r
              <!-- Meta Info -->\r
              <div class="news-meta">\r
                <span class="category-badge" [ngClass]="getCategoryClass(news.category)">\r
                  {{ news.category }}\r
                </span>\r
                <span class="reading-time">{{ getReadingTime(news.content) }}</span>\r
              </div>\r
\r
              <!-- Title -->\r
              <h3 class="news-title">{{ news.title }}</h3>\r
\r
              <!-- Excerpt -->\r
              <p class="news-excerpt">\r
                {{ truncateText(news.excerpt || news.content, 150) }}\r
              </p>\r
\r
              <!-- Footer -->\r
              <div class="news-footer">\r
                <span class="news-date">{{ formatDate(news.publishDate) }}</span>\r
                <span class="news-author">{{ news.author || 'Admin' }}</span>\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </ng-container>\r
\r
    <!-- CATEGORY FILTER -->\r
    <div *ngIf="!isLoading()" class="category-filter">\r
      <button \r
        *ngFor="let category of categories"\r
        class="filter-btn"\r
        [class.active]="selectedCategory() === category"\r
        (click)="filterByCategory(category)">\r
        {{ category }}\r
      </button>\r
    </div>\r
\r
    <!-- NEWS GRID -->\r
    <div *ngIf="!isLoading() && getPaginatedNews().length > 0" class="news-grid">\r
      <div \r
        *ngFor="let news of getPaginatedNews(); trackBy: trackByNewsId"\r
        class="news-card"\r
        (click)="openNewsDetail(news)">\r
        <!-- News Image -->\r
        <div class="news-image">\r
          <img \r
            [src]="getCoverImageUrl(news.coverImage)" \r
            [alt]="news.title"\r
            loading="lazy" />\r
          <div class="image-overlay">\r
            <span class="read-more">Baca Selengkapnya \u2192</span>\r
          </div>\r
        </div>\r
\r
        <!-- News Content -->\r
        <div class="news-content">\r
          <!-- Meta -->\r
          <div class="news-meta">\r
            <span class="category-badge" [ngClass]="getCategoryClass(news.category)">\r
              {{ news.category }}\r
            </span>\r
            <span class="news-date">{{ formatDate(news.publishDate) }}</span>\r
          </div>\r
\r
          <!-- Title -->\r
          <h3 class="news-title">{{ news.title }}</h3>\r
\r
          <!-- Excerpt -->\r
          <p class="news-excerpt">\r
            {{ truncateText(news.excerpt || news.content, 120) }}\r
          </p>\r
\r
          <!-- Footer -->\r
          <div class="news-footer">\r
            <span>{{ news.author || 'Admin' }}</span>\r
            <span class="views">\u{1F441}\uFE0F {{ news.views || 0 }} views</span>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <!-- EMPTY STATE -->\r
    <div *ngIf="!isLoading() && getPaginatedNews().length === 0" class="empty-state">\r
      <div class="empty-icon">\u{1F4ED}</div>\r
      <h3>Belum ada berita</h3>\r
      <p>Berita untuk kategori ini sedang dipersiapkan</p>\r
    </div>\r
\r
    <!-- PAGINATION -->\r
    <div *ngIf="!isLoading() && getTotalPages() > 1" class="pagination">\r
      <button \r
        class="page-btn"\r
        [disabled]="currentPage() === 1"\r
        (click)="changePage(currentPage() - 1)">\r
        \u2190 Sebelumnya\r
      </button>\r
\r
      <div class="page-numbers">\r
        <button \r
          *ngFor="let page of getPageNumbers()"\r
          class="page-number"\r
          [class.active]="currentPage() === page"\r
          (click)="changePage(page)">\r
          {{ page }}\r
        </button>\r
      </div>\r
\r
      <button \r
        class="page-btn"\r
        [disabled]="currentPage() === getTotalPages()"\r
        (click)="changePage(currentPage() + 1)">\r
        Selanjutnya \u2192\r
      </button>\r
    </div>\r
  </div>\r
</section>\r
\r
<!-- NEWS DETAIL MODAL -->\r
<ng-container *ngIf="showModal() && selectedNews() as news">\r
  <div class="news-modal-overlay" (click)="closeModal()">\r
    <div class="news-modal" (click)="$event.stopPropagation()">\r
      <!-- Modal Header -->\r
      <div class="modal-header">\r
        <button class="modal-close" (click)="closeModal()" aria-label="Close modal">\r
          \u2715\r
        </button>\r
      </div>\r
\r
      <!-- Modal Cover Image -->\r
      <div class="modal-cover">\r
        <img \r
          [src]="getCoverImageUrl(news.coverImage)" \r
          [alt]="news.title" />\r
      </div>\r
\r
      <!-- Modal Content -->\r
      <div class="modal-content">\r
        <!-- Modal Meta -->\r
        <div class="modal-meta">\r
          <span class="category-badge" [ngClass]="getCategoryClass(news.category)">\r
            {{ news.category }}\r
          </span>\r
          <span class="modal-date">{{ formatDate(news.publishDate) }}</span>\r
          <span class="reading-time">\u23F1\uFE0F {{ getReadingTime(news.content) }}</span>\r
          <span class="views">\u{1F441}\uFE0F {{ news.views || 0 }} views</span>\r
        </div>\r
\r
        <!-- Modal Title -->\r
        <h1 class="modal-title">{{ news.title }}</h1>\r
\r
        <!-- Modal Info Bar -->\r
        <div class="modal-info">\r
          <div class="info-item">\r
            <span>\u270D\uFE0F Penulis:</span>\r
            <strong>{{ news.author || 'Admin' }}</strong>\r
          </div>\r
          <div class="info-item">\r
            <span>\u{1F4C5} Dipublikasikan:</span>\r
            <strong>{{ formatDate(news.publishDate) }}</strong>\r
          </div>\r
          <div class="info-item">\r
            <span>\u23F1\uFE0F Waktu Baca:</span>\r
            <strong>{{ getReadingTime(news.content) }}</strong>\r
          </div>\r
        </div>\r
\r
        <!-- Modal Excerpt -->\r
        <div class="modal-excerpt">\r
          <p>{{ news.excerpt || news.content }}</p>\r
        </div>\r
\r
        <!-- Modal Body - Content Paragraf -->\r
        <div class="modal-body">\r
          <div \r
            *ngFor="let paragraph of getParagraphs(news.content)"\r
            class="content-paragraph">\r
            {{ paragraph }}\r
          </div>\r
        </div>\r
\r
        <!-- Modal Tags -->\r
        <div class="modal-tags" *ngIf="news.tags && news.tags.length > 0">\r
          <span class="tag-label">\u{1F3F7}\uFE0F Tags:</span>\r
          <button \r
            *ngFor="let tag of news.tags"\r
            class="tag">\r
            {{ tag }}\r
          </button>\r
        </div>\r
\r
        <!-- Modal Footer -->\r
        <div class="modal-footer">\r
          <p class="footer-text">\r
            Terima kasih telah membaca artikel ini. Jika Anda memiliki pertanyaan atau ingin informasi lebih lanjut, \r
            silakan hubungi kami melalui WhatsApp atau formulir kontak.\r
          </p>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
</ng-container>\r
`, styles: ['/* src/app/components/swimming/news/news.scss */\n.news-section {\n  padding: 100px 0;\n  background:\n    linear-gradient(\n      180deg,\n      #ffffff 0%,\n      #f8f9ff 100%);\n  position: relative;\n  overflow: hidden;\n}\n@media (max-width: 768px) {\n  .news-section {\n    padding: 60px 0;\n  }\n}\n@media (max-width: 480px) {\n  .news-section {\n    padding: 40px 0;\n  }\n}\n.news-section::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  right: -20%;\n  width: 600px;\n  height: 600px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(59, 111, 173, 0.05) 0%,\n      transparent 70%);\n  border-radius: 50%;\n  pointer-events: none;\n}\n@media (max-width: 768px) {\n  .news-section::before {\n    width: 400px;\n    height: 400px;\n  }\n}\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 2rem;\n  position: relative;\n  z-index: 1;\n}\n@media (max-width: 768px) {\n  .container {\n    padding: 0 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .container {\n    padding: 0 1rem;\n  }\n}\n.section-header {\n  text-align: center;\n  margin-bottom: 4rem;\n  animation: slideInUp 0.6s ease;\n}\n@media (max-width: 768px) {\n  .section-header {\n    margin-bottom: 3rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header {\n    margin-bottom: 2rem;\n  }\n}\n.section-header .section-badge {\n  display: inline-block;\n  padding: 0.5rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-radius: 50px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  margin-bottom: 1rem;\n  letter-spacing: 0.5px;\n}\n@media (max-width: 480px) {\n  .section-header .section-badge {\n    font-size: 0.8rem;\n    padding: 0.4rem 1.2rem;\n  }\n}\n.section-header .section-title {\n  font-size: 2.5rem;\n  color: #1a3a52;\n  margin: 0 0 1rem 0;\n  font-weight: 800;\n}\n@media (max-width: 768px) {\n  .section-header .section-title {\n    font-size: 2rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header .section-title {\n    font-size: 1.75rem;\n  }\n}\n.section-header .section-description {\n  font-size: 1.1rem;\n  color: #5a6c7d;\n  max-width: 600px;\n  margin: 0 auto;\n  line-height: 1.6;\n}\n@media (max-width: 768px) {\n  .section-header .section-description {\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .section-header .section-description {\n    font-size: 0.95rem;\n  }\n}\n.loading-container {\n  text-align: center;\n  padding: 4rem 0;\n}\n@media (max-width: 768px) {\n  .loading-container {\n    padding: 2rem 0;\n  }\n}\n.loading-container .spinner {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #f3f3f3;\n  border-top: 4px solid #3b6fad;\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n  margin: 0 auto 1rem;\n}\n.loading-container p {\n  color: #5a6c7d;\n  font-size: 1rem;\n}\n@keyframes spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.featured-news {\n  margin-bottom: 4rem;\n}\n@media (max-width: 768px) {\n  .featured-news {\n    margin-bottom: 3rem;\n  }\n}\n.featured-news .featured-title {\n  font-size: 1.5rem;\n  color: #1a3a52;\n  margin-bottom: 2rem;\n  font-weight: 700;\n}\n@media (max-width: 480px) {\n  .featured-news .featured-title {\n    font-size: 1.25rem;\n    margin-bottom: 1.5rem;\n  }\n}\n.featured-news .featured-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 2rem;\n}\n@media (max-width: 768px) {\n  .featured-news .featured-grid {\n    gap: 1.5rem;\n  }\n}\n@media (max-width: 640px) {\n  .featured-news .featured-grid {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n  }\n}\n.featured-news .featured-card {\n  background: white;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.featured-news .featured-card:hover {\n  transform: translateY(-10px);\n  box-shadow: 0 15px 40px rgba(59, 111, 173, 0.25);\n}\n.featured-news .featured-card:hover .featured-image img {\n  transform: scale(1.1);\n}\n.featured-news .featured-card .featured-image {\n  position: relative;\n  width: 100%;\n  height: 220px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n}\n@media (max-width: 480px) {\n  .featured-news .featured-card .featured-image {\n    height: 180px;\n  }\n}\n.featured-news .featured-card .featured-image img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.5s ease;\n}\n.featured-news .featured-card .featured-image .featured-badge {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  background: rgba(255, 107, 107, 0.9);\n  color: white;\n  padding: 0.4rem 1rem;\n  border-radius: 20px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.featured-news .featured-card .featured-content {\n  padding: 1.5rem;\n}\n@media (max-width: 480px) {\n  .featured-news .featured-card .featured-content {\n    padding: 1rem;\n  }\n}\n.featured-news .featured-card .featured-content .news-meta {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n}\n.featured-news .featured-card .featured-content .news-meta .reading-time {\n  font-size: 0.85rem;\n  color: #5a6c7d;\n}\n.featured-news .featured-card .featured-content .news-title {\n  font-size: 1.3rem;\n  color: #1a3a52;\n  margin: 0 0 0.75rem 0;\n  font-weight: 700;\n  line-height: 1.4;\n}\n@media (max-width: 480px) {\n  .featured-news .featured-card .featured-content .news-title {\n    font-size: 1.15rem;\n  }\n}\n.featured-news .featured-card .featured-content .news-excerpt {\n  color: #5a6c7d;\n  font-size: 0.95rem;\n  line-height: 1.6;\n  margin: 0 0 1rem 0;\n}\n@media (max-width: 480px) {\n  .featured-news .featured-card .featured-content .news-excerpt {\n    font-size: 0.9rem;\n  }\n}\n.featured-news .featured-card .featured-content .news-footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 1rem;\n  border-top: 1px solid #e0e7ee;\n  font-size: 0.85rem;\n  color: #5a6c7d;\n}\n.featured-news .featured-card .featured-content .news-footer .news-date {\n  font-weight: 500;\n}\n.featured-news .featured-card .featured-content .news-footer .news-author {\n  font-weight: 600;\n  color: #3b6fad;\n}\n.category-filter {\n  display: flex;\n  justify-content: center;\n  gap: 1rem;\n  margin-bottom: 3rem;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .category-filter {\n    margin-bottom: 2rem;\n  }\n}\n.category-filter .filter-btn {\n  padding: 0.75rem 1.5rem;\n  border: 2px solid #e0e7ee;\n  background: white;\n  color: #5a6c7d;\n  border-radius: 50px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .category-filter .filter-btn {\n    padding: 0.6rem 1.2rem;\n    font-size: 0.9rem;\n  }\n}\n.category-filter .filter-btn:hover {\n  border-color: #3b6fad;\n  color: #3b6fad;\n  transform: translateY(-2px);\n}\n.category-filter .filter-btn.active {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-color: transparent;\n  box-shadow: 0 4px 15px rgba(59, 111, 173, 0.3);\n}\n.news-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 2rem;\n  margin-bottom: 3rem;\n}\n@media (max-width: 768px) {\n  .news-grid {\n    gap: 1.5rem;\n    margin-bottom: 2rem;\n  }\n}\n@media (max-width: 640px) {\n  .news-grid {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n    margin-bottom: 1.5rem;\n  }\n}\n.news-grid .news-card {\n  background: white;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.news-grid .news-card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 12px 30px rgba(59, 111, 173, 0.2);\n}\n.news-grid .news-card:hover .news-image img {\n  transform: scale(1.1);\n}\n.news-grid .news-card:hover .news-image .image-overlay {\n  opacity: 1;\n}\n.news-grid .news-card .news-image {\n  position: relative;\n  width: 100%;\n  height: 200px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n}\n@media (max-width: 480px) {\n  .news-grid .news-card .news-image {\n    height: 160px;\n  }\n}\n.news-grid .news-card .news-image img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.5s ease;\n}\n.news-grid .news-card .news-image .image-overlay {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(0, 0, 0, 0.8),\n      transparent);\n  padding: 1rem;\n  opacity: 0;\n  transition: opacity 0.3s ease;\n}\n.news-grid .news-card .news-image .image-overlay .read-more {\n  color: white;\n  font-weight: 600;\n  font-size: 0.95rem;\n}\n.news-grid .news-card .news-content {\n  padding: 1.5rem;\n}\n@media (max-width: 480px) {\n  .news-grid .news-card .news-content {\n    padding: 1rem;\n  }\n}\n.news-grid .news-card .news-content .news-meta {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1rem;\n  gap: 0.5rem;\n}\n.news-grid .news-card .news-content .news-meta .news-date {\n  font-size: 0.85rem;\n  color: #5a6c7d;\n}\n.news-grid .news-card .news-content .news-title {\n  font-size: 1.2rem;\n  color: #1a3a52;\n  margin: 0 0 0.75rem 0;\n  font-weight: 700;\n  line-height: 1.4;\n}\n@media (max-width: 480px) {\n  .news-grid .news-card .news-content .news-title {\n    font-size: 1.05rem;\n  }\n}\n.news-grid .news-card .news-content .news-excerpt {\n  color: #5a6c7d;\n  font-size: 0.9rem;\n  line-height: 1.6;\n  margin: 0 0 1rem 0;\n}\n@media (max-width: 480px) {\n  .news-grid .news-card .news-content .news-excerpt {\n    font-size: 0.85rem;\n  }\n}\n.news-grid .news-card .news-content .news-footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 1rem;\n  border-top: 1px solid #e0e7ee;\n  font-size: 0.85rem;\n  color: #5a6c7d;\n}\n.news-grid .news-card .news-content .news-footer .views {\n  font-weight: 600;\n  color: #3b6fad;\n}\n.category-badge {\n  display: inline-block;\n  padding: 0.4rem 1rem;\n  border-radius: 20px;\n  font-size: 0.8rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.category-badge.category-berita {\n  background:\n    linear-gradient(\n      135deg,\n      #2196f3 0%,\n      #1976d2 100%);\n  color: white;\n}\n.category-badge.category-pengumuman {\n  background:\n    linear-gradient(\n      135deg,\n      #ff9800 0%,\n      #f57c00 100%);\n  color: white;\n}\n.category-badge.category-event {\n  background:\n    linear-gradient(\n      135deg,\n      #9c27b0 0%,\n      #7b1fa2 100%);\n  color: white;\n}\n.category-badge.category-artikel {\n  background:\n    linear-gradient(\n      135deg,\n      #4caf50 0%,\n      #388e3c 100%);\n  color: white;\n}\n.category-badge.category-tips {\n  background:\n    linear-gradient(\n      135deg,\n      #e91e63 0%,\n      #c2185b 100%);\n  color: white;\n}\n.empty-state {\n  text-align: center;\n  padding: 4rem 0;\n}\n@media (max-width: 768px) {\n  .empty-state {\n    padding: 2rem 0;\n  }\n}\n.empty-state .empty-icon {\n  font-size: 5rem;\n  margin-bottom: 1rem;\n}\n@media (max-width: 480px) {\n  .empty-state .empty-icon {\n    font-size: 3rem;\n  }\n}\n.empty-state h3 {\n  color: #1a3a52;\n  font-size: 1.5rem;\n  margin: 0 0 0.5rem 0;\n}\n@media (max-width: 480px) {\n  .empty-state h3 {\n    font-size: 1.25rem;\n  }\n}\n.empty-state p {\n  color: #5a6c7d;\n  font-size: 1rem;\n}\n@media (max-width: 480px) {\n  .empty-state p {\n    font-size: 0.95rem;\n  }\n}\n.pagination {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n  margin-top: 3rem;\n}\n@media (max-width: 768px) {\n  .pagination {\n    margin-top: 2rem;\n    gap: 0.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .pagination {\n    gap: 0.5rem;\n    flex-wrap: wrap;\n  }\n}\n.pagination .page-btn {\n  padding: 0.75rem 1.5rem;\n  border: 2px solid #3b6fad;\n  background: white;\n  color: #3b6fad;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .pagination .page-btn {\n    padding: 0.6rem 1.2rem;\n    font-size: 0.9rem;\n  }\n}\n.pagination .page-btn:hover:not(:disabled) {\n  background: #3b6fad;\n  color: white;\n  transform: translateY(-2px);\n}\n.pagination .page-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination .page-numbers {\n  display: flex;\n  gap: 0.5rem;\n}\n@media (max-width: 480px) {\n  .pagination .page-numbers {\n    gap: 0.25rem;\n    order: 3;\n    width: 100%;\n    justify-content: center;\n  }\n}\n.pagination .page-numbers .page-number {\n  width: 40px;\n  height: 40px;\n  border: 2px solid #e0e7ee;\n  background: white;\n  color: #5a6c7d;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .pagination .page-numbers .page-number {\n    width: 35px;\n    height: 35px;\n    font-size: 0.9rem;\n  }\n}\n.pagination .page-numbers .page-number:hover {\n  border-color: #3b6fad;\n  color: #3b6fad;\n}\n.pagination .page-numbers .page-number.active {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  color: white;\n  border-color: transparent;\n}\n.news-modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.6);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 1rem;\n  animation: fadeIn 0.3s ease;\n}\n@media (max-width: 768px) {\n  .news-modal-overlay {\n    align-items: flex-start;\n    padding-top: 2rem;\n  }\n}\n@media (max-width: 480px) {\n  .news-modal-overlay {\n    padding: 0.5rem;\n  }\n}\n.news-modal {\n  background: white;\n  border-radius: 16px;\n  max-width: 900px;\n  width: 100%;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);\n  animation: slideUp 0.3s ease;\n}\n@media (max-width: 768px) {\n  .news-modal {\n    max-height: 95vh;\n    border-radius: 16px;\n  }\n}\n@media (max-width: 480px) {\n  .news-modal {\n    max-height: 98vh;\n    border-radius: 12px;\n  }\n}\n.news-modal::-webkit-scrollbar {\n  width: 8px;\n}\n.news-modal::-webkit-scrollbar-track {\n  background: #f1f1f1;\n}\n.news-modal::-webkit-scrollbar-thumb {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad 0%,\n      #6199c4 100%);\n  border-radius: 4px;\n}\n.news-modal::-webkit-scrollbar-thumb:hover {\n  background: #3b6fad;\n}\n.modal-header {\n  position: sticky;\n  top: 0;\n  display: flex;\n  justify-content: flex-end;\n  padding: 1.5rem;\n  background: white;\n  border-bottom: 1px solid #e0e7ee;\n  z-index: 10;\n}\n@media (max-width: 768px) {\n  .modal-header {\n    padding: 1rem;\n  }\n}\n.modal-header .modal-close {\n  background: #f8f9ff;\n  border: 2px solid #e0e7ee;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  cursor: pointer;\n  font-size: 1.5rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  color: #1a3a52;\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .modal-header .modal-close {\n    width: 36px;\n    height: 36px;\n    font-size: 1.25rem;\n  }\n}\n.modal-header .modal-close:hover {\n  background: #ef4444;\n  color: white;\n  border-color: #ef4444;\n  transform: rotate(90deg);\n}\n.modal-cover {\n  width: 100%;\n  height: 400px;\n  overflow: hidden;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n}\n@media (max-width: 768px) {\n  .modal-cover {\n    height: 250px;\n  }\n}\n@media (max-width: 480px) {\n  .modal-cover {\n    height: 200px;\n  }\n}\n.modal-cover img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.modal-content {\n  padding: 3rem;\n  color: #1a3a52;\n}\n@media (max-width: 768px) {\n  .modal-content {\n    padding: 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .modal-content {\n    padding: 1rem;\n  }\n}\n.modal-meta {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n}\n@media (max-width: 480px) {\n  .modal-meta {\n    gap: 0.75rem;\n    margin-bottom: 1rem;\n  }\n}\n.modal-title {\n  font-size: 2.5rem;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #1a3a52;\n  margin: 1rem 0 1.5rem 0;\n  letter-spacing: -0.5px;\n}\n@media (max-width: 768px) {\n  .modal-title {\n    font-size: 1.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .modal-title {\n    font-size: 1.5rem;\n    margin: 0.75rem 0 1rem 0;\n  }\n}\n.modal-info {\n  display: flex;\n  gap: 2rem;\n  padding: 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(59, 111, 173, 0.05),\n      rgba(33, 150, 243, 0.05));\n  border-radius: 8px;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n@media (max-width: 768px) {\n  .modal-info {\n    gap: 1rem;\n    padding: 1rem;\n    font-size: 0.9rem;\n  }\n}\n@media (max-width: 480px) {\n  .modal-info {\n    gap: 0.75rem;\n    padding: 0.75rem;\n    font-size: 0.85rem;\n    margin-bottom: 1rem;\n  }\n}\n.modal-info .info-item {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-weight: 500;\n  color: #1a3a52;\n}\n.modal-info .info-item strong {\n  color: #3b6fad;\n  font-weight: 700;\n}\n.modal-excerpt {\n  margin: 2rem 0;\n  padding: 1.5rem;\n  background: #f8f9ff;\n  border-left: 5px solid #3b6fad;\n  border-radius: 8px;\n  font-style: italic;\n}\n@media (max-width: 768px) {\n  .modal-excerpt {\n    padding: 1rem;\n    margin: 1.5rem 0;\n  }\n}\n@media (max-width: 480px) {\n  .modal-excerpt {\n    padding: 0.75rem;\n    margin: 1rem 0;\n  }\n}\n.modal-excerpt p {\n  margin: 0;\n  font-size: 1rem;\n  line-height: 1.7;\n  color: #5a6c7d;\n}\n@media (max-width: 480px) {\n  .modal-excerpt p {\n    font-size: 0.95rem;\n    line-height: 1.6;\n  }\n}\n.modal-body {\n  margin: 2rem 0;\n  line-height: 1.9;\n}\n@media (max-width: 768px) {\n  .modal-body {\n    margin: 1.5rem 0;\n  }\n}\n@media (max-width: 480px) {\n  .modal-body {\n    margin: 1rem 0;\n  }\n}\n.modal-body .content-paragraph {\n  font-size: 1.05rem;\n  line-height: 1.9;\n  color: #2c3e50;\n  margin-bottom: 1.75rem;\n  text-align: justify;\n  letter-spacing: 0.3px;\n}\n@media (max-width: 768px) {\n  .modal-body .content-paragraph {\n    font-size: 1rem;\n    text-align: left;\n    line-height: 1.8;\n  }\n}\n@media (max-width: 480px) {\n  .modal-body .content-paragraph {\n    font-size: 0.95rem;\n    text-align: left;\n    line-height: 1.7;\n    margin-bottom: 1.25rem;\n  }\n}\n.modal-body .content-paragraph:last-child {\n  margin-bottom: 0;\n}\n.modal-tags {\n  margin-top: 3rem;\n  padding-top: 2rem;\n  border-top: 2px solid #e0e7ee;\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n  align-items: center;\n}\n@media (max-width: 768px) {\n  .modal-tags {\n    margin-top: 2rem;\n    padding-top: 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .modal-tags {\n    margin-top: 1.5rem;\n    padding-top: 1rem;\n    gap: 0.75rem;\n  }\n}\n.modal-tags .tag-label {\n  font-weight: 700;\n  color: #1a3a52;\n  font-size: 0.95rem;\n}\n@media (max-width: 480px) {\n  .modal-tags .tag-label {\n    font-size: 0.85rem;\n  }\n}\n.modal-tags .tag {\n  display: inline-block;\n  padding: 0.5rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(59, 111, 173, 0.1),\n      rgba(33, 150, 243, 0.1));\n  color: #3b6fad;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  border: 1px solid rgba(59, 111, 173, 0.3);\n  font-family: inherit;\n}\n@media (max-width: 480px) {\n  .modal-tags .tag {\n    padding: 0.4rem 0.8rem;\n    font-size: 0.75rem;\n  }\n}\n.modal-tags .tag:hover {\n  background: #3b6fad;\n  color: white;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(59, 111, 173, 0.3);\n}\n.modal-footer {\n  margin-top: 2rem;\n  padding-top: 2rem;\n  border-top: 2px solid #e0e7ee;\n}\n@media (max-width: 768px) {\n  .modal-footer {\n    margin-top: 1.5rem;\n    padding-top: 1.5rem;\n  }\n}\n.modal-footer .footer-text {\n  font-size: 0.95rem;\n  line-height: 1.7;\n  color: #5a6c7d;\n  text-align: center;\n  margin: 0;\n}\n@media (max-width: 480px) {\n  .modal-footer .footer-text {\n    font-size: 0.9rem;\n    line-height: 1.6;\n  }\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes slideInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  * {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n@media print {\n  .news-modal-overlay {\n    background: transparent;\n    position: static;\n    display: block;\n  }\n  .news-modal {\n    box-shadow: none;\n    max-height: none;\n  }\n  .modal-header {\n    display: none;\n  }\n  .modal-body {\n    break-inside: avoid;\n  }\n  .category-filter,\n  .pagination {\n    display: none;\n  }\n}\n/*# sourceMappingURL=news.css.map */\n'] }]
  }], () => [{ type: NewsService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NewsComponent, { className: "NewsComponent", filePath: "src/app/components/swimming/news/news.ts", lineNumber: 16 });
})();

// src/app/pages/home/home.ts
var Home = class _Home {
  static \u0275fac = function Home_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Home)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Home, selectors: [["app-home"]], decls: 6, vars: 0, consts: [["id", "home"], ["id", "about"], ["id", "pricing"], ["id", "coaches"], ["id", "gallery"], ["id", "news"]], template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-hero", 0)(1, "app-about", 1)(2, "app-pricing", 2)(3, "app-coaches", 3)(4, "app-gallery", 4)(5, "app-news", 5);
    }
  }, dependencies: [
    CommonModule,
    Hero,
    About,
    Pricing,
    Coaches,
    NewsComponent,
    Gallery
  ], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=home.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Home, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [
      CommonModule,
      Hero,
      About,
      Pricing,
      Coaches,
      NewsComponent,
      Gallery
    ], template: '<!-- Hero Section -->\r\n<app-hero id="home"></app-hero>\r\n\r\n<!-- About Section -->\r\n<app-about id="about"></app-about>\r\n\r\n<!-- Programs Section -->\r\n\r\n<!-- Pricing Section -->\r\n<app-pricing id="pricing"></app-pricing>\r\n\r\n<!-- Coaches Section -->\r\n<app-coaches id="coaches"></app-coaches>\r\n\r\n<!-- Gallery Section (Optional) -->\r\n<app-gallery id="gallery"></app-gallery>\r\n\r\n<app-news id="news"></app-news>\r\n', styles: ["/* src/app/pages/home/home.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n/*# sourceMappingURL=home.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Home, { className: "Home", filePath: "src/app/pages/home/home.ts", lineNumber: 26 });
})();
export {
  Home
};
//# sourceMappingURL=home-WVDV3OPO.mjs.map
