import './polyfills.server.mjs';
import {
  ClassProgramService
} from "./chunk-3IWVWB3Y.mjs";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-E5WNUUJD.mjs";
import "./chunk-KQ3QWXIY.mjs";
import {
  CommonModule,
  Component,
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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-V2PHJVWZ.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// src/app/pages/sidebar/class-configuration/class-configuration.ts
var _forTrack0 = ($index, $item) => $item._id;
var _forTrack1 = ($index, $item) => $item._id || $item.name;
function ClassConfiguration_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2705 ", ctx_r0.successMessage());
  }
}
function ClassConfiguration_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u274C ", ctx_r0.errorMessage());
  }
}
function ClassConfiguration_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 18);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Memuat konfigurasi kelas...");
    \u0275\u0275elementEnd()();
  }
}
function ClassConfiguration_Conditional_48_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cls_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cls_r3.badge);
  }
}
function ClassConfiguration_Conditional_48_For_2_For_55_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", cat_r5.ageRange, ")");
  }
}
function ClassConfiguration_Conditional_48_For_2_For_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_48_For_2_For_55_Template_button_click_0_listener() {
      const cat_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const cls_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleCategory(cls_r3, cat_r5));
    });
    \u0275\u0275elementStart(1, "span", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, ClassConfiguration_Conditional_48_For_2_For_55_Conditional_5_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r5 = ctx.$implicit;
    const cls_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", cat_r5.isActive !== false)("inactive", cat_r5.isActive === false);
    \u0275\u0275property("disabled", !cls_r3.isActive || ctx_r0.isToggling(cls_r3._id, "cat:" + cat_r5._id))("title", cat_r5.isActive !== false ? "Klik untuk mematikan kategori ini" : "Klik untuk mengaktifkan kategori ini");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r5.isActive !== false ? "\u2713" : "\u2715");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r5.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(cat_r5.ageRange ? 5 : -1);
  }
}
function ClassConfiguration_Conditional_48_For_2_ForEmpty_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1, "Belum ada sub-kategori");
    \u0275\u0275elementEnd();
  }
}
function ClassConfiguration_Conditional_48_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21)(2, "div", 22)(3, "div", 23);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "div", 24)(7, "h3");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 25);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, ClassConfiguration_Conditional_48_For_2_Conditional_11_Template, 2, 1, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 27)(13, "code", 28);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 29);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 30);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(19, "label", 31)(20, "input", 32);
    \u0275\u0275listener("change", function ClassConfiguration_Conditional_48_For_2_Template_input_change_20_listener() {
      const cls_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleField(cls_r3, "isActive"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "span", 33);
    \u0275\u0275elementStart(22, "span", 34);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 35)(25, "p", 36);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 37)(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 38)(33, "label", 39)(34, "input", 32);
    \u0275\u0275listener("change", function ClassConfiguration_Conditional_48_For_2_Template_input_change_34_listener() {
      const cls_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleField(cls_r3, "showOnHome"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36, "\u{1F3E0} Tampil di Home");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "label", 39)(38, "input", 32);
    \u0275\u0275listener("change", function ClassConfiguration_Conditional_48_For_2_Template_input_change_38_listener() {
      const cls_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleField(cls_r3, "showOnRegistration"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "span");
    \u0275\u0275text(40, "\u{1F4DD} Tampil di Pendaftaran");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "label", 39)(42, "input", 32);
    \u0275\u0275listener("change", function ClassConfiguration_Conditional_48_For_2_Template_input_change_42_listener() {
      const cls_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleField(cls_r3, "comingSoon"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "span");
    \u0275\u0275text(44, "\u23F3 Segera Hadir");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "label", 39)(46, "input", 32);
    \u0275\u0275listener("change", function ClassConfiguration_Conditional_48_For_2_Template_input_change_46_listener() {
      const cls_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleField(cls_r3, "featured"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span");
    \u0275\u0275text(48, "\u2B50 Unggulan");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 40)(50, "div", 41)(51, "span");
    \u0275\u0275text(52, "Sub-Kategori (klik untuk ON/OFF):");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 42);
    \u0275\u0275repeaterCreate(54, ClassConfiguration_Conditional_48_For_2_For_55_Template, 6, 9, "button", 43, _forTrack1, false, ClassConfiguration_Conditional_48_For_2_ForEmpty_56_Template, 2, 0, "span", 44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(57, "div", 45)(58, "button", 46);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_48_For_2_Template_button_click_58_listener() {
      const cls_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEditModal(cls_r3));
    });
    \u0275\u0275text(59, " \u270F\uFE0F Edit Detail & Kategori ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "button", 47);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_48_For_2_Template_button_click_60_listener() {
      const cls_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openDeleteModal(cls_r3));
    });
    \u0275\u0275text(61, " \u{1F5D1}\uFE0F Hapus ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cls_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("inactive-card", !cls_r3.isActive);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(cls_r3.icon || "\u{1F3CA}");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(cls_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", cls_r3.displayOrder);
    \u0275\u0275advance();
    \u0275\u0275conditional(cls_r3.badge ? 11 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cls_r3.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.getScheduleModeLabel(cls_r3.scheduleMode));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u{1F465} ", cls_r3.studentCount || 0, " siswa");
    \u0275\u0275advance();
    \u0275\u0275property("title", cls_r3.isActive ? "Nonaktifkan seluruh kelas" : "Aktifkan kelas");
    \u0275\u0275advance();
    \u0275\u0275property("checked", cls_r3.isActive)("disabled", ctx_r0.isToggling(cls_r3._id, "isActive"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", cls_r3.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cls_r3.isActive ? "ON" : "OFF", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cls_r3.description || "Belum ada deskripsi.");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u{1F464} ", cls_r3.participants || cls_r3.categoryLabel || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u23F1\uFE0F ", cls_r3.duration || "60 menit");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("disabled", !cls_r3.isActive);
    \u0275\u0275advance();
    \u0275\u0275property("checked", cls_r3.showOnHome)("disabled", !cls_r3.isActive || ctx_r0.isToggling(cls_r3._id, "showOnHome"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("disabled", !cls_r3.isActive);
    \u0275\u0275advance();
    \u0275\u0275property("checked", cls_r3.showOnRegistration)("disabled", !cls_r3.isActive || ctx_r0.isToggling(cls_r3._id, "showOnRegistration"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("disabled", !cls_r3.isActive);
    \u0275\u0275advance();
    \u0275\u0275property("checked", cls_r3.comingSoon)("disabled", !cls_r3.isActive || ctx_r0.isToggling(cls_r3._id, "comingSoon"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("disabled", !cls_r3.isActive);
    \u0275\u0275advance();
    \u0275\u0275property("checked", cls_r3.featured)("disabled", !cls_r3.isActive || ctx_r0.isToggling(cls_r3._id, "featured"));
    \u0275\u0275advance(8);
    \u0275\u0275repeater(cls_r3.categories);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", (cls_r3.studentCount || 0) > 0)("title", (cls_r3.studentCount || 0) > 0 ? "Tidak bisa dihapus karena masih dipakai siswa. Gunakan toggle OFF." : "Hapus kelas ini");
  }
}
function ClassConfiguration_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275repeaterCreate(1, ClassConfiguration_Conditional_48_For_2_Template, 62, 37, "div", 19, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.classes());
  }
}
function ClassConfiguration_Conditional_49_For_88_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 83)(1, "div", 84)(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 85)(5, "label", 86)(6, "input", 74);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_For_88_Template_input_ngModelChange_6_listener($event) {
      const cat_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(cat_r8.isActive, $event) || (cat_r8.isActive = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 87);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_49_For_88_Template_button_click_9_listener() {
      const \u0275$index_365_r9 = \u0275\u0275restoreView(_r7).$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.removeCategoryRow(\u0275$index_365_r9));
    });
    \u0275\u0275text(10, "\u{1F5D1}\uFE0F Hapus");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 88)(12, "div", 57)(13, "label");
    \u0275\u0275text(14, "Nama Sub-Kategori *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 89);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_For_88_Template_input_ngModelChange_15_listener($event) {
      const cat_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(cat_r8.name, $event) || (cat_r8.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 57)(17, "label");
    \u0275\u0275text(18, "Rentang Usia");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 90);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_For_88_Template_input_ngModelChange_19_listener($event) {
      const cat_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(cat_r8.ageRange, $event) || (cat_r8.ageRange = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 57)(21, "label");
    \u0275\u0275text(22, "Durasi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 67);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_For_88_Template_input_ngModelChange_23_listener($event) {
      const cat_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(cat_r8.duration, $event) || (cat_r8.duration = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 71)(25, "label");
    \u0275\u0275text(26, "Deskripsi Sub-Kategori (untuk Modal Info di Home)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "textarea", 91);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_For_88_Template_textarea_ngModelChange_27_listener($event) {
      const cat_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(cat_r8.description, $event) || (cat_r8.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 71)(29, "label");
    \u0275\u0275text(30, "Manfaat / Benefits ");
    \u0275\u0275elementStart(31, "small");
    \u0275\u0275text(32, "(pisahkan dengan baris baru / Enter)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "textarea", 92);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_For_88_Template_textarea_ngModelChange_33_listener($event) {
      const cat_r8 = \u0275\u0275restoreView(_r7).$implicit;
      \u0275\u0275twoWayBindingSet(cat_r8.benefitsText, $event) || (cat_r8.benefitsText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cat_r8 = ctx.$implicit;
    const \u0275$index_365_r9 = ctx.$index;
    \u0275\u0275classProp("cat-off", !cat_r8.isActive);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Sub-Kategori #", \u0275$index_365_r9 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", cat_r8.isActive);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r8.isActive ? "Aktif (ON)" : "Nonaktif (OFF)");
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", cat_r8.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", cat_r8.ageRange);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", cat_r8.duration);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", cat_r8.description);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", cat_r8.benefitsText);
  }
}
function ClassConfiguration_Conditional_49_ForEmpty_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275text(1, 'Belum ada sub-kategori. Klik "Tambah Sub-Kategori" untuk menambahkan.');
    \u0275\u0275elementEnd();
  }
}
function ClassConfiguration_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_49_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeModal());
    });
    \u0275\u0275elementStart(1, "div", 51);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_49_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 52)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 53);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_49_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeModal());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 54)(8, "div", 55)(9, "h3");
    \u0275\u0275text(10, "\u{1F4CB} Informasi Utama Kelas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 56)(12, "div", 57)(13, "label");
    \u0275\u0275text(14, "Nama Kelas *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.name, $event) || (ctx_r0.form.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function ClassConfiguration_Conditional_49_Template_input_input_15_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onNameInput());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 57)(17, "label");
    \u0275\u0275text(18, "Code / Slug * ");
    \u0275\u0275elementStart(19, "small");
    \u0275\u0275text(20, "(unik, dipakai di database)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.code, $event) || (ctx_r0.form.code = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 57)(23, "label");
    \u0275\u0275text(24, "Icon (Emoji)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 60);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.icon, $event) || (ctx_r0.form.icon = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 57)(27, "label");
    \u0275\u0275text(28, "Mode Penjadwalan *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "select", 61);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_select_ngModelChange_29_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.scheduleMode, $event) || (ctx_r0.form.scheduleMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(30, "option", 62);
    \u0275\u0275text(31, "Private (1 Pelatih : 1 Siswa)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "option", 63);
    \u0275\u0275text(33, "Semi Private (Multi Siswa / Pelatih)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "option", 64);
    \u0275\u0275text(35, "Group Class (Kelompok)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 57)(37, "label");
    \u0275\u0275text(38, "Label Kategori Singkat (Home Card)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "input", 65);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.categoryLabel, $event) || (ctx_r0.form.categoryLabel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 57)(41, "label");
    \u0275\u0275text(42, "Keterangan Peserta");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "input", 66);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.participants, $event) || (ctx_r0.form.participants = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 57)(45, "label");
    \u0275\u0275text(46, "Durasi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "input", 67);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_47_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.duration, $event) || (ctx_r0.form.duration = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 57)(49, "label");
    \u0275\u0275text(50, "Urutan Tampil");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "input", 68);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_51_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.displayOrder, $event) || (ctx_r0.form.displayOrder = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 57)(53, "label");
    \u0275\u0275text(54, "Badge (Opsional)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "input", 69);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_55_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.badge, $event) || (ctx_r0.form.badge = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 57)(57, "label");
    \u0275\u0275text(58, "Sub-Teks Highlight (Home Card)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "input", 70);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_59_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.highlightSubtext, $event) || (ctx_r0.form.highlightSubtext = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(60, "div", 71)(61, "label");
    \u0275\u0275text(62, "Deskripsi Program");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "textarea", 72);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_textarea_ngModelChange_63_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.description, $event) || (ctx_r0.form.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(64, "div", 73)(65, "label")(66, "input", 74);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_66_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.isActive, $event) || (ctx_r0.form.isActive = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(67, " Aktif (Master ON)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "label")(69, "input", 74);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_69_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.showOnHome, $event) || (ctx_r0.form.showOnHome = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(70, " Tampil di Home Profile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "label")(72, "input", 74);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_72_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.showOnRegistration, $event) || (ctx_r0.form.showOnRegistration = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(73, " Tampil di Pendaftaran");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "label")(75, "input", 74);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_75_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.comingSoon, $event) || (ctx_r0.form.comingSoon = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(76, " Segera Hadir (Coming Soon)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "label")(78, "input", 74);
    \u0275\u0275twoWayListener("ngModelChange", function ClassConfiguration_Conditional_49_Template_input_ngModelChange_78_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.form.featured, $event) || (ctx_r0.form.featured = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(79, " Kartu Unggulan (Featured)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(80, "div", 55)(81, "div", 75)(82, "h3");
    \u0275\u0275text(83, "\u{1F3F7}\uFE0F Daftar Sub-Kategori / Level");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "button", 76);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_49_Template_button_click_84_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.addCategoryRow());
    });
    \u0275\u0275text(85, "\u2795 Tambah Sub-Kategori");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(86, "div", 77);
    \u0275\u0275repeaterCreate(87, ClassConfiguration_Conditional_49_For_88_Template, 34, 10, "div", 78, \u0275\u0275repeaterTrackByIndex, false, ClassConfiguration_Conditional_49_ForEmpty_89_Template, 2, 0, "div", 79);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(90, "div", 80)(91, "button", 81);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_49_Template_button_click_91_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeModal());
    });
    \u0275\u0275text(92, "Batal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "button", 82);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_49_Template_button_click_93_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveClass());
    });
    \u0275\u0275text(94);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.isEditMode() ? "\u270F\uFE0F Edit Kelas: " + ctx_r0.form.name : "\u2795 Tambah Kelas Baru");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.isSaving());
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.name);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("readonly", ctx_r0.isEditMode());
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.code);
    \u0275\u0275property("readonly", ctx_r0.isEditMode());
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.icon);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.scheduleMode);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.categoryLabel);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.participants);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.duration);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.displayOrder);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.badge);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.highlightSubtext);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.description);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.isActive);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.showOnHome);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.showOnRegistration);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.comingSoon);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.form.featured);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r0.form.categories);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.isSaving());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isSaving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.isSaving() ? "\u23F3 Menyimpan..." : "\u{1F4BE} Simpan Konfigurasi", " ");
  }
}
function ClassConfiguration_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_50_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDeleteModal());
    });
    \u0275\u0275elementStart(1, "div", 93);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_50_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 52)(3, "h2");
    \u0275\u0275text(4, "\u{1F5D1}\uFE0F Hapus Kelas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 53);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_50_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDeleteModal());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 54)(8, "p");
    \u0275\u0275text(9, "Apakah Anda yakin ingin menghapus kelas ");
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, "?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 94);
    \u0275\u0275text(14, "Tindakan ini permanen. Jika hanya ingin menyembunyikan sementara, cukup matikan toggle ");
    \u0275\u0275elementStart(15, "strong");
    \u0275\u0275text(16, "OFF");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17, ".");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 80)(19, "button", 81);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_50_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeDeleteModal());
    });
    \u0275\u0275text(20, "Batal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 95);
    \u0275\u0275listener("click", function ClassConfiguration_Conditional_50_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirmDelete());
    });
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r0.isSaving());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r0.deletingClass()) == null ? null : tmp_2_0.name);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r0.isSaving());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isSaving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.isSaving() ? "Menghapus..." : "Ya, Hapus", " ");
  }
}
var ClassConfiguration = class _ClassConfiguration {
  classService = inject(ClassProgramService);
  classes = signal([], ...ngDevMode ? [{ debugName: "classes" }] : []);
  isLoading = signal(false, ...ngDevMode ? [{ debugName: "isLoading" }] : []);
  isSaving = signal(false, ...ngDevMode ? [{ debugName: "isSaving" }] : []);
  togglingKey = signal(null, ...ngDevMode ? [{ debugName: "togglingKey" }] : []);
  // Toast / Alert feedback
  successMessage = signal("", ...ngDevMode ? [{ debugName: "successMessage" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  // Modal state
  showModal = signal(false, ...ngDevMode ? [{ debugName: "showModal" }] : []);
  isEditMode = signal(false, ...ngDevMode ? [{ debugName: "isEditMode" }] : []);
  form = this.createEmptyForm();
  // Delete confirmation modal
  showDeleteModal = signal(false, ...ngDevMode ? [{ debugName: "showDeleteModal" }] : []);
  deletingClass = signal(null, ...ngDevMode ? [{ debugName: "deletingClass" }] : []);
  // Stats
  totalClasses = computed(() => this.classes().length, ...ngDevMode ? [{ debugName: "totalClasses" }] : []);
  activeClassesCount = computed(() => this.classes().filter((c) => c.isActive).length, ...ngDevMode ? [{ debugName: "activeClassesCount" }] : []);
  inactiveClassesCount = computed(() => this.classes().filter((c) => !c.isActive).length, ...ngDevMode ? [{ debugName: "inactiveClassesCount" }] : []);
  activeCategoriesCount = computed(() => this.classes().reduce((sum, c) => sum + (c.isActive ? (c.categories || []).filter((cat) => cat.isActive !== false).length : 0), 0), ...ngDevMode ? [{ debugName: "activeCategoriesCount" }] : []);
  ngOnInit() {
    this.loadClasses();
  }
  loadClasses() {
    this.isLoading.set(true);
    this.classService.getAdminClasses().subscribe({
      next: (list) => {
        this.classes.set(list);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error("\u274C Error loading classes:", err);
        this.showError(err.error?.message || "Gagal memuat daftar kelas");
        this.isLoading.set(false);
      }
    });
  }
  // ==================== QUICK TOGGLES ====================
  toggleField(cls, field) {
    if (!cls._id)
      return;
    const key = `${cls._id}:${field}`;
    if (this.togglingKey() === key)
      return;
    this.togglingKey.set(key);
    const nextValue = !cls[field];
    this.classService.toggleClassField(cls._id, field, nextValue).subscribe({
      next: (res) => {
        this.classes.update((list) => list.map((item) => item._id === cls._id ? __spreadProps(__spreadValues(__spreadValues({}, item), res.data), { studentCount: item.studentCount }) : item));
        this.showSuccess(res.message || "Pengaturan kelas diperbarui");
        this.togglingKey.set(null);
      },
      error: (err) => {
        this.showError(err.error?.message || "Gagal mengubah pengaturan");
        this.togglingKey.set(null);
      }
    });
  }
  toggleCategory(cls, cat) {
    if (!cls._id || !cat._id)
      return;
    const key = `${cls._id}:cat:${cat._id}`;
    if (this.togglingKey() === key)
      return;
    this.togglingKey.set(key);
    const nextValue = !cat.isActive;
    this.classService.toggleCategory(cls._id, cat._id, nextValue).subscribe({
      next: (res) => {
        this.classes.update((list) => list.map((item) => item._id === cls._id ? __spreadProps(__spreadValues(__spreadValues({}, item), res.data), { studentCount: item.studentCount }) : item));
        this.showSuccess(res.message || "Status sub-kategori diperbarui");
        this.togglingKey.set(null);
      },
      error: (err) => {
        this.showError(err.error?.message || "Gagal mengubah status sub-kategori");
        this.togglingKey.set(null);
      }
    });
  }
  isToggling(clsId, suffix) {
    if (!clsId)
      return false;
    return this.togglingKey() === `${clsId}:${suffix}`;
  }
  // ==================== ADD / EDIT MODAL ====================
  openCreateModal() {
    const maxOrder = this.classes().reduce((max, c) => Math.max(max, c.displayOrder || 0), 0);
    this.form = this.createEmptyForm(maxOrder + 1);
    this.isEditMode.set(false);
    this.showModal.set(true);
  }
  openEditModal(cls) {
    this.form = {
      _id: cls._id,
      code: cls.code,
      name: cls.name,
      icon: cls.icon || "\u{1F3CA}",
      categoryLabel: cls.categoryLabel || "",
      participants: cls.participants || "",
      duration: cls.duration || "60 menit",
      description: cls.description || "",
      highlightSubtext: cls.highlightSubtext || "\u{1F4DE} Hubungi untuk harga spesial",
      badge: cls.badge || "",
      featured: Boolean(cls.featured),
      comingSoon: Boolean(cls.comingSoon),
      scheduleMode: cls.scheduleMode || "private",
      displayOrder: cls.displayOrder ?? 1,
      isActive: cls.isActive !== false,
      showOnHome: cls.showOnHome !== false,
      showOnRegistration: cls.showOnRegistration !== false,
      categories: (cls.categories || []).map((cat) => ({
        _id: cat._id,
        name: cat.name,
        isActive: cat.isActive !== false,
        description: cat.description || "",
        ageRange: cat.ageRange || "",
        duration: cat.duration || cls.duration || "60 menit",
        benefitsText: (cat.benefits || []).join("\n")
      }))
    };
    this.isEditMode.set(true);
    this.showModal.set(true);
  }
  closeModal() {
    if (this.isSaving())
      return;
    this.showModal.set(false);
  }
  onNameInput() {
    if (!this.isEditMode() && this.form.name) {
      this.form.code = this.form.name.replace(/[^a-zA-Z0-9\s]/g, "").trim().split(/\s+/).map((word, idx) => idx === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join("");
    }
  }
  addCategoryRow() {
    this.form.categories.push({
      name: "",
      isActive: true,
      description: "",
      ageRange: "",
      duration: this.form.duration || "60 menit",
      benefitsText: ""
    });
  }
  removeCategoryRow(index) {
    this.form.categories.splice(index, 1);
  }
  saveClass() {
    if (!this.form.name.trim()) {
      this.showError("Nama kelas wajib diisi");
      return;
    }
    if (!this.isEditMode() && !this.form.code.trim()) {
      this.showError("Code kelas wajib diisi");
      return;
    }
    const categories = this.form.categories.filter((c) => c.name.trim()).map((c) => __spreadProps(__spreadValues({}, c._id ? { _id: c._id } : {}), {
      name: c.name.trim(),
      isActive: c.isActive,
      description: c.description.trim(),
      ageRange: c.ageRange.trim(),
      duration: c.duration.trim() || this.form.duration || "60 menit",
      benefits: c.benefitsText.split("\n").map((line) => line.trim()).filter(Boolean)
    }));
    const payload = {
      code: this.form.code.trim(),
      name: this.form.name.trim(),
      icon: this.form.icon.trim() || "\u{1F3CA}",
      categoryLabel: this.form.categoryLabel.trim(),
      participants: this.form.participants.trim(),
      duration: this.form.duration.trim() || "60 menit",
      description: this.form.description.trim(),
      highlightSubtext: this.form.highlightSubtext.trim() || "\u{1F4DE} Hubungi untuk harga spesial",
      badge: this.form.badge.trim(),
      featured: this.form.featured,
      comingSoon: this.form.comingSoon,
      scheduleMode: this.form.scheduleMode,
      displayOrder: Number(this.form.displayOrder) || 1,
      isActive: this.form.isActive,
      showOnHome: this.form.showOnHome,
      showOnRegistration: this.form.showOnRegistration,
      categories
    };
    this.isSaving.set(true);
    const request$ = this.isEditMode() && this.form._id ? this.classService.updateClass(this.form._id, payload) : this.classService.createClass(payload);
    request$.subscribe({
      next: (res) => {
        this.isSaving.set(false);
        this.showModal.set(false);
        this.showSuccess(res.message || "Konfigurasi kelas berhasil disimpan");
        this.loadClasses();
      },
      error: (err) => {
        this.isSaving.set(false);
        this.showError(err.error?.message || "Gagal menyimpan kelas");
      }
    });
  }
  // ==================== DELETE ====================
  openDeleteModal(cls) {
    this.deletingClass.set(cls);
    this.showDeleteModal.set(true);
  }
  closeDeleteModal() {
    if (this.isSaving())
      return;
    this.showDeleteModal.set(false);
    this.deletingClass.set(null);
  }
  confirmDelete() {
    const target = this.deletingClass();
    if (!target?._id)
      return;
    this.isSaving.set(true);
    this.classService.deleteClass(target._id).subscribe({
      next: (res) => {
        this.isSaving.set(false);
        this.showDeleteModal.set(false);
        this.deletingClass.set(null);
        this.showSuccess(res.message || "Kelas berhasil dihapus");
        this.loadClasses();
      },
      error: (err) => {
        this.isSaving.set(false);
        this.showDeleteModal.set(false);
        this.deletingClass.set(null);
        this.showError(err.error?.message || "Gagal menghapus kelas");
      }
    });
  }
  // ==================== HELPERS ====================
  getScheduleModeLabel(mode) {
    if (mode === "private")
      return "Mode: Private (1-on-1)";
    if (mode === "semiPrivate")
      return "Mode: Semi Private";
    return "Mode: Group";
  }
  createEmptyForm(order = 1) {
    return {
      code: "",
      name: "",
      icon: "\u{1F3CA}",
      categoryLabel: "",
      participants: "",
      duration: "60 menit",
      description: "",
      highlightSubtext: "\u{1F4DE} Hubungi untuk harga spesial",
      badge: "",
      featured: false,
      comingSoon: false,
      scheduleMode: "private",
      displayOrder: order,
      isActive: true,
      showOnHome: true,
      showOnRegistration: true,
      categories: [
        {
          name: "Beginner",
          isActive: true,
          description: "",
          ageRange: "6-15 Tahun",
          duration: "60 menit",
          benefitsText: ""
        }
      ]
    };
  }
  showSuccess(msg) {
    this.errorMessage.set("");
    this.successMessage.set(msg);
    setTimeout(() => {
      if (this.successMessage() === msg)
        this.successMessage.set("");
    }, 3500);
  }
  showError(msg) {
    this.successMessage.set("");
    this.errorMessage.set(msg);
    setTimeout(() => {
      if (this.errorMessage() === msg)
        this.errorMessage.set("");
    }, 5e3);
  }
  static \u0275fac = function ClassConfiguration_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClassConfiguration)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ClassConfiguration, selectors: [["app-class-configuration"]], decls: 51, vars: 10, consts: [[1, "class-config-page"], [1, "page-header"], [1, "header-text"], ["type", "button", 1, "btn-add", 3, "click"], [1, "alert", "alert-success"], [1, "alert", "alert-error"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon", "blue"], [1, "stat-info"], [1, "stat-value"], [1, "stat-label"], [1, "stat-icon", "green"], [1, "stat-icon", "red"], [1, "stat-icon", "orange"], [1, "loading-box"], [1, "classes-grid"], [1, "modal-overlay"], [1, "spinner"], [1, "class-card", 3, "inactive-card"], [1, "class-card"], [1, "card-top"], [1, "class-identity"], [1, "class-icon"], [1, "title-row"], [1, "order-pill"], [1, "badge-pill"], [1, "meta-row"], [1, "code-pill"], [1, "mode-pill"], [1, "student-pill"], [1, "master-switch", 3, "title"], ["type", "checkbox", 3, "change", "checked", "disabled"], [1, "slider"], [1, "switch-text"], [1, "card-details"], [1, "desc"], [1, "quick-meta"], [1, "toggles-row"], [1, "mini-toggle"], [1, "categories-section"], [1, "section-label"], [1, "category-chips"], ["type", "button", 1, "cat-chip", 3, "active", "inactive", "disabled", "title"], [1, "empty-cat"], [1, "card-actions"], ["type", "button", 1, "btn-edit", 3, "click"], ["type", "button", 1, "btn-delete", 3, "click", "disabled", "title"], ["type", "button", 1, "cat-chip", 3, "click", "disabled", "title"], [1, "chip-dot"], [1, "modal-overlay", 3, "click"], [1, "modal-box", 3, "click"], [1, "modal-header"], ["type", "button", 1, "btn-close", 3, "click", "disabled"], [1, "modal-body"], [1, "form-section"], [1, "form-grid"], [1, "form-group"], ["type", "text", "placeholder", "Contoh: Private Training", 3, "ngModelChange", "input", "ngModel"], ["type", "text", "placeholder", "Contoh: private, baby, competition", 3, "ngModelChange", "ngModel", "readonly"], ["type", "text", "placeholder", "\u{1F3CA}", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], ["value", "private"], ["value", "semiPrivate"], ["value", "group"], ["type", "text", "placeholder", "Contoh: 1 Siswa (1-on-1)", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Contoh: 2-3 Siswa", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "60 menit", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "1", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Contoh: \u2B50 Paling Populer", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "\u{1F4DE} Hubungi untuk harga spesial", 3, "ngModelChange", "ngModel"], [1, "form-group", "full"], ["rows", "3", "placeholder", "Jelaskan program ini untuk calon siswa...", 3, "ngModelChange", "ngModel"], [1, "checkbox-bar"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "section-header-row"], ["type", "button", 1, "btn-add-cat", 3, "click"], [1, "categories-editor"], [1, "cat-editor-card", 3, "cat-off"], [1, "empty-editor"], [1, "modal-footer"], ["type", "button", 1, "btn-secondary", 3, "click", "disabled"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], [1, "cat-editor-card"], [1, "cat-editor-header"], [1, "cat-editor-controls"], [1, "cat-active-check"], ["type", "button", 1, "btn-remove-cat", 3, "click"], [1, "form-grid", "three-col"], ["type", "text", "placeholder", "Contoh: Beginner", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Contoh: 6-15 Tahun", 3, "ngModelChange", "ngModel"], ["rows", "2", "placeholder", "Deskripsi singkat...", 3, "ngModelChange", "ngModel"], ["rows", "3", "placeholder", "Perhatian Penuh dari Pelatih\nPemahaman yang lebih cepat", 3, "ngModelChange", "ngModel"], [1, "modal-box", "delete-modal", 3, "click"], [1, "warn-text"], ["type", "button", 1, "btn-danger", 3, "click", "disabled"]], template: function ClassConfiguration_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
      \u0275\u0275text(4, "\u{1F3CA} Konfigurasi Kelas & Program");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Aktifkan/nonaktifkan (ON/OFF) atau edit seluruh kelas. Perubahan otomatis tersinkronisasi ke Home Profile, Footer, Pendaftaran, Siswa, dan Jadwal.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "button", 3);
      \u0275\u0275listener("click", function ClassConfiguration_Template_button_click_7_listener() {
        return ctx.openCreateModal();
      });
      \u0275\u0275elementStart(8, "span");
      \u0275\u0275text(9, "\u2795");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "span");
      \u0275\u0275text(11, "Tambah Kelas Baru");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(12, ClassConfiguration_Conditional_12_Template, 2, 1, "div", 4);
      \u0275\u0275conditionalCreate(13, ClassConfiguration_Conditional_13_Template, 2, 1, "div", 5);
      \u0275\u0275elementStart(14, "div", 6)(15, "div", 7)(16, "div", 8);
      \u0275\u0275text(17, "\u{1F4DA}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 9)(19, "span", 10);
      \u0275\u0275text(20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span", 11);
      \u0275\u0275text(22, "Total Kelas");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 7)(24, "div", 12);
      \u0275\u0275text(25, "\u2705");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 9)(27, "span", 10);
      \u0275\u0275text(28);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span", 11);
      \u0275\u0275text(30, "Kelas Aktif (ON)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "div", 7)(32, "div", 13);
      \u0275\u0275text(33, "\u23F8\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 9)(35, "span", 10);
      \u0275\u0275text(36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "span", 11);
      \u0275\u0275text(38, "Kelas Nonaktif (OFF)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(39, "div", 7)(40, "div", 14);
      \u0275\u0275text(41, "\u{1F3F7}\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "div", 9)(43, "span", 10);
      \u0275\u0275text(44);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "span", 11);
      \u0275\u0275text(46, "Sub-Kategori Aktif");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275conditionalCreate(47, ClassConfiguration_Conditional_47_Template, 4, 0, "div", 15);
      \u0275\u0275conditionalCreate(48, ClassConfiguration_Conditional_48_Template, 3, 0, "div", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(49, ClassConfiguration_Conditional_49_Template, 95, 25, "div", 17);
      \u0275\u0275conditionalCreate(50, ClassConfiguration_Conditional_50_Template, 23, 5, "div", 17);
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275conditional(ctx.successMessage() ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorMessage() ? 13 : -1);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.totalClasses());
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.activeClassesCount());
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.inactiveClassesCount());
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.activeCategoriesCount());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.isLoading() ? 47 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.isLoading() ? 48 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showModal() ? 49 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showDeleteModal() && ctx.deletingClass() ? 50 : -1);
    }
  }, dependencies: [CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, MinValidator, NgModel], styles: ['\n\n.class-config-page[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n}\n.page-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.35rem 0;\n  font-size: 1.65rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.page-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n  max-width: 720px;\n}\n.page-header[_ngcontent-%COMP%]   .btn-add[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.7rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      #0284c7);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 0.9rem;\n  cursor: pointer;\n  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.28);\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.page-header[_ngcontent-%COMP%]   .btn-add[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(14, 165, 233, 0.35);\n}\n.alert[_ngcontent-%COMP%] {\n  padding: 0.85rem 1.1rem;\n  border-radius: 10px;\n  font-weight: 500;\n  font-size: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.alert.alert-success[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #065f46;\n  border: 1px solid #a7f3d0;\n}\n.alert.alert-error[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #991b1b;\n  border: 1px solid #fecaca;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n  margin-bottom: 1.75rem;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1rem 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n  border: 1px solid #e2e8f0;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 46px;\n  height: 46px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.35rem;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon.blue[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon.green[_ngcontent-%COMP%] {\n  background: #dcfce7;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon.red[_ngcontent-%COMP%] {\n  background: #fee2e2;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-icon.orange[_ngcontent-%COMP%] {\n  background: #ffedd5;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   .stat-value[_ngcontent-%COMP%] {\n  font-size: 1.45rem;\n  font-weight: 700;\n  color: #0f172a;\n  line-height: 1.2;\n}\n.stats-grid[_ngcontent-%COMP%]   .stat-card[_ngcontent-%COMP%]   .stat-info[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.loading-box[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem;\n  color: #64748b;\n}\n.loading-box[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 3px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.classes-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(460px, 1fr));\n  gap: 1.25rem;\n}\n.class-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 14px;\n  border: 1.5px solid #e2e8f0;\n  padding: 1.25rem;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  transition: opacity 0.2s ease, border-color 0.2s ease;\n}\n.class-card[_ngcontent-%COMP%]:hover {\n  border-color: #93c5fd;\n}\n.class-card.inactive-card[_ngcontent-%COMP%] {\n  opacity: 0.72;\n  background: #f8fafc;\n  border-style: dashed;\n}\n.card-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.85rem;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .class-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: #f0f9ff;\n  border: 1px solid #bae6fd;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n  margin-bottom: 0.3rem;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   .order-pill[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 0.12rem 0.45rem;\n  border-radius: 999px;\n  background: #f1f5f9;\n  color: #475569;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .title-row[_ngcontent-%COMP%]   .badge-pill[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n  padding: 0.15rem 0.55rem;\n  border-radius: 999px;\n  background: #fef3c7;\n  color: #92400e;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .meta-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.45rem;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .meta-row[_ngcontent-%COMP%]   .code-pill[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  padding: 0.12rem 0.45rem;\n  border-radius: 6px;\n  background: #e2e8f0;\n  color: #334155;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .meta-row[_ngcontent-%COMP%]   .mode-pill[_ngcontent-%COMP%] {\n  font-size: 0.73rem;\n  padding: 0.12rem 0.5rem;\n  border-radius: 6px;\n  background: #e0f2fe;\n  color: #0369a1;\n  font-weight: 600;\n}\n.card-top[_ngcontent-%COMP%]   .class-identity[_ngcontent-%COMP%]   .meta-row[_ngcontent-%COMP%]   .student-pill[_ngcontent-%COMP%] {\n  font-size: 0.73rem;\n  color: #475569;\n  font-weight: 600;\n}\n.master-switch[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.master-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: none;\n}\n.master-switch[_ngcontent-%COMP%]   .slider[_ngcontent-%COMP%] {\n  position: relative;\n  width: 44px;\n  height: 24px;\n  background: #cbd5e1;\n  border-radius: 999px;\n  transition: background 0.2s ease;\n}\n.master-switch[_ngcontent-%COMP%]   .slider[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 18px;\n  height: 18px;\n  background: #fff;\n  border-radius: 50%;\n  transition: transform 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n}\n.master-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background: #10b981;\n}\n.master-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]::after {\n  transform: translateX(20px);\n}\n.master-switch[_ngcontent-%COMP%]   .switch-text[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #dc2626;\n  min-width: 26px;\n}\n.master-switch[_ngcontent-%COMP%]   .switch-text.on[_ngcontent-%COMP%] {\n  color: #059669;\n}\n.card-details[_ngcontent-%COMP%]   .desc[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 0.85rem;\n  color: #475569;\n  line-height: 1.45;\n}\n.card-details[_ngcontent-%COMP%]   .quick-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  font-size: 0.8rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.toggles-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding: 0.7rem 0.85rem;\n  background: #f8fafc;\n  border-radius: 10px;\n  border: 1px solid #e2e8f0;\n}\n.toggles-row[_ngcontent-%COMP%]   .mini-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #334155;\n  cursor: pointer;\n  padding: 0.25rem 0.55rem;\n  border-radius: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n}\n.toggles-row[_ngcontent-%COMP%]   .mini-toggle.disabled[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.toggles-row[_ngcontent-%COMP%]   .mini-toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  accent-color: #0ea5e9;\n  cursor: pointer;\n}\n.categories-section[_ngcontent-%COMP%]   .section-label[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #64748b;\n  margin-bottom: 0.45rem;\n}\n.categories-section[_ngcontent-%COMP%]   .category-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.categories-section[_ngcontent-%COMP%]   .cat-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  padding: 0.32rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  transition: all 0.15s ease;\n}\n.categories-section[_ngcontent-%COMP%]   .cat-chip.active[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: #a7f3d0;\n}\n.categories-section[_ngcontent-%COMP%]   .cat-chip.active[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #d1fae5;\n}\n.categories-section[_ngcontent-%COMP%]   .cat-chip.inactive[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #94a3b8;\n  border-color: #cbd5e1;\n  text-decoration: line-through;\n}\n.categories-section[_ngcontent-%COMP%]   .cat-chip.inactive[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #e2e8f0;\n}\n.categories-section[_ngcontent-%COMP%]   .cat-chip[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.categories-section[_ngcontent-%COMP%]   .cat-chip[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-weight: 400;\n  opacity: 0.85;\n}\n.categories-section[_ngcontent-%COMP%]   .empty-cat[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n  font-style: italic;\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.6rem;\n  padding-top: 0.75rem;\n  border-top: 1px solid #f1f5f9;\n  margin-top: auto;\n}\n.card-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.9rem;\n  border-radius: 8px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  border: none;\n  transition: background 0.15s ease;\n}\n.card-actions[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n  color: #0369a1;\n}\n.card-actions[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%]:hover {\n  background: #bae6fd;\n}\n.card-actions[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.card-actions[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #fecaca;\n}\n.card-actions[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.55);\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1050;\n  padding: 1rem;\n}\n.modal-box[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 16px;\n  width: 100%;\n  max-width: 820px;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.25);\n  overflow: hidden;\n}\n.modal-box.delete-modal[_ngcontent-%COMP%] {\n  max-width: 440px;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  padding: 1.15rem 1.5rem;\n  border-bottom: 1px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.15rem;\n  color: #0f172a;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  border: none;\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 1rem;\n  color: #475569;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover {\n  background: #e2e8f0;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 1.25rem 1.5rem;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]   .warn-text[_ngcontent-%COMP%] {\n  color: #9a3412;\n  background: #fff7ed;\n  border: 1px solid #fed7aa;\n  padding: 0.7rem 0.9rem;\n  border-radius: 8px;\n  font-size: 0.85rem;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%] {\n  padding: 1rem 1.5rem;\n  border-top: 1px solid #e2e8f0;\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.75rem;\n  background: #f8fafc;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0.6rem 1.2rem;\n  border-radius: 8px;\n  font-weight: 600;\n  font-size: 0.88rem;\n  cursor: pointer;\n  border: none;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  background: #e2e8f0;\n  color: #334155;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n  color: #ffffff;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #0284c7;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   .btn-danger[_ngcontent-%COMP%] {\n  background: #dc2626;\n  color: #ffffff;\n}\n.modal-box[_ngcontent-%COMP%]   .modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.form-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.85rem 0;\n  font-size: 1rem;\n  color: #0f172a;\n}\n.form-section[_ngcontent-%COMP%]   .section-header-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.85rem;\n}\n.form-section[_ngcontent-%COMP%]   .section-header-row[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.form-section[_ngcontent-%COMP%]   .section-header-row[_ngcontent-%COMP%]   .btn-add-cat[_ngcontent-%COMP%] {\n  padding: 0.45rem 0.85rem;\n  background: #ecfdf5;\n  color: #047857;\n  border: 1px solid #a7f3d0;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.form-section[_ngcontent-%COMP%]   .section-header-row[_ngcontent-%COMP%]   .btn-add-cat[_ngcontent-%COMP%]:hover {\n  background: #d1fae5;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0.85rem;\n  margin-bottom: 0.85rem;\n}\n.form-grid.three-col[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, 1fr);\n}\n.form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.form-group.full[_ngcontent-%COMP%] {\n  margin-bottom: 0.85rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #334155;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: #64748b;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  padding: 0.55rem 0.75rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 0.86rem;\n  color: #0f172a;\n  outline: none;\n  font-family: inherit;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.12);\n}\n.form-group[_ngcontent-%COMP%]   input.readonly[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   select.readonly[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   textarea.readonly[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #64748b;\n  cursor: not-allowed;\n}\n.checkbox-bar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  padding: 0.75rem 1rem;\n  background: #f8fafc;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n}\n.checkbox-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: #334155;\n  cursor: pointer;\n}\n.categories-editor[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.categories-editor[_ngcontent-%COMP%]   .cat-editor-card[_ngcontent-%COMP%] {\n  border: 1.5px solid #cbd5e1;\n  border-radius: 10px;\n  padding: 0.9rem 1rem;\n  background: #ffffff;\n}\n.categories-editor[_ngcontent-%COMP%]   .cat-editor-card.cat-off[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  opacity: 0.78;\n}\n.categories-editor[_ngcontent-%COMP%]   .cat-editor-card[_ngcontent-%COMP%]   .cat-editor-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n  padding-bottom: 0.5rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.categories-editor[_ngcontent-%COMP%]   .cat-editor-card[_ngcontent-%COMP%]   .cat-editor-header[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: #0f172a;\n}\n.categories-editor[_ngcontent-%COMP%]   .cat-editor-card[_ngcontent-%COMP%]   .cat-editor-header[_ngcontent-%COMP%]   .cat-editor-controls[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.categories-editor[_ngcontent-%COMP%]   .cat-editor-card[_ngcontent-%COMP%]   .cat-editor-header[_ngcontent-%COMP%]   .cat-editor-controls[_ngcontent-%COMP%]   .cat-active-check[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #334155;\n  cursor: pointer;\n}\n.categories-editor[_ngcontent-%COMP%]   .cat-editor-card[_ngcontent-%COMP%]   .cat-editor-header[_ngcontent-%COMP%]   .cat-editor-controls[_ngcontent-%COMP%]   .btn-remove-cat[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.6rem;\n  background: #fee2e2;\n  color: #dc2626;\n  border: none;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.categories-editor[_ngcontent-%COMP%]   .empty-editor[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 1.25rem;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  border-radius: 10px;\n  color: #64748b;\n  font-size: 0.85rem;\n}\n@media (max-width: 768px) {\n  .classes-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .form-grid[_ngcontent-%COMP%], \n   .form-grid.three-col[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=class-configuration.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ClassConfiguration, [{
    type: Component,
    args: [{ selector: "app-class-configuration", standalone: true, imports: [CommonModule, FormsModule], template: `<!-- frontend/src/app/pages/sidebar/class-configuration/class-configuration.html -->

<div class="class-config-page">

  <!-- ==================== HEADER ==================== -->
  <div class="page-header">
    <div class="header-text">
      <h1>\u{1F3CA} Konfigurasi Kelas & Program</h1>
      <p>Aktifkan/nonaktifkan (ON/OFF) atau edit seluruh kelas. Perubahan otomatis tersinkronisasi ke Home Profile, Footer, Pendaftaran, Siswa, dan Jadwal.</p>
    </div>
    <button type="button" class="btn-add" (click)="openCreateModal()">
      <span>\u2795</span>
      <span>Tambah Kelas Baru</span>
    </button>
  </div>

  <!-- ==================== ALERTS ==================== -->
  @if (successMessage()) {
  <div class="alert alert-success">\u2705 {{ successMessage() }}</div>
  }
  @if (errorMessage()) {
  <div class="alert alert-error">\u274C {{ errorMessage() }}</div>
  }

  <!-- ==================== SUMMARY STATS ==================== -->
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-icon blue">\u{1F4DA}</div>
      <div class="stat-info">
        <span class="stat-value">{{ totalClasses() }}</span>
        <span class="stat-label">Total Kelas</span>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon green">\u2705</div>
      <div class="stat-info">
        <span class="stat-value">{{ activeClassesCount() }}</span>
        <span class="stat-label">Kelas Aktif (ON)</span>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon red">\u23F8\uFE0F</div>
      <div class="stat-info">
        <span class="stat-value">{{ inactiveClassesCount() }}</span>
        <span class="stat-label">Kelas Nonaktif (OFF)</span>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon orange">\u{1F3F7}\uFE0F</div>
      <div class="stat-info">
        <span class="stat-value">{{ activeCategoriesCount() }}</span>
        <span class="stat-label">Sub-Kategori Aktif</span>
      </div>
    </div>
  </div>

  <!-- ==================== LOADING ==================== -->
  @if (isLoading()) {
  <div class="loading-box">
    <div class="spinner"></div>
    <p>Memuat konfigurasi kelas...</p>
  </div>
  }

  <!-- ==================== CLASS CARDS ==================== -->
  @if (!isLoading()) {
  <div class="classes-grid">
    @for (cls of classes(); track cls._id) {
    <div class="class-card" [class.inactive-card]="!cls.isActive">

      <!-- Card Top Header -->
      <div class="card-top">
        <div class="class-identity">
          <div class="class-icon">{{ cls.icon || '\u{1F3CA}' }}</div>
          <div>
            <div class="title-row">
              <h3>{{ cls.name }}</h3>
              <span class="order-pill">#{{ cls.displayOrder }}</span>
              @if (cls.badge) {
              <span class="badge-pill">{{ cls.badge }}</span>
              }
            </div>
            <div class="meta-row">
              <code class="code-pill">{{ cls.code }}</code>
              <span class="mode-pill">{{ getScheduleModeLabel(cls.scheduleMode) }}</span>
              <span class="student-pill">\u{1F465} {{ cls.studentCount || 0 }} siswa</span>
            </div>
          </div>
        </div>

        <!-- Master ON/OFF Switch -->
        <label class="master-switch" [title]="cls.isActive ? 'Nonaktifkan seluruh kelas' : 'Aktifkan kelas'">
          <input
            type="checkbox"
            [checked]="cls.isActive"
            [disabled]="isToggling(cls._id, 'isActive')"
            (change)="toggleField(cls, 'isActive')" />
          <span class="slider"></span>
          <span class="switch-text" [class.on]="cls.isActive">
            {{ cls.isActive ? 'ON' : 'OFF' }}
          </span>
        </label>
      </div>

      <!-- Description & Quick Info -->
      <div class="card-details">
        <p class="desc">{{ cls.description || 'Belum ada deskripsi.' }}</p>
        <div class="quick-meta">
          <span>\u{1F464} {{ cls.participants || cls.categoryLabel || '-' }}</span>
          <span>\u23F1\uFE0F {{ cls.duration || '60 menit' }}</span>
        </div>
      </div>

      <!-- Visibility Switches -->
      <div class="toggles-row">
        <label class="mini-toggle" [class.disabled]="!cls.isActive">
          <input
            type="checkbox"
            [checked]="cls.showOnHome"
            [disabled]="!cls.isActive || isToggling(cls._id, 'showOnHome')"
            (change)="toggleField(cls, 'showOnHome')" />
          <span>\u{1F3E0} Tampil di Home</span>
        </label>

        <label class="mini-toggle" [class.disabled]="!cls.isActive">
          <input
            type="checkbox"
            [checked]="cls.showOnRegistration"
            [disabled]="!cls.isActive || isToggling(cls._id, 'showOnRegistration')"
            (change)="toggleField(cls, 'showOnRegistration')" />
          <span>\u{1F4DD} Tampil di Pendaftaran</span>
        </label>

        <label class="mini-toggle" [class.disabled]="!cls.isActive">
          <input
            type="checkbox"
            [checked]="cls.comingSoon"
            [disabled]="!cls.isActive || isToggling(cls._id, 'comingSoon')"
            (change)="toggleField(cls, 'comingSoon')" />
          <span>\u23F3 Segera Hadir</span>
        </label>

        <label class="mini-toggle" [class.disabled]="!cls.isActive">
          <input
            type="checkbox"
            [checked]="cls.featured"
            [disabled]="!cls.isActive || isToggling(cls._id, 'featured')"
            (change)="toggleField(cls, 'featured')" />
          <span>\u2B50 Unggulan</span>
        </label>
      </div>

      <!-- Interactive Sub-Categories (Click to ON/OFF) -->
      <div class="categories-section">
        <div class="section-label">
          <span>Sub-Kategori (klik untuk ON/OFF):</span>
        </div>
        <div class="category-chips">
          @for (cat of cls.categories; track cat._id || cat.name) {
          <button
            type="button"
            class="cat-chip"
            [class.active]="cat.isActive !== false"
            [class.inactive]="cat.isActive === false"
            [disabled]="!cls.isActive || isToggling(cls._id, 'cat:' + cat._id)"
            (click)="toggleCategory(cls, cat)"
            [title]="cat.isActive !== false ? 'Klik untuk mematikan kategori ini' : 'Klik untuk mengaktifkan kategori ini'">
            <span class="chip-dot">{{ cat.isActive !== false ? '\u2713' : '\u2715' }}</span>
            <span>{{ cat.name }}</span>
            @if (cat.ageRange) {
            <small>({{ cat.ageRange }})</small>
            }
          </button>
          } @empty {
          <span class="empty-cat">Belum ada sub-kategori</span>
          }
        </div>
      </div>

      <!-- Actions -->
      <div class="card-actions">
        <button type="button" class="btn-edit" (click)="openEditModal(cls)">
          \u270F\uFE0F Edit Detail & Kategori
        </button>
        <button
          type="button"
          class="btn-delete"
          [disabled]="(cls.studentCount || 0) > 0"
          [title]="(cls.studentCount || 0) > 0 ? 'Tidak bisa dihapus karena masih dipakai siswa. Gunakan toggle OFF.' : 'Hapus kelas ini'"
          (click)="openDeleteModal(cls)">
          \u{1F5D1}\uFE0F Hapus
        </button>
      </div>

    </div>
    }
  </div>
  }

</div>

<!-- ==================== ADD / EDIT MODAL ==================== -->
@if (showModal()) {
<div class="modal-overlay" (click)="closeModal()">
  <div class="modal-box" (click)="$event.stopPropagation()">

    <div class="modal-header">
      <h2>{{ isEditMode() ? '\u270F\uFE0F Edit Kelas: ' + form.name : '\u2795 Tambah Kelas Baru' }}</h2>
      <button type="button" class="btn-close" (click)="closeModal()" [disabled]="isSaving()">\u2715</button>
    </div>

    <div class="modal-body">

      <!-- Informasi Utama -->
      <div class="form-section">
        <h3>\u{1F4CB} Informasi Utama Kelas</h3>

        <div class="form-grid">
          <div class="form-group">
            <label>Nama Kelas *</label>
            <input type="text" [(ngModel)]="form.name" (input)="onNameInput()" placeholder="Contoh: Private Training" />
          </div>

          <div class="form-group">
            <label>Code / Slug * <small>(unik, dipakai di database)</small></label>
            <input
              type="text"
              [(ngModel)]="form.code"
              [readonly]="isEditMode()"
              [class.readonly]="isEditMode()"
              placeholder="Contoh: private, baby, competition" />
          </div>

          <div class="form-group">
            <label>Icon (Emoji)</label>
            <input type="text" [(ngModel)]="form.icon" placeholder="\u{1F3CA}" />
          </div>

          <div class="form-group">
            <label>Mode Penjadwalan *</label>
            <select [(ngModel)]="form.scheduleMode">
              <option value="private">Private (1 Pelatih : 1 Siswa)</option>
              <option value="semiPrivate">Semi Private (Multi Siswa / Pelatih)</option>
              <option value="group">Group Class (Kelompok)</option>
            </select>
          </div>

          <div class="form-group">
            <label>Label Kategori Singkat (Home Card)</label>
            <input type="text" [(ngModel)]="form.categoryLabel" placeholder="Contoh: 1 Siswa (1-on-1)" />
          </div>

          <div class="form-group">
            <label>Keterangan Peserta</label>
            <input type="text" [(ngModel)]="form.participants" placeholder="Contoh: 2-3 Siswa" />
          </div>

          <div class="form-group">
            <label>Durasi</label>
            <input type="text" [(ngModel)]="form.duration" placeholder="60 menit" />
          </div>

          <div class="form-group">
            <label>Urutan Tampil</label>
            <input type="number" [(ngModel)]="form.displayOrder" min="1" />
          </div>

          <div class="form-group">
            <label>Badge (Opsional)</label>
            <input type="text" [(ngModel)]="form.badge" placeholder="Contoh: \u2B50 Paling Populer" />
          </div>

          <div class="form-group">
            <label>Sub-Teks Highlight (Home Card)</label>
            <input type="text" [(ngModel)]="form.highlightSubtext" placeholder="\u{1F4DE} Hubungi untuk harga spesial" />
          </div>
        </div>

        <div class="form-group full">
          <label>Deskripsi Program</label>
          <textarea [(ngModel)]="form.description" rows="3" placeholder="Jelaskan program ini untuk calon siswa..."></textarea>
        </div>

        <div class="checkbox-bar">
          <label><input type="checkbox" [(ngModel)]="form.isActive" /> Aktif (Master ON)</label>
          <label><input type="checkbox" [(ngModel)]="form.showOnHome" /> Tampil di Home Profile</label>
          <label><input type="checkbox" [(ngModel)]="form.showOnRegistration" /> Tampil di Pendaftaran</label>
          <label><input type="checkbox" [(ngModel)]="form.comingSoon" /> Segera Hadir (Coming Soon)</label>
          <label><input type="checkbox" [(ngModel)]="form.featured" /> Kartu Unggulan (Featured)</label>
        </div>
      </div>

      <!-- Sub-Kategori Editor -->
      <div class="form-section">
        <div class="section-header-row">
          <h3>\u{1F3F7}\uFE0F Daftar Sub-Kategori / Level</h3>
          <button type="button" class="btn-add-cat" (click)="addCategoryRow()">\u2795 Tambah Sub-Kategori</button>
        </div>

        <div class="categories-editor">
          @for (cat of form.categories; track $index; let idx = $index) {
          <div class="cat-editor-card" [class.cat-off]="!cat.isActive">
            <div class="cat-editor-header">
              <strong>Sub-Kategori #{{ idx + 1 }}</strong>
              <div class="cat-editor-controls">
                <label class="cat-active-check">
                  <input type="checkbox" [(ngModel)]="cat.isActive" />
                  <span>{{ cat.isActive ? 'Aktif (ON)' : 'Nonaktif (OFF)' }}</span>
                </label>
                <button type="button" class="btn-remove-cat" (click)="removeCategoryRow(idx)">\u{1F5D1}\uFE0F Hapus</button>
              </div>
            </div>

            <div class="form-grid three-col">
              <div class="form-group">
                <label>Nama Sub-Kategori *</label>
                <input type="text" [(ngModel)]="cat.name" placeholder="Contoh: Beginner" />
              </div>
              <div class="form-group">
                <label>Rentang Usia</label>
                <input type="text" [(ngModel)]="cat.ageRange" placeholder="Contoh: 6-15 Tahun" />
              </div>
              <div class="form-group">
                <label>Durasi</label>
                <input type="text" [(ngModel)]="cat.duration" placeholder="60 menit" />
              </div>
            </div>

            <div class="form-group full">
              <label>Deskripsi Sub-Kategori (untuk Modal Info di Home)</label>
              <textarea [(ngModel)]="cat.description" rows="2" placeholder="Deskripsi singkat..."></textarea>
            </div>

            <div class="form-group full">
              <label>Manfaat / Benefits <small>(pisahkan dengan baris baru / Enter)</small></label>
              <textarea [(ngModel)]="cat.benefitsText" rows="3" placeholder="Perhatian Penuh dari Pelatih&#10;Pemahaman yang lebih cepat"></textarea>
            </div>
          </div>
          } @empty {
          <div class="empty-editor">Belum ada sub-kategori. Klik "Tambah Sub-Kategori" untuk menambahkan.</div>
          }
        </div>
      </div>

    </div>

    <div class="modal-footer">
      <button type="button" class="btn-secondary" (click)="closeModal()" [disabled]="isSaving()">Batal</button>
      <button type="button" class="btn-primary" (click)="saveClass()" [disabled]="isSaving()">
        {{ isSaving() ? '\u23F3 Menyimpan...' : '\u{1F4BE} Simpan Konfigurasi' }}
      </button>
    </div>

  </div>
</div>
}

<!-- ==================== DELETE CONFIRM MODAL ==================== -->
@if (showDeleteModal() && deletingClass()) {
<div class="modal-overlay" (click)="closeDeleteModal()">
  <div class="modal-box delete-modal" (click)="$event.stopPropagation()">
    <div class="modal-header">
      <h2>\u{1F5D1}\uFE0F Hapus Kelas</h2>
      <button type="button" class="btn-close" (click)="closeDeleteModal()" [disabled]="isSaving()">\u2715</button>
    </div>
    <div class="modal-body">
      <p>Apakah Anda yakin ingin menghapus kelas <strong>{{ deletingClass()?.name }}</strong>?</p>
      <p class="warn-text">Tindakan ini permanen. Jika hanya ingin menyembunyikan sementara, cukup matikan toggle <strong>OFF</strong>.</p>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn-secondary" (click)="closeDeleteModal()" [disabled]="isSaving()">Batal</button>
      <button type="button" class="btn-danger" (click)="confirmDelete()" [disabled]="isSaving()">
        {{ isSaving() ? 'Menghapus...' : 'Ya, Hapus' }}
      </button>
    </div>
  </div>
</div>
}
`, styles: ['/* src/app/pages/sidebar/class-configuration/class-configuration.scss */\n.class-config-page {\n  padding: 1.5rem;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n}\n.page-header .header-text h1 {\n  margin: 0 0 0.35rem 0;\n  font-size: 1.65rem;\n  color: #0f172a;\n  font-weight: 700;\n}\n.page-header .header-text p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n  max-width: 720px;\n}\n.page-header .btn-add {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.7rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      #0284c7);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-weight: 600;\n  font-size: 0.9rem;\n  cursor: pointer;\n  box-shadow: 0 4px 12px rgba(14, 165, 233, 0.28);\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.page-header .btn-add:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(14, 165, 233, 0.35);\n}\n.alert {\n  padding: 0.85rem 1.1rem;\n  border-radius: 10px;\n  font-weight: 500;\n  font-size: 0.9rem;\n  margin-bottom: 1.25rem;\n}\n.alert.alert-success {\n  background: #ecfdf5;\n  color: #065f46;\n  border: 1px solid #a7f3d0;\n}\n.alert.alert-error {\n  background: #fef2f2;\n  color: #991b1b;\n  border: 1px solid #fecaca;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n  margin-bottom: 1.75rem;\n}\n.stats-grid .stat-card {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 1rem 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);\n  border: 1px solid #e2e8f0;\n}\n.stats-grid .stat-card .stat-icon {\n  width: 46px;\n  height: 46px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.35rem;\n}\n.stats-grid .stat-card .stat-icon.blue {\n  background: #e0f2fe;\n}\n.stats-grid .stat-card .stat-icon.green {\n  background: #dcfce7;\n}\n.stats-grid .stat-card .stat-icon.red {\n  background: #fee2e2;\n}\n.stats-grid .stat-card .stat-icon.orange {\n  background: #ffedd5;\n}\n.stats-grid .stat-card .stat-info {\n  display: flex;\n  flex-direction: column;\n}\n.stats-grid .stat-card .stat-info .stat-value {\n  font-size: 1.45rem;\n  font-weight: 700;\n  color: #0f172a;\n  line-height: 1.2;\n}\n.stats-grid .stat-card .stat-info .stat-label {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.loading-box {\n  text-align: center;\n  padding: 3rem;\n  color: #64748b;\n}\n.loading-box .spinner {\n  width: 36px;\n  height: 36px;\n  border: 3px solid #e2e8f0;\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  margin: 0 auto 0.75rem;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.classes-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(460px, 1fr));\n  gap: 1.25rem;\n}\n.class-card {\n  background: #ffffff;\n  border-radius: 14px;\n  border: 1.5px solid #e2e8f0;\n  padding: 1.25rem;\n  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  transition: opacity 0.2s ease, border-color 0.2s ease;\n}\n.class-card:hover {\n  border-color: #93c5fd;\n}\n.class-card.inactive-card {\n  opacity: 0.72;\n  background: #f8fafc;\n  border-style: dashed;\n}\n.card-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 0.75rem;\n}\n.card-top .class-identity {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.85rem;\n}\n.card-top .class-identity .class-icon {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: #f0f9ff;\n  border: 1px solid #bae6fd;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.card-top .class-identity .title-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n  margin-bottom: 0.3rem;\n}\n.card-top .class-identity .title-row h3 {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #0f172a;\n}\n.card-top .class-identity .title-row .order-pill {\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 0.12rem 0.45rem;\n  border-radius: 999px;\n  background: #f1f5f9;\n  color: #475569;\n}\n.card-top .class-identity .title-row .badge-pill {\n  font-size: 0.72rem;\n  font-weight: 600;\n  padding: 0.15rem 0.55rem;\n  border-radius: 999px;\n  background: #fef3c7;\n  color: #92400e;\n}\n.card-top .class-identity .meta-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.45rem;\n}\n.card-top .class-identity .meta-row .code-pill {\n  font-size: 0.75rem;\n  padding: 0.12rem 0.45rem;\n  border-radius: 6px;\n  background: #e2e8f0;\n  color: #334155;\n}\n.card-top .class-identity .meta-row .mode-pill {\n  font-size: 0.73rem;\n  padding: 0.12rem 0.5rem;\n  border-radius: 6px;\n  background: #e0f2fe;\n  color: #0369a1;\n  font-weight: 600;\n}\n.card-top .class-identity .meta-row .student-pill {\n  font-size: 0.73rem;\n  color: #475569;\n  font-weight: 600;\n}\n.master-switch {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.45rem;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.master-switch input {\n  display: none;\n}\n.master-switch .slider {\n  position: relative;\n  width: 44px;\n  height: 24px;\n  background: #cbd5e1;\n  border-radius: 999px;\n  transition: background 0.2s ease;\n}\n.master-switch .slider::after {\n  content: "";\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 18px;\n  height: 18px;\n  background: #fff;\n  border-radius: 50%;\n  transition: transform 0.2s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n}\n.master-switch input:checked + .slider {\n  background: #10b981;\n}\n.master-switch input:checked + .slider::after {\n  transform: translateX(20px);\n}\n.master-switch .switch-text {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: #dc2626;\n  min-width: 26px;\n}\n.master-switch .switch-text.on {\n  color: #059669;\n}\n.card-details .desc {\n  margin: 0 0 0.5rem 0;\n  font-size: 0.85rem;\n  color: #475569;\n  line-height: 1.45;\n}\n.card-details .quick-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  font-size: 0.8rem;\n  color: #64748b;\n  font-weight: 500;\n}\n.toggles-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding: 0.7rem 0.85rem;\n  background: #f8fafc;\n  border-radius: 10px;\n  border: 1px solid #e2e8f0;\n}\n.toggles-row .mini-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #334155;\n  cursor: pointer;\n  padding: 0.25rem 0.55rem;\n  border-radius: 6px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n}\n.toggles-row .mini-toggle.disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.toggles-row .mini-toggle input {\n  accent-color: #0ea5e9;\n  cursor: pointer;\n}\n.categories-section .section-label {\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #64748b;\n  margin-bottom: 0.45rem;\n}\n.categories-section .category-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.45rem;\n}\n.categories-section .cat-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  padding: 0.32rem 0.65rem;\n  border-radius: 999px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n  border: 1.5px solid transparent;\n  transition: all 0.15s ease;\n}\n.categories-section .cat-chip.active {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: #a7f3d0;\n}\n.categories-section .cat-chip.active:hover:not(:disabled) {\n  background: #d1fae5;\n}\n.categories-section .cat-chip.inactive {\n  background: #f1f5f9;\n  color: #94a3b8;\n  border-color: #cbd5e1;\n  text-decoration: line-through;\n}\n.categories-section .cat-chip.inactive:hover:not(:disabled) {\n  background: #e2e8f0;\n}\n.categories-section .cat-chip:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.categories-section .cat-chip small {\n  font-weight: 400;\n  opacity: 0.85;\n}\n.categories-section .empty-cat {\n  font-size: 0.8rem;\n  color: #94a3b8;\n  font-style: italic;\n}\n.card-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.6rem;\n  padding-top: 0.75rem;\n  border-top: 1px solid #f1f5f9;\n  margin-top: auto;\n}\n.card-actions button {\n  padding: 0.5rem 0.9rem;\n  border-radius: 8px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  cursor: pointer;\n  border: none;\n  transition: background 0.15s ease;\n}\n.card-actions .btn-edit {\n  background: #e0f2fe;\n  color: #0369a1;\n}\n.card-actions .btn-edit:hover {\n  background: #bae6fd;\n}\n.card-actions .btn-delete {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.card-actions .btn-delete:hover:not(:disabled) {\n  background: #fecaca;\n}\n.card-actions .btn-delete:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.55);\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1050;\n  padding: 1rem;\n}\n.modal-box {\n  background: #ffffff;\n  border-radius: 16px;\n  width: 100%;\n  max-width: 820px;\n  max-height: 90vh;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.25);\n  overflow: hidden;\n}\n.modal-box.delete-modal {\n  max-width: 440px;\n}\n.modal-box .modal-header {\n  padding: 1.15rem 1.5rem;\n  border-bottom: 1px solid #e2e8f0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.modal-box .modal-header h2 {\n  margin: 0;\n  font-size: 1.15rem;\n  color: #0f172a;\n}\n.modal-box .modal-header .btn-close {\n  background: #f1f5f9;\n  border: none;\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-size: 1rem;\n  color: #475569;\n}\n.modal-box .modal-header .btn-close:hover {\n  background: #e2e8f0;\n}\n.modal-box .modal-body {\n  padding: 1.25rem 1.5rem;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n.modal-box .modal-body .warn-text {\n  color: #9a3412;\n  background: #fff7ed;\n  border: 1px solid #fed7aa;\n  padding: 0.7rem 0.9rem;\n  border-radius: 8px;\n  font-size: 0.85rem;\n}\n.modal-box .modal-footer {\n  padding: 1rem 1.5rem;\n  border-top: 1px solid #e2e8f0;\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.75rem;\n  background: #f8fafc;\n}\n.modal-box .modal-footer button {\n  padding: 0.6rem 1.2rem;\n  border-radius: 8px;\n  font-weight: 600;\n  font-size: 0.88rem;\n  cursor: pointer;\n  border: none;\n}\n.modal-box .modal-footer .btn-secondary {\n  background: #e2e8f0;\n  color: #334155;\n}\n.modal-box .modal-footer .btn-primary {\n  background: #0ea5e9;\n  color: #ffffff;\n}\n.modal-box .modal-footer .btn-primary:hover:not(:disabled) {\n  background: #0284c7;\n}\n.modal-box .modal-footer .btn-danger {\n  background: #dc2626;\n  color: #ffffff;\n}\n.modal-box .modal-footer button:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.form-section h3 {\n  margin: 0 0 0.85rem 0;\n  font-size: 1rem;\n  color: #0f172a;\n}\n.form-section .section-header-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.85rem;\n}\n.form-section .section-header-row h3 {\n  margin: 0;\n}\n.form-section .section-header-row .btn-add-cat {\n  padding: 0.45rem 0.85rem;\n  background: #ecfdf5;\n  color: #047857;\n  border: 1px solid #a7f3d0;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.form-section .section-header-row .btn-add-cat:hover {\n  background: #d1fae5;\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 0.85rem;\n  margin-bottom: 0.85rem;\n}\n.form-grid.three-col {\n  grid-template-columns: repeat(3, 1fr);\n}\n.form-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n.form-group.full {\n  margin-bottom: 0.85rem;\n}\n.form-group label {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: #334155;\n}\n.form-group label small {\n  font-weight: 400;\n  color: #64748b;\n}\n.form-group input,\n.form-group select,\n.form-group textarea {\n  padding: 0.55rem 0.75rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 0.86rem;\n  color: #0f172a;\n  outline: none;\n  font-family: inherit;\n}\n.form-group input:focus,\n.form-group select:focus,\n.form-group textarea:focus {\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.12);\n}\n.form-group input.readonly,\n.form-group select.readonly,\n.form-group textarea.readonly {\n  background: #f1f5f9;\n  color: #64748b;\n  cursor: not-allowed;\n}\n.checkbox-bar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  padding: 0.75rem 1rem;\n  background: #f8fafc;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n}\n.checkbox-bar label {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: #334155;\n  cursor: pointer;\n}\n.categories-editor {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n}\n.categories-editor .cat-editor-card {\n  border: 1.5px solid #cbd5e1;\n  border-radius: 10px;\n  padding: 0.9rem 1rem;\n  background: #ffffff;\n}\n.categories-editor .cat-editor-card.cat-off {\n  background: #f8fafc;\n  opacity: 0.78;\n}\n.categories-editor .cat-editor-card .cat-editor-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n  padding-bottom: 0.5rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.categories-editor .cat-editor-card .cat-editor-header strong {\n  font-size: 0.88rem;\n  color: #0f172a;\n}\n.categories-editor .cat-editor-card .cat-editor-header .cat-editor-controls {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.categories-editor .cat-editor-card .cat-editor-header .cat-editor-controls .cat-active-check {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: #334155;\n  cursor: pointer;\n}\n.categories-editor .cat-editor-card .cat-editor-header .cat-editor-controls .btn-remove-cat {\n  padding: 0.25rem 0.6rem;\n  background: #fee2e2;\n  color: #dc2626;\n  border: none;\n  border-radius: 6px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.categories-editor .empty-editor {\n  text-align: center;\n  padding: 1.25rem;\n  background: #f8fafc;\n  border: 1px dashed #cbd5e1;\n  border-radius: 10px;\n  color: #64748b;\n  font-size: 0.85rem;\n}\n@media (max-width: 768px) {\n  .classes-grid {\n    grid-template-columns: 1fr;\n  }\n  .form-grid,\n  .form-grid.three-col {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=class-configuration.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ClassConfiguration, { className: "ClassConfiguration", filePath: "src/app/pages/sidebar/class-configuration/class-configuration.ts", lineNumber: 52 });
})();
export {
  ClassConfiguration
};
//# sourceMappingURL=class-configuration-WENRJU3C.mjs.map
