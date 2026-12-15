import {
  require_sweetalert2_all
} from "./chunk-SKVDHAIO.js";
import {
  Router,
  RouterModule
} from "./chunk-44UFVB5N.js";
import {
  StudentService
} from "./chunk-OBC5STN4.js";
import {
  ClassProgramService
} from "./chunk-SY4AUN3Q.js";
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
  CommonModule,
  Component,
  NgForOf,
  NgIf,
  __toESM,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-ESIZJ7JC.js";

// src/app/pages/registration/registration.ts
var import_sweetalert2 = __toESM(require_sweetalert2_all());
function Registration_div_38_small_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Umur: ", ctx_r1.calculateAge(), " tahun");
  }
}
function Registration_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "h2");
    \u0275\u0275text(2, "\u{1F4CB} Data Pribadi Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 20);
    \u0275\u0275text(4, "Lengkapi informasi pribadi siswa dengan benar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 21)(6, "label");
    \u0275\u0275text(7, "ID Siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_38_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.studentId, $event) || (ctx_r1.studentForm.studentId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "small");
    \u0275\u0275text(10, "ID akan digenerate otomatis");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 21)(12, "label");
    \u0275\u0275text(13, "Nama Lengkap *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_38_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.fullName, $event) || (ctx_r1.studentForm.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 21)(16, "label");
    \u0275\u0275text(17, "Nama Panggilan *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 24);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_38_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.shortName, $event) || (ctx_r1.studentForm.shortName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "small");
    \u0275\u0275text(20, "Nama panggilan singkat untuk identifikasi di kelas");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 25)(22, "div", 21)(23, "label");
    \u0275\u0275text(24, "Tanggal Lahir *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_38_Template_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.dateOfBirth, $event) || (ctx_r1.studentForm.dateOfBirth = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, Registration_div_38_small_26_Template, 2, 1, "small", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 21)(28, "label");
    \u0275\u0275text(29, "Jenis Kelamin *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "select", 28);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_38_Template_select_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.gender, $event) || (ctx_r1.studentForm.gender = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(31, "option", 29);
    \u0275\u0275text(32, "Pilih Jenis Kelamin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "option", 30);
    \u0275\u0275text(34, "Laki-laki");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "option", 31);
    \u0275\u0275text(36, "Perempuan");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.studentId);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.fullName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.shortName);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.dateOfBirth);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.calculateAge() > 0);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.gender);
  }
}
function Registration_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "h2");
    \u0275\u0275text(2, "\u{1F468}\u200D\u{1F469}\u200D\u{1F467} Data Orang Tua / Wali");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 20);
    \u0275\u0275text(4, "Informasi orang tua atau wali siswa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 21)(6, "label");
    \u0275\u0275text(7, "Nama Orang Tua / Wali *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_39_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.parentName, $event) || (ctx_r1.studentForm.parentName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 25)(10, "div", 21)(11, "label");
    \u0275\u0275text(12, "Nomor Telepon / WhatsApp *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 33);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_39_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.phone, $event) || (ctx_r1.studentForm.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "small");
    \u0275\u0275text(15, "Format: 10-15 digit angka (untuk notifikasi WhatsApp)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 21)(17, "label");
    \u0275\u0275text(18, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 34);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_39_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.email, $event) || (ctx_r1.studentForm.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 21)(21, "label");
    \u0275\u0275text(22, "Alamat Lengkap *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "textarea", 35);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_39_Template_textarea_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.address, $event) || (ctx_r1.studentForm.address = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.parentName);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.phone);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.email);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.address);
  }
}
function Registration_div_40_option_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prog_r5 = ctx.$implicit;
    \u0275\u0275property("value", prog_r5.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", prog_r5.icon, " ", prog_r5.name, "", prog_r5.categoryLabel ? " - " + prog_r5.categoryLabel : "", " ");
  }
}
function Registration_div_40_option_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r6 = ctx.$implicit;
    \u0275\u0275property("value", category_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r6, " ");
  }
}
function Registration_div_40_small_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1, "Pilih tipe program terlebih dahulu");
    \u0275\u0275elementEnd();
  }
}
function Registration_div_40_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 54)(2, "h3");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 55);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 56)(7, "span", 57)(8, "strong");
    \u0275\u0275text(9, "\u{1F465} Jumlah Siswa:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 57)(12, "strong");
    \u0275\u0275text(13, "\u23F1\uFE0F Durasi:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getProgramTitle());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getProgramDescription());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getProgramParticipants(), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getProgramDuration(), " ");
  }
}
function Registration_div_40_div_51_div_4_li_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r7.name);
  }
}
function Registration_div_40_div_51_div_4_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 63);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prog_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(prog_r8.badge);
  }
}
function Registration_div_40_div_51_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p")(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "ul");
    \u0275\u0275template(7, Registration_div_40_div_51_div_4_li_7_Template, 2, 1, "li", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, Registration_div_40_div_51_div_4_p_8_Template, 2, 1, "p", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prog_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r1.getInfoCardClass(prog_r8.code));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", prog_r8.icon, " ", prog_r8.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", prog_r8.participants || prog_r8.categoryLabel, " | ", prog_r8.duration || "60 menit");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", prog_r8.categories);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", prog_r8.badge);
  }
}
function Registration_div_40_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "h3");
    \u0275\u0275text(2, "\u{1F4DA} Informasi Semua Program:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 59);
    \u0275\u0275template(4, Registration_div_40_div_51_div_4_Template, 9, 8, "div", 60);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.homePrograms());
  }
}
function Registration_div_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "h2");
    \u0275\u0275text(2, "\u{1F3CA}\u200D\u2642\uFE0F Pilihan Program Renang");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 20);
    \u0275\u0275text(4, "Pilih program dan kategori yang sesuai dengan kebutuhan Anda");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 25)(6, "div", 21)(7, "label");
    \u0275\u0275text(8, "Tipe Program *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "select", 36);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_40_Template_select_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.programType, $event) || (ctx_r1.studentForm.programType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function Registration_div_40_Template_select_change_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onProgramTypeChange());
    });
    \u0275\u0275elementStart(10, "option", 29);
    \u0275\u0275text(11, "Pilih Tipe Program");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, Registration_div_40_option_12_Template, 2, 4, "option", 37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 21)(14, "label");
    \u0275\u0275text(15, "Kategori Program *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "select", 38);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_40_Template_select_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.programCategory, $event) || (ctx_r1.studentForm.programCategory = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(17, "option", 29);
    \u0275\u0275text(18, "Pilih Kategori");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, Registration_div_40_option_19_Template, 2, 2, "option", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, Registration_div_40_small_20_Template, 2, 0, "small", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, Registration_div_40_div_21_Template, 15, 4, "div", 39);
    \u0275\u0275elementStart(22, "div", 25)(23, "div", 21)(24, "label");
    \u0275\u0275text(25, "Lokasi Kolam ");
    \u0275\u0275elementStart(26, "span", 40);
    \u0275\u0275text(27, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "input", 41);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_40_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.poolLocation, $event) || (ctx_r1.studentForm.poolLocation = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 21)(30, "label");
    \u0275\u0275text(31, "Hari Latihan Pilihan *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "select", 42);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_40_Template_select_ngModelChange_32_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.trainingDay, $event) || (ctx_r1.studentForm.trainingDay = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(33, "option", 29);
    \u0275\u0275text(34, "Pilih Hari");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "option", 43);
    \u0275\u0275text(36, "Senin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "option", 44);
    \u0275\u0275text(38, "Selasa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "option", 45);
    \u0275\u0275text(40, "Rabu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "option", 46);
    \u0275\u0275text(42, "Kamis");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "option", 47);
    \u0275\u0275text(44, "Jumat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "option", 48);
    \u0275\u0275text(46, "Sabtu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "option", 49);
    \u0275\u0275text(48, "Minggu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "option", 50);
    \u0275\u0275text(50, "Fleksibel");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(51, Registration_div_40_div_51_Template, 5, 1, "div", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.programType);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.registrationPrograms());
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.programCategory);
    \u0275\u0275property("disabled", !ctx_r1.studentForm.programType);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getAvailableCategories());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.studentForm.programType);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.studentForm.programType);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.poolLocation);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.trainingDay);
    \u0275\u0275advance(19);
    \u0275\u0275property("ngIf", ctx_r1.homePrograms().length > 0);
  }
}
function Registration_div_41_div_41_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 90)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const term_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(term_r11.content);
  }
}
function Registration_div_41_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 85)(1, "div", 86);
    \u0275\u0275listener("click", function Registration_div_41_div_41_Template_div_click_1_listener() {
      const term_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleTermExpand(term_r11.id));
    });
    \u0275\u0275elementStart(2, "span", 87)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 88);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, Registration_div_41_div_41_div_8_Template, 3, 1, "div", 89);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const term_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Poin ", term_r11.id, ":");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", term_r11.title, " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("expanded", ctx_r1.isTermExpanded(term_r11.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isTermExpanded(term_r11.id) ? "\u25BC" : "\u25B6", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isTermExpanded(term_r11.id));
  }
}
function Registration_div_41_small_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 91);
    \u0275\u0275text(1, " \u26A0\uFE0F Anda harus menyetujui syarat & ketentuan untuk melanjutkan pendaftaran ");
    \u0275\u0275elementEnd();
  }
}
function Registration_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "h2");
    \u0275\u0275text(2, "\u{1F3E5} Informasi Kesehatan & Syarat Ketentuan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 20);
    \u0275\u0275text(4, "Informasi tambahan dan persetujuan syarat & ketentuan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 21)(6, "label");
    \u0275\u0275text(7, "Kondisi Kesehatan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "textarea", 64);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_41_Template_textarea_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.healthCondition, $event) || (ctx_r1.studentForm.healthCondition = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "small");
    \u0275\u0275text(10, "Informasi penting untuk keselamatan siswa");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 21)(12, "label");
    \u0275\u0275text(13, "Alergi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "textarea", 65);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_41_Template_textarea_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.allergies, $event) || (ctx_r1.studentForm.allergies = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 21)(16, "label");
    \u0275\u0275text(17, "Bagaimana mengetahui informasi Lafi? *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "select", 66);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_41_Template_select_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.knownFrom, $event) || (ctx_r1.studentForm.knownFrom = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(19, "option", 29);
    \u0275\u0275text(20, "Pilih Sumber Informasi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option", 67);
    \u0275\u0275text(22, "\u{1F4F1} Instagram (@lafiswimmingacademy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option", 68);
    \u0275\u0275text(24, "\u{1F3B5} TikTok (@lafiswimmingacademy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "option", 69);
    \u0275\u0275text(26, "f Facebook");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "option", 70);
    \u0275\u0275text(28, "\u{1F4AC} Rekomendasi WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "option", 71);
    \u0275\u0275text(30, "\u{1F465} Teman / Keluarga");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "option", 72);
    \u0275\u0275text(32, "\u{1F50D} Google Search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "option", 73);
    \u0275\u0275text(34, "\u{1F4E2} Iklan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "option", 74);
    \u0275\u0275text(36, "Lainnya");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 75)(38, "h3");
    \u0275\u0275text(39, "\u{1F4DC} Syarat & Ketentuan Lafi Swimming Academy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 76);
    \u0275\u0275template(41, Registration_div_41_div_41_Template, 9, 6, "div", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 78);
    \u0275\u0275listener("click", function Registration_div_41_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openTermsModal());
    });
    \u0275\u0275text(43, " \u{1F4D6} Lihat Semua Syarat & Ketentuan ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 79)(45, "label", 80)(46, "input", 81);
    \u0275\u0275twoWayListener("ngModelChange", function Registration_div_41_Template_input_ngModelChange_46_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.studentForm.agreedTerms, $event) || (ctx_r1.studentForm.agreedTerms = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "span");
    \u0275\u0275text(48, " Saya telah membaca dan menyetujui ");
    \u0275\u0275elementStart(49, "strong");
    \u0275\u0275text(50, "Syarat & Ketentuan Lafi Swimming Academy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(51, Registration_div_41_small_51_Template, 2, 0, "small", 82);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 83)(53, "strong");
    \u0275\u0275text(54, "\u2728 Data Siap untuk Dikirim!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "p");
    \u0275\u0275text(56, "Setelah Anda mengklik tombol di bawah, data pendaftaran akan dikirim langsung ke WhatsApp admin Lafi Swimming Academy melalui nomor ");
    \u0275\u0275elementStart(57, "strong");
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "p", 84);
    \u0275\u0275text(60, " \u2713 Admin akan membalas dalam hitungan menit untuk konsultasi lengkap ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.healthCondition);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.allergies);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.knownFrom);
    \u0275\u0275advance(23);
    \u0275\u0275property("ngForOf", ctx_r1.termsAndConditions);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.studentForm.agreedTerms);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", !ctx_r1.studentForm.agreedTerms);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.studentForm.phone);
  }
}
function Registration_button_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275listener("click", function Registration_button_43_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevStep());
    });
    \u0275\u0275text(1, " \u2190 Sebelumnya ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isLoading);
  }
}
function Registration_button_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function Registration_button_44_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextStep());
    });
    \u0275\u0275text(1, " Selanjutnya \u2192 ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isLoading);
  }
}
function Registration_button_45_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2713 Daftar Sekarang");
    \u0275\u0275elementEnd();
  }
}
function Registration_button_45_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u23F3 Memproses...");
    \u0275\u0275elementEnd();
  }
}
function Registration_button_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 94);
    \u0275\u0275listener("click", function Registration_button_45_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitRegistration());
    });
    \u0275\u0275template(1, Registration_button_45_span_1_Template, 2, 0, "span", 27)(2, Registration_button_45_span_2_Template, 2, 0, "span", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.isSubmitDisabled());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isLoading);
  }
}
var Registration = class _Registration {
  studentService = inject(StudentService);
  classProgramService = inject(ClassProgramService);
  router = inject(Router);
  isLoading = false;
  currentStep = 1;
  totalSteps = 4;
  // ==================== PROGRAM CONFIGURATION (DINAMIS DARI ADMIN) ====================
  registrationPrograms = this.classProgramService.registrationClasses;
  homePrograms = this.classProgramService.homeClasses;
  // ==================== TERMS & CONDITIONS ====================
  termsAndConditions = [
    {
      id: 1,
      title: "Persyaratan Pakaian & Perlengkapan",
      content: "Memakai pakaian renang, membawa kacamata renang sendiri, wajib memakai Popok Berenang (Khusus Baby Swim)."
    },
    {
      id: 2,
      title: "Kebijakan Keterlambatan",
      content: "Jika ada keterlambatan wajib menghubungi admin, agar ada tambahan waktu di pertemuan berikutnya. Jika saat keterlambatan tidak ada konfirmasi, maka tidak ada tambahan waktu di pertemuan berikutnya."
    },
    {
      id: 3,
      title: "Syarat Tambahan Waktu",
      content: "Tambahan waktu berlaku jika ada keterlambatan kedatangan dengan ijin dan cuaca buruk (hujan deras) diluar dari hal yang dijelaskan tersebut maka tidak ada tambahan waktu."
    },
    {
      id: 4,
      title: "Kewajiban Siswa Monthly",
      content: "Untuk siswa Monthly wajib mengikuti kelas 4x/8x pertemuan dalam 30 Hari/1 bulan."
    },
    {
      id: 5,
      title: "Kebijakan Jadwal & Pembayaran",
      content: "Bila sudah menentukan jadwal dan melakukan pembayaran, maka jadwal tidak dapat dirubah dan pembayaran tidak dapat dikembalikan."
    },
    {
      id: 6,
      title: "Konfirmasi Ketidakhadiran",
      content: "Jika ada ijin / tidak masuk wajib konfirmasi 2 jam sebelumnya, agar mendapat jadwal di lain hari nya (Untuk siswa Monthly)."
    },
    {
      id: 7,
      title: "Hukuman Ketidakhadiran Tanpa Konfirmasi",
      content: "Jika tidak ada konfirmasi maka jadwal pada hari itu hangus dan tidak dapat di ganti di lain hari (Untuk siswa Monthly)."
    },
    {
      id: 8,
      title: "Metode & Rekening Pembayaran",
      content: "Pembayaran hanya melalui rekening A.n Luthfi Dwi Agus - (BNI *524594293*)  - (BCA  673-309-9459 ). Transfer pembayaran selain pada nomer dan nama rekening tersebut, pihak kami tidak bertanggung jawab atas segala penipuan yang mengatas namakan LAFI Swimming Academy."
    }
  ];
  // ==================== CONFIGURATION ARRAYS ====================
  trainingDays = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu", "Fleksibel"];
  poolLocations = [
    "Jl. Raya Lidah Kulon No.309 (Utama)",
    "Lokasi Cabang (Jika tersedia)"
  ];
  knownFromSources = [
    "Instagram",
    "TikTok",
    "Facebook",
    "WhatsApp",
    "Teman/Keluarga",
    "Google",
    "Iklan",
    "Lainnya"
  ];
  // ==================== FORM DATA ====================
  studentForm = {
    studentId: this.generateStudentId(),
    fullName: "",
    shortName: "",
    dateOfBirth: /* @__PURE__ */ new Date(),
    gender: "Laki-laki",
    parentName: "",
    phone: "",
    email: "",
    address: "",
    programType: "private",
    programCategory: void 0,
    poolLocation: "",
    trainingDay: "",
    healthCondition: "",
    allergies: "",
    knownFrom: void 0,
    agreedTerms: false,
    agreedNotification: false,
    registrationDate: /* @__PURE__ */ new Date(),
    status: "Aktif"
  };
  selectedFile = null;
  photoPreview = null;
  expandedTerms = /* @__PURE__ */ new Set();
  ngOnInit() {
    window.scrollTo(0, 0);
    this.classProgramService.loadPublicClasses().subscribe(() => {
      const available = this.registrationPrograms();
      if (available.length > 0 && !available.some((p) => p.code === this.studentForm.programType)) {
        this.studentForm.programType = available[0].code;
        this.studentForm.programCategory = void 0;
      }
    });
  }
  // ==================== TERMS & CONDITIONS METHODS ====================
  toggleTermExpand(termId) {
    if (this.expandedTerms.has(termId)) {
      this.expandedTerms.delete(termId);
    } else {
      this.expandedTerms.add(termId);
    }
  }
  isTermExpanded(termId) {
    return this.expandedTerms.has(termId);
  }
  openTermsModal() {
    const termsHTML = this.buildTermsHTML();
    import_sweetalert2.default.fire({
      title: "\u{1F4DC} Syarat & Ketentuan Lengkap",
      html: termsHTML,
      width: "90%",
      confirmButtonText: "Tutup",
      confirmButtonColor: "#4a90e2",
      allowOutsideClick: false,
      didOpen: (modalElement) => {
        const htmlContainer = modalElement.querySelector(".swal2-html-container");
        if (htmlContainer) {
          htmlContainer.style.textAlign = "left";
          htmlContainer.style.maxHeight = "70vh";
          htmlContainer.style.overflowY = "auto";
          htmlContainer.style.padding = "0";
        }
        const styleSheet = document.createElement("style");
        styleSheet.textContent = `
          .swal2-html-container {
            max-height: 70vh !important;
            overflow-y: auto !important;
          }
          .swal2-html-container::-webkit-scrollbar {
            width: 6px;
          }
          .swal2-html-container::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          .swal2-html-container::-webkit-scrollbar-thumb {
            background: #4a90e2;
            border-radius: 10px;
          }
          .swal2-html-container::-webkit-scrollbar-thumb:hover {
            background: #357abd;
          }
        `;
        document.head.appendChild(styleSheet);
      }
    });
  }
  buildTermsHTML() {
    let html = '<div class="terms-content" style="text-align: left; font-size: 14px; padding: 0;">';
    this.termsAndConditions.forEach((term, index) => {
      html += `
        <div style="margin-bottom: 15px; padding: 12px 15px; border-left: 3px solid #4a90e2; background-color: #f9f9f9; border-radius: 4px;">
          <strong style="color: #4a90e2; font-size: 15px;">Poin ${index + 1}: ${this.escapeHtml(term.title)}</strong>
          <p style="margin: 8px 0 0 0; color: #555; line-height: 1.5; font-size: 13px;">
            ${this.escapeHtml(term.content)}
          </p>
        </div>
      `;
    });
    html += "</div>";
    return html;
  }
  escapeHtml(text) {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return text.replace(/[&<>"']/g, (char) => map[char]);
  }
  // ==================== PROGRAM MANAGEMENT METHODS ====================
  getSelectedProgram() {
    const code = this.studentForm.programType;
    if (!code)
      return void 0;
    return this.registrationPrograms().find((p) => p.code === code) || this.classProgramService.findByCode(code);
  }
  getAvailableCategories() {
    const prog = this.getSelectedProgram();
    if (!prog)
      return [];
    return (prog.categories || []).filter((c) => c.isActive !== false).map((c) => c.name);
  }
  getProgramTitle() {
    const prog = this.getSelectedProgram();
    if (!prog)
      return "";
    return prog.categoryLabel ? `${prog.name} - ${prog.categoryLabel}` : prog.name;
  }
  getProgramDescription() {
    return this.getSelectedProgram()?.description || "";
  }
  getProgramDuration() {
    return this.getSelectedProgram()?.duration || "60 menit";
  }
  getProgramParticipants() {
    const prog = this.getSelectedProgram();
    return prog?.participants || prog?.categoryLabel || "-";
  }
  getInfoCardClass(code) {
    if (code === "baby")
      return "info-card baby";
    if (code === "private")
      return "info-card private";
    if (code === "semiPrivate")
      return "info-card semi-private";
    if (code === "group")
      return "info-card group";
    return "info-card private";
  }
  onProgramTypeChange() {
    this.studentForm.programCategory = void 0;
  }
  // ==================== PHOTO UPLOAD METHODS ====================
  onFileSelected(event) {
    const file = event.target.files[0];
    if (!file)
      return;
    if (!file.type.match(/image\/(jpeg|jpg|png|gif|webp)/)) {
      import_sweetalert2.default.fire({
        icon: "error",
        title: "Format Tidak Valid",
        text: "Gunakan format JPEG, PNG, GIF, atau WEBP",
        confirmButtonColor: "#4a90e2"
      });
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      import_sweetalert2.default.fire({
        icon: "error",
        title: "Ukuran Terlalu Besar",
        text: "Maksimal ukuran file 5MB",
        confirmButtonColor: "#4a90e2"
      });
      event.target.value = "";
      return;
    }
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.photoPreview = e.target.result;
    };
    reader.readAsDataURL(file);
  }
  clearPhoto() {
    this.selectedFile = null;
    this.photoPreview = null;
  }
  // ==================== NAVIGATION METHODS ====================
  nextStep() {
    if (this.validateCurrentStep()) {
      if (this.currentStep < this.totalSteps) {
        this.currentStep++;
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }
  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
  // ==================== VALIDATION METHODS ====================
  validateCurrentStep() {
    switch (this.currentStep) {
      case 1:
        return this.validateStep1();
      case 2:
        return this.validateStep2();
      case 3:
        return this.validateStep3();
      case 4:
        return this.validateStep4();
      default:
        return false;
    }
  }
  validateStep1() {
    if (!this.studentForm.fullName || this.studentForm.fullName.trim() === "") {
      this.showError("Nama lengkap harus diisi");
      return false;
    }
    if (!this.studentForm.shortName || this.studentForm.shortName.trim() === "") {
      this.showError("Nama lengkap harus diisi");
      return false;
    }
    if (!this.studentForm.dateOfBirth) {
      this.showError("Tanggal lahir harus diisi");
      return false;
    }
    if (!this.studentForm.gender) {
      this.showError("Jenis kelamin harus dipilih");
      return false;
    }
    return true;
  }
  validateStep2() {
    if (!this.studentForm.parentName || this.studentForm.parentName.trim() === "") {
      this.showError("Nama orang tua/wali harus diisi");
      return false;
    }
    if (!this.studentForm.phone || this.studentForm.phone.trim() === "") {
      this.showError("Nomor telepon harus diisi");
      return false;
    }
    const phoneStr = this.studentForm.phone.toString().replace(/\D/g, "");
    if (phoneStr.length < 10 || phoneStr.length > 15) {
      this.showError("Nomor telepon tidak valid (10-15 digit)");
      return false;
    }
    if (!this.studentForm.address || this.studentForm.address.trim() === "") {
      this.showError("Alamat harus diisi");
      return false;
    }
    return true;
  }
  validateStep3() {
    if (!this.studentForm.programType || this.studentForm.programType.trim() === "") {
      this.showError("Tipe program harus dipilih");
      return false;
    }
    if (!this.studentForm.programCategory || this.studentForm.programCategory.trim() === "") {
      this.showError("Kategori program harus dipilih");
      return false;
    }
    if (!this.studentForm.poolLocation || this.studentForm.poolLocation.trim() === "") {
      this.showError("Lokasi kolam harus dipilih");
      return false;
    }
    if (!this.studentForm.trainingDay || this.studentForm.trainingDay.trim() === "") {
      this.showError("Hari latihan harus dipilih");
      return false;
    }
    return true;
  }
  validateStep4() {
    if (!this.studentForm.knownFrom || this.studentForm.knownFrom.trim() === "") {
      this.showError("Sumber informasi harus dipilih");
      return false;
    }
    if (!this.studentForm.agreedTerms) {
      this.showError("Anda harus menyetujui Syarat & Ketentuan terlebih dahulu");
      return false;
    }
    return true;
  }
  // ==================== SUBMIT METHODS ====================
  isSubmitDisabled() {
    return !this.studentForm.agreedTerms || this.isLoading;
  }
  submitRegistration() {
    if (!this.validateCurrentStep()) {
      return;
    }
    import_sweetalert2.default.fire({
      title: "Konfirmasi Pendaftaran",
      html: `
        <div style="text-align: left;">
          <p>Apakah data berikut sudah benar?</p>
          <p><strong>Nama:</strong> ${this.studentForm.fullName}</p>
          <p><strong>Program:</strong> ${this.getProgramTitle()}</p>
          <p><strong>Kategori:</strong> ${this.studentForm.programCategory}</p>
          <p><strong>Durasi:</strong> ${this.getProgramDuration()}</p>
          <p><strong>Lokasi:</strong> ${this.studentForm.poolLocation}</p>
          <p><strong>Hari Latihan:</strong> ${this.studentForm.trainingDay}</p>
        </div>
      `,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#4a90e2",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Ya, Daftar Sekarang",
      cancelButtonText: "Cek Lagi"
    }).then((result) => {
      if (result.isConfirmed) {
        this.processRegistration();
      }
    });
  }
  processRegistration() {
    this.isLoading = true;
    import_sweetalert2.default.fire({
      title: "Memproses Pendaftaran...",
      html: "Mohon tunggu sebentar",
      allowOutsideClick: false,
      didOpen: () => {
        import_sweetalert2.default.showLoading();
      }
    });
    const formattedData = {
      studentId: this.studentForm.studentId,
      fullName: this.studentForm.fullName?.trim(),
      shortName: this.studentForm.shortName?.trim(),
      dateOfBirth: new Date(this.studentForm.dateOfBirth).toISOString().split("T")[0],
      gender: this.studentForm.gender,
      parentName: this.studentForm.parentName?.trim(),
      phone: this.studentForm.phone?.toString().trim(),
      email: this.studentForm.email?.trim() || void 0,
      address: this.studentForm.address?.trim(),
      programType: this.studentForm.programType,
      programCategory: this.studentForm.programCategory,
      poolLocation: this.studentForm.poolLocation,
      trainingDay: this.studentForm.trainingDay,
      healthCondition: this.studentForm.healthCondition?.trim() || void 0,
      allergies: this.studentForm.allergies?.trim() || void 0,
      knownFrom: this.studentForm.knownFrom,
      registrationDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      status: "Aktif"
    };
    console.log("\u{1F4E4} Sending student data:", formattedData);
    this.studentService.createStudent(formattedData).subscribe({
      next: (student) => {
        console.log("\u2705 Student created:", student);
        if (this.selectedFile && student._id) {
          this.uploadPhoto(student._id, student);
        } else {
          this.openWhatsApp(student);
        }
      },
      error: (error) => {
        console.error("\u274C Registration error:", error);
        this.isLoading = false;
        let errorMessage = "Terjadi kesalahan. Silakan coba lagi.";
        if (error.error?.errors) {
          if (Array.isArray(error.error.errors)) {
            errorMessage = error.error.errors.join(", ");
          } else {
            errorMessage = error.error.errors;
          }
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        } else if (error.message) {
          errorMessage = error.message;
        }
        import_sweetalert2.default.fire({
          icon: "error",
          title: "Pendaftaran Gagal",
          html: `<p>${errorMessage}</p>`,
          confirmButtonColor: "#4a90e2"
        });
      }
    });
  }
  uploadPhoto(studentId, student) {
    if (!this.selectedFile) {
      this.openWhatsApp(student);
      return;
    }
    this.studentService.uploadPhoto(studentId, this.selectedFile).subscribe({
      next: () => {
        console.log("\u2705 Photo uploaded successfully");
        this.openWhatsApp(student);
      },
      error: (error) => {
        console.error("\u274C Photo upload error:", error);
        this.openWhatsApp(student);
      }
    });
  }
  // ==================== WHATSAPP METHODS ====================
  openWhatsApp(student) {
    this.isLoading = false;
    const message = this.buildStudentMessage(student);
    const lafiPhone = "6282140044677";
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${lafiPhone}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
    console.log("\u{1F4F1} Opening WhatsApp");
    import_sweetalert2.default.fire({
      icon: "success",
      title: "Pendaftaran Berhasil! \u{1F389}",
      html: `
        <div style="text-align: center;">
          <p>Selamat datang <strong>${student.fullName}</strong>!</p>
          <p style="margin: 15px 0;">ID Siswa: <strong style="color: #4a90e2;">${student.studentId}</strong></p>
          <p style="margin: 10px 0; color: #666;"><strong>Program:</strong> ${this.studentForm.programCategory}</p>
          <p style="margin: 10px 0; color: #666;"><strong>Durasi:</strong> ${this.getProgramDuration()}</p>
          
          <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 15px 0; color: #856404;">
            <strong>\u{1F4DE} Langkah Selanjutnya:</strong>
            <p style="margin: 10px 0; font-size: 14px;">
              Hubungi admin Lafi Swimming Academy via WhatsApp untuk:
            </p>
            <ul style="text-align: left; display: inline-block; margin: 10px 0;">
              <li>\u2713 Konsultasi program yang sesuai</li>
              <li>\u2713 Jadwal kelas yang fleksibel</li>
              <li>\u2713 Informasi harga dan paket</li>
              <li>\u2713 Proses pendaftaran lanjutan</li>
            </ul>
          </div>
          
          <p style="font-size: 14px; color: #666; margin-top: 15px;">
            Admin kami siap membantu Anda mendapatkan pengalaman terbaik
          </p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonColor: "#25D366",
      cancelButtonColor: "#4a90e2",
      confirmButtonText: "\u{1F4AC} Chat WhatsApp Admin Lafi",
      cancelButtonText: "Kembali ke Beranda"
    }).then((result) => {
      if (result.isConfirmed) {
        window.open(whatsappUrl, "_blank");
      }
      setTimeout(() => {
        this.router.navigate(["/"]);
      }, 500);
    });
  }
  buildStudentMessage(student) {
    return `Halo Admin Lafi Swimming Academy! \u{1F44B}

Saya telah menyelesaikan pendaftaran online dan ingin berkonsultasi lebih lanjut.

*\u{1F4CB} DATA SISWA:*
\u{1F464} Nama: ${student.fullName}
\u{1F382} Tanggal Lahir: ${this.formatDate(student.dateOfBirth)}
\u{1F476} Umur: ${this.calculateAge()} tahun
\u{1F9EC} Jenis Kelamin: ${student.gender}
\u{1F4DE} Kontak: ${student.phone}

*\u{1F468}\u200D\u{1F469}\u200D\u{1F467} DATA ORANG TUA/WALI:*
Nama: ${student.parentName}
Alamat: ${student.address}

*\u{1F3CA} PROGRAM YANG DIMINATI:*
Program: ${this.getProgramTitle()}
Kategori: ${student.programCategory}
Hari Pilihan: ${student.trainingDay}
Lokasi: ${student.poolLocation}

*\u{1F3E5} INFORMASI KESEHATAN:*
Kondisi: ${student.healthCondition || "-"}
Alergi: ${student.allergies || "-"}

*\u{1F4AC} SAYA INGIN BERKONSULTASI TENTANG:*
1\uFE0F\u20E3 Konfirmasi jadwal yang sesuai
2\uFE0F\u20E3 Informasi harga dan paket
3\uFE0F\u20E3 Proses pendaftaran lanjutan
4\uFE0F\u20E3 Pertanyaan tambahan

Terima kasih. Saya menunggu respons dari admin Lafi Swimming Academy. \u{1F64F}`;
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
  // ==================== UTILITY METHODS ====================
  showError(message) {
    import_sweetalert2.default.fire({
      icon: "warning",
      title: "Perhatian",
      text: message,
      confirmButtonColor: "#4a90e2"
    });
  }
  generateStudentId() {
    const prefix = "LS";
    const date = /* @__PURE__ */ new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const random = Math.floor(Math.random() * 1e4).toString().padStart(4, "0");
    return `${prefix}${year}${month}${random}`;
  }
  calculateAge() {
    if (!this.studentForm.dateOfBirth)
      return 0;
    const today = /* @__PURE__ */ new Date();
    const birthDate = new Date(this.studentForm.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || monthDiff === 0 && today.getDate() < birthDate.getDate()) {
      age--;
    }
    return Math.max(0, age);
  }
  backToHome() {
    this.router.navigate(["/"]);
  }
  static \u0275fac = function Registration_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Registration)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Registration, selectors: [["app-registration"]], decls: 52, vars: 27, consts: [[1, "registration-container"], [1, "registration-header"], [1, "back-button", 3, "click"], [1, "header-content"], [1, "logo"], [1, "progress-container"], [1, "progress-steps"], [1, "step"], [1, "step-number"], [1, "step-label"], [1, "step-line"], [1, "form-container"], [1, "registration-form"], ["class", "form-step", 4, "ngIf"], [1, "form-actions"], ["type", "button", "class", "btn-secondary", 3, "disabled", "click", 4, "ngIf"], ["type", "button", "class", "btn-primary", 3, "disabled", "click", 4, "ngIf"], ["type", "button", "class", "btn-submit", 3, "disabled", "click", 4, "ngIf"], [1, "registration-footer"], [1, "form-step"], [1, "step-description"], [1, "form-group"], ["type", "text", "name", "studentId", "readonly", "", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "fullName", "placeholder", "Masukkan nama lengkap", "required", "", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "shortName", "placeholder", "Contoh: Andi, Budi, dll", "required", "", 3, "ngModelChange", "ngModel"], [1, "form-row"], ["type", "date", "name", "dateOfBirth", "required", "", 3, "ngModelChange", "ngModel"], [4, "ngIf"], ["name", "gender", "required", "", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "Laki-laki"], ["value", "Perempuan"], ["type", "text", "name", "parentName", "placeholder", "Nama lengkap orang tua/wali", "required", "", 3, "ngModelChange", "ngModel"], ["type", "tel", "name", "phone", "placeholder", "08xxxxxxxxxx", "required", "", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "email", "placeholder", "email@example.com", 3, "ngModelChange", "ngModel"], ["name", "address", "rows", "4", "placeholder", "Jalan, Kelurahan, Kecamatan, Kota", "required", "", 3, "ngModelChange", "ngModel"], ["name", "programType", "required", "", 3, "ngModelChange", "change", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["name", "programCategory", "required", "", 3, "ngModelChange", "ngModel", "disabled"], ["class", "program-details", 4, "ngIf"], [1, "required-asterisk"], ["type", "text", "name", "poolLocation", "placeholder", "Contoh: Kolam Renang Lidah Kulon, Jl. Raya Lidah Kulon No.309", "required", "", 3, "ngModelChange", "ngModel"], ["name", "trainingDay", "required", "", 3, "ngModelChange", "ngModel"], ["value", "Senin"], ["value", "Selasa"], ["value", "Rabu"], ["value", "Kamis"], ["value", "Jumat"], ["value", "Sabtu"], ["value", "Minggu"], ["value", "Fleksibel"], ["class", "program-info", 4, "ngIf"], [3, "value"], [1, "program-details"], [1, "detail-card"], [1, "detail-description"], [1, "detail-info"], [1, "info-item"], [1, "program-info"], [1, "info-cards"], [3, "class", 4, "ngFor", "ngForOf"], [4, "ngFor", "ngForOf"], ["style", "font-size: 11px; color: #2980b9; margin-top: 8px;", 4, "ngIf"], [2, "font-size", "11px", "color", "#2980b9", "margin-top", "8px"], ["name", "healthCondition", "rows", "3", "placeholder", "Riwayat penyakit atau kondisi kesehatan khusus (opsional)", 3, "ngModelChange", "ngModel"], ["name", "allergies", "rows", "3", "placeholder", "Alergi makanan, obat, atau lainnya (opsional)", 3, "ngModelChange", "ngModel"], ["name", "knownFrom", "required", "", 3, "ngModelChange", "ngModel"], ["value", "Instagram"], ["value", "TikTok"], ["value", "Facebook"], ["value", "WhatsApp"], ["value", "Teman/Keluarga"], ["value", "Google"], ["value", "Iklan"], ["value", "Lainnya"], [1, "terms-section"], [1, "terms-accordion"], ["class", "term-item", 4, "ngFor", "ngForOf"], ["type", "button", 1, "btn-view-terms", 3, "click"], [1, "agreement-checkbox"], [1, "checkbox-label"], ["type", "checkbox", "name", "agreedTerms", 3, "ngModelChange", "ngModel"], ["class", "warning-text", 4, "ngIf"], [1, "info-box", "success"], [2, "margin-top", "10px", "font-size", "13px", "color", "#27ae60"], [1, "term-item"], [1, "term-header", 3, "click"], [1, "term-indicator"], [1, "term-icon"], ["class", "term-content", 4, "ngIf"], [1, "term-content"], [1, "warning-text"], ["type", "button", 1, "btn-secondary", 3, "click", "disabled"], ["type", "button", 1, "btn-primary", 3, "click", "disabled"], ["type", "button", 1, "btn-submit", 3, "click", "disabled"]], template: function Registration_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function Registration_Template_button_click_2_listener() {
        return ctx.backToHome();
      });
      \u0275\u0275text(3, " \u2190 Kembali ke Beranda ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3)(5, "div", 4);
      \u0275\u0275text(6, "\u{1F3CA}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "h1");
      \u0275\u0275text(8, "Pendaftaran Siswa Baru");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p");
      \u0275\u0275text(10, "Lafi Swimming Academy");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 5)(12, "div", 6)(13, "div", 7)(14, "div", 8);
      \u0275\u0275text(15, "1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 9);
      \u0275\u0275text(17, "Data Pribadi");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(18, "div", 10);
      \u0275\u0275elementStart(19, "div", 7)(20, "div", 8);
      \u0275\u0275text(21, "2");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "div", 9);
      \u0275\u0275text(23, "Data Orang Tua");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(24, "div", 10);
      \u0275\u0275elementStart(25, "div", 7)(26, "div", 8);
      \u0275\u0275text(27, "3");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 9);
      \u0275\u0275text(29, "Program & Info");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(30, "div", 10);
      \u0275\u0275elementStart(31, "div", 7)(32, "div", 8);
      \u0275\u0275text(33, "4");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 9);
      \u0275\u0275text(35, "Kesehatan & Lainnya");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(36, "div", 11)(37, "form", 12);
      \u0275\u0275template(38, Registration_div_38_Template, 37, 6, "div", 13)(39, Registration_div_39_Template, 24, 4, "div", 13)(40, Registration_div_40_Template, 52, 10, "div", 13)(41, Registration_div_41_Template, 61, 7, "div", 13);
      \u0275\u0275elementStart(42, "div", 14);
      \u0275\u0275template(43, Registration_button_43_Template, 2, 1, "button", 15)(44, Registration_button_44_Template, 2, 1, "button", 16)(45, Registration_button_45_Template, 3, 3, "button", 17);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(46, "div", 18)(47, "p");
      \u0275\u0275text(48, "\xA9 2025 Lafi Swimming Academy. All rights reserved.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "p")(50, "small");
      \u0275\u0275text(51, "Data pendaftaran Anda akan diproses oleh admin Lafi Swimming Academy");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275classProp("active", ctx.currentStep >= 1)("completed", ctx.currentStep > 1);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("active", ctx.currentStep > 1);
      \u0275\u0275advance();
      \u0275\u0275classProp("active", ctx.currentStep >= 2)("completed", ctx.currentStep > 2);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("active", ctx.currentStep > 2);
      \u0275\u0275advance();
      \u0275\u0275classProp("active", ctx.currentStep >= 3)("completed", ctx.currentStep > 3);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("active", ctx.currentStep > 3);
      \u0275\u0275advance();
      \u0275\u0275classProp("active", ctx.currentStep >= 4);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", ctx.currentStep === 1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.currentStep === 2);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.currentStep === 3);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.currentStep === 4);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.currentStep > 1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.currentStep < ctx.totalSteps);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.currentStep === ctx.totalSteps);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, RouterModule], styles: ['@charset "UTF-8";\n\n\n\n.registration-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  padding: 2rem 1rem;\n  display: flex;\n  flex-direction: column;\n  color: #1e293b;\n}\n@media (max-width: 768px) {\n  .registration-container[_ngcontent-%COMP%] {\n    padding: 1rem 0.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .registration-container[_ngcontent-%COMP%] {\n    padding: 0.75rem 0;\n  }\n}\n.registration-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 2rem;\n  position: relative;\n  z-index: 100;\n}\n@media (max-width: 768px) {\n  .registration-header[_ngcontent-%COMP%] {\n    margin-bottom: 1.5rem;\n  }\n}\n.registration-header[_ngcontent-%COMP%]   .back-button[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  background: rgba(255, 255, 255, 0.2);\n  color: white;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  padding: 0.75rem 1.5rem;\n  border-radius: 12px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  pointer-events: auto;\n  user-select: none;\n  -webkit-user-select: none;\n  -webkit-tap-highlight-color: transparent;\n  z-index: 101;\n}\n.registration-header[_ngcontent-%COMP%]   .back-button[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.3);\n  transform: translateX(-4px);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}\n.registration-header[_ngcontent-%COMP%]   .back-button[_ngcontent-%COMP%]:active {\n  transform: translateX(-2px);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);\n}\n.registration-header[_ngcontent-%COMP%]   .back-button[_ngcontent-%COMP%]:focus {\n  outline: 2px solid rgba(255, 255, 255, 0.5);\n  outline-offset: 2px;\n}\n@media (max-width: 768px) {\n  .registration-header[_ngcontent-%COMP%]   .back-button[_ngcontent-%COMP%] {\n    position: static;\n    margin-bottom: 1rem;\n    display: inline-block;\n    width: auto;\n    text-align: center;\n    font-size: 0.85rem;\n    padding: 0.5rem 1rem;\n    z-index: auto;\n  }\n}\n@media (max-width: 480px) {\n  .registration-header[_ngcontent-%COMP%]   .back-button[_ngcontent-%COMP%] {\n    position: static;\n    margin-bottom: 0.75rem;\n    display: block;\n    width: 100%;\n    margin-left: 0.5rem;\n    margin-right: 0.5rem;\n    font-size: 0.75rem;\n    padding: 0.5rem 0.75rem;\n    z-index: auto;\n  }\n}\n.registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  margin-bottom: 1rem;\n  animation: _ngcontent-%COMP%_bounce 2s infinite;\n}\n@media (max-width: 768px) {\n  .registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%] {\n    font-size: 3rem;\n  }\n}\n@media (max-width: 480px) {\n  .registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%] {\n    font-size: 2.5rem;\n    margin-bottom: 0.5rem;\n  }\n}\n.registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 2.5rem;\n  font-weight: 700;\n  color: white;\n  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);\n}\n@media (max-width: 768px) {\n  .registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n}\n.registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.25rem;\n  color: rgba(255, 255, 255, 0.9);\n}\n@media (max-width: 768px) {\n  .registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .registration-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n  }\n}\n@keyframes _ngcontent-%COMP%_bounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n.progress-container[_ngcontent-%COMP%] {\n  max-width: 95%;\n  margin: 0 auto 2rem;\n  background: white;\n  border-radius: 12px;\n  padding: 2rem 1.5rem;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  color: #1e293b;\n}\n@media (max-width: 1024px) {\n  .progress-container[_ngcontent-%COMP%] {\n    max-width: 95%;\n    padding: 1.5rem 1rem;\n  }\n}\n@media (max-width: 768px) {\n  .progress-container[_ngcontent-%COMP%] {\n    max-width: 95%;\n    padding: 1.25rem 1rem;\n    margin: 0 auto 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .progress-container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    margin: 0 0.5rem 1rem;\n    padding: 1rem 0.75rem;\n  }\n}\n.progress-steps[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.progress-steps[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  position: relative;\n  z-index: 2;\n}\n.progress-steps[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  background: #f8fafc;\n  color: #64748b;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 1.25rem;\n  border: 3px solid #e2e8f0;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n@media (max-width: 768px) {\n  .progress-steps[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n    width: 45px;\n    height: 45px;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .progress-steps[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n    width: 40px;\n    height: 40px;\n    font-size: 0.9rem;\n    border-width: 2px;\n  }\n}\n.progress-steps[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #64748b;\n  transition: all 0.2s ease;\n}\n@media (max-width: 768px) {\n  .progress-steps[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .progress-steps[_ngcontent-%COMP%]   .step[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n    font-size: 0.65rem;\n    display: none;\n  }\n}\n.progress-steps[_ngcontent-%COMP%]   .step.active[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n  color: white;\n  border-color: #0ea5e9;\n  transform: scale(1.1);\n  box-shadow: 0 0 20px rgba(14, 165, 233, 0.4);\n}\n.progress-steps[_ngcontent-%COMP%]   .step.active[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  color: #0ea5e9;\n}\n.progress-steps[_ngcontent-%COMP%]   .step.completed[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: white;\n  border-color: #10b981;\n}\n.progress-steps[_ngcontent-%COMP%]   .step.completed[_ngcontent-%COMP%]   .step-number[_ngcontent-%COMP%]::after {\n  content: "\\2713";\n}\n.progress-steps[_ngcontent-%COMP%]   .step.completed[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.progress-steps[_ngcontent-%COMP%]   .step-line[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 3px;\n  background: #e2e8f0;\n  margin: 0 1rem;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  position: relative;\n  top: -12px;\n}\n@media (max-width: 768px) {\n  .progress-steps[_ngcontent-%COMP%]   .step-line[_ngcontent-%COMP%] {\n    margin: 0 0.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .progress-steps[_ngcontent-%COMP%]   .step-line[_ngcontent-%COMP%] {\n    margin: 0 0.25rem;\n    height: 2px;\n  }\n}\n.progress-steps[_ngcontent-%COMP%]   .step-line.active[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n}\n.form-container[_ngcontent-%COMP%] {\n  max-width: 95%;\n  margin: 0 auto;\n  background: white;\n  border-radius: 12px;\n  padding: 3rem 2.5rem;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  animation: _ngcontent-%COMP%_fadeInUp 0.5s ease;\n  color: #1e293b;\n}\n@media (max-width: 1024px) {\n  .form-container[_ngcontent-%COMP%] {\n    max-width: 95%;\n    padding: 2.5rem 2rem;\n  }\n}\n@media (max-width: 768px) {\n  .form-container[_ngcontent-%COMP%] {\n    max-width: 95%;\n    padding: 2rem 1.5rem;\n  }\n}\n@media (max-width: 600px) {\n  .form-container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    margin: 0 0.5rem;\n    padding: 1.75rem 1.25rem;\n  }\n}\n@media (max-width: 480px) {\n  .form-container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    margin: 0 0.5rem;\n    padding: 1.5rem 1rem;\n    border-radius: 10px;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.form-step[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n@media (max-width: 768px) {\n  .form-step[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .form-step[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n  }\n}\n.form-step[_ngcontent-%COMP%]   .step-description[_ngcontent-%COMP%] {\n  margin: 0 0 2rem 0;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@media (max-width: 480px) {\n  .form-step[_ngcontent-%COMP%]   .step-description[_ngcontent-%COMP%] {\n    margin-bottom: 1.5rem;\n    font-size: 0.9rem;\n  }\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 0.5rem;\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n@media (max-width: 480px) {\n  .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n  }\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.875rem 1rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  transition: all 0.2s ease;\n  font-family: inherit;\n  background-color: white;\n  color: #1e293b;\n}\n@media (max-width: 480px) {\n  .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n   .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    font-size: 16px;\n    padding: 0.75rem 0.875rem;\n  }\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, \n.form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);\n}\n.form-group[_ngcontent-%COMP%]   input[readonly][_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   select[readonly][_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   textarea[readonly][_ngcontent-%COMP%] {\n  background: #f8fafc;\n  cursor: not-allowed;\n  color: #64748b;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, \n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]::placeholder, \n.form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]::placeholder {\n  color: rgb(127.050209205, 141.7782426778, 162.949790795);\n}\n.form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n  min-height: 100px;\n}\n@media (max-width: 480px) {\n  .form-group[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n    min-height: 80px;\n  }\n}\n.form-group[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.5rem;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n@media (max-width: 480px) {\n  .form-group[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n  }\n}\n.form-group.full-width[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.form-group.error[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.form-group.error[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.form-group.error[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  border-color: #ef4444 !important;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;\n}\n.form-group.error[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.form-group.success[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.form-group.success[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \n.form-group.success[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  border-color: #10b981 !important;\n  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;\n}\n.form-group.success[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.form-group.checkbox-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  font-weight: 500;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  color: #1e293b;\n}\n.form-group.checkbox-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: auto;\n  margin: 4px 0 0 0;\n  cursor: pointer;\n}\n.form-group.checkbox-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  line-height: 1.5;\n  color: #1e293b;\n}\n.form-group.checkbox-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #0ea5e9;\n  text-decoration: none;\n  border-bottom: 1px solid #0ea5e9;\n}\n.form-group.checkbox-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1.5rem;\n}\n@media (max-width: 768px) {\n  .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 0.75rem;\n  }\n}\n.program-details[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(14, 165, 233, 0.1),\n      rgba(59, 130, 246, 0.1));\n  border: 2px solid rgba(14, 165, 233, 0.2);\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin: 2rem 0;\n  color: #1e293b;\n}\n.program-details[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.program-details[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .detail-description[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  font-size: 0.95rem;\n  color: #64748b;\n  line-height: 1.6;\n}\n.program-details[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.program-details[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.75rem;\n  background: white;\n  border-radius: 8px;\n  border-left: 3px solid #0ea5e9;\n  font-size: 0.9rem;\n  color: #1e293b;\n}\n@media (max-width: 480px) {\n  .program-details[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.25rem;\n  }\n}\n.program-details[_ngcontent-%COMP%]   .detail-card[_ngcontent-%COMP%]   .detail-info[_ngcontent-%COMP%]   .info-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1e293b;\n}\n.program-info[_ngcontent-%COMP%] {\n  margin: 2rem 0;\n  padding: 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(14, 165, 233, 0.1),\n      rgba(59, 130, 246, 0.1));\n  border-radius: 12px;\n  border: 2px solid rgba(14, 165, 233, 0.2);\n  color: #1e293b;\n}\n.program-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 1rem;\n}\n@media (max-width: 768px) {\n  .program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  }\n}\n@media (max-width: 480px) {\n  .program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 0.75rem;\n  }\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%] {\n  background: white;\n  padding: 1rem;\n  border-radius: 8px;\n  text-align: center;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  color: #1e293b;\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 0.5rem;\n  font-size: 0.95rem;\n  color: #1e293b;\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0.5rem 0;\n  margin: 0;\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n  padding: 0.3rem 0;\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  content: "\\2713  ";\n  color: #10b981;\n  font-weight: 700;\n}\n.program-info[_ngcontent-%COMP%]   .info-cards[_ngcontent-%COMP%]   .info-card[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: #0ea5e9;\n  margin-top: 0.5rem;\n  padding-top: 0.5rem;\n  border-top: 1px solid rgba(226, 232, 240, 0.5);\n}\n.info-box[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n  background: rgba(59, 130, 246, 0.1);\n  border-left: 4px solid #3b82f6;\n  border-radius: 8px;\n  margin: 1.5rem 0;\n  color: #1e293b;\n}\n.info-box[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 0.5rem;\n  color: #3b82f6;\n  font-size: 0.95rem;\n}\n.info-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n  line-height: 1.6;\n}\n.info-box.success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  border-left-color: #10b981;\n}\n.info-box.success[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.info-box.warning[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  border-left-color: #f59e0b;\n}\n.info-box.warning[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.info-box.danger[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  border-left-color: #ef4444;\n}\n.info-box.danger[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-top: 2.5rem;\n  padding-top: 2rem;\n  border-top: 2px solid #e2e8f0;\n}\n@media (max-width: 768px) {\n  .form-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 0.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .form-actions[_ngcontent-%COMP%] {\n    margin-top: 2rem;\n    padding-top: 1.5rem;\n    gap: 0.5rem;\n  }\n}\n.form-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 1rem 2rem;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  border: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n@media (max-width: 480px) {\n  .form-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    padding: 0.875rem 1.5rem;\n    font-size: 0.9rem;\n  }\n}\n.form-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.form-actions[_ngcontent-%COMP%]   button.btn-secondary[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  color: #1e293b;\n  border: 2px solid #e2e8f0;\n}\n.form-actions[_ngcontent-%COMP%]   button.btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(230.15, 237.25, 244.35);\n  border-color: #64748b;\n}\n.form-actions[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%] {\n  background: #0ea5e9;\n  color: white;\n  flex: 1;\n}\n.form-actions[_ngcontent-%COMP%]   button.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.form-actions[_ngcontent-%COMP%]   button.btn-submit[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      rgb(11.9402985075, 138.0597014925, 96.2686567164));\n  color: white;\n  flex: 1;\n  font-size: 1.1rem;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.form-actions[_ngcontent-%COMP%]   button.btn-submit[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 15px 30px rgba(16, 185, 129, 0.3);\n}\n@media (max-width: 480px) {\n  .form-actions[_ngcontent-%COMP%]   button.btn-submit[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n.registration-footer[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 2rem;\n  color: rgba(255, 255, 255, 0.9);\n  padding: 0 1rem;\n}\n.registration-footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.5rem 0;\n  font-size: 0.9rem;\n}\n@media (max-width: 480px) {\n  .registration-footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 0.8rem;\n  }\n}\n.registration-footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  opacity: 0.8;\n}\n@media (max-width: 480px) {\n  .registration-footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideIn {\n  from {\n    opacity: 0;\n    transform: translateX(-20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_scaleIn {\n  from {\n    opacity: 0;\n    transform: scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n.terms-section[_ngcontent-%COMP%] {\n  margin: 25px 0;\n  padding: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #fff9f0 100%);\n  border-radius: 12px;\n  border-left: 4px solid #4a90e2;\n}\n.terms-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #2c3e50;\n  font-size: 16px;\n  margin-bottom: 15px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.terms-accordion[_ngcontent-%COMP%] {\n  margin-bottom: 15px;\n  max-height: 400px;\n  overflow-y: auto;\n  border: 1px solid #e0e6ed;\n  border-radius: 8px;\n  background: white;\n}\n.terms-accordion[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.terms-accordion[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f1f1f1;\n  border-radius: 10px;\n}\n.terms-accordion[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #4a90e2;\n  border-radius: 10px;\n}\n.terms-accordion[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #357abd;\n}\n.term-item[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e0e6ed;\n}\n.term-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.term-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 15px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  background: #fafbfc;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.term-header[_ngcontent-%COMP%]:hover {\n  background: #f0f4f8;\n}\n.term-header[_ngcontent-%COMP%]   .term-indicator[_ngcontent-%COMP%] {\n  flex: 1;\n  color: #2c3e50;\n  font-size: 14px;\n  line-height: 1.4;\n}\n.term-header[_ngcontent-%COMP%]   .term-indicator[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #4a90e2;\n}\n.term-header[_ngcontent-%COMP%]   .term-icon[_ngcontent-%COMP%] {\n  margin-left: 10px;\n  color: #4a90e2;\n  transition: transform 0.3s ease;\n  font-size: 12px;\n  flex-shrink: 0;\n}\n.term-header[_ngcontent-%COMP%]   .term-icon.expanded[_ngcontent-%COMP%] {\n  transform: rotate(0deg);\n}\n.term-content[_ngcontent-%COMP%] {\n  padding: 12px 15px;\n  background: #ffffff;\n  border-top: 1px solid #e0e6ed;\n  animation: _ngcontent-%COMP%_slideDown 0.3s ease;\n}\n.term-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #555;\n  font-size: 13px;\n  line-height: 1.6;\n}\n@keyframes _ngcontent-%COMP%_slideDown {\n  from {\n    opacity: 0;\n    max-height: 0;\n  }\n  to {\n    opacity: 1;\n    max-height: 500px;\n  }\n}\n.btn-view-terms[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 15px;\n  margin-bottom: 15px;\n  background: white;\n  border: 2px solid #4a90e2;\n  color: #4a90e2;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: all 0.3s ease;\n  font-size: 14px;\n}\n.btn-view-terms[_ngcontent-%COMP%]:hover {\n  background: #f0f7ff;\n  box-shadow: 0 2px 8px rgba(74, 144, 226, 0.2);\n}\n.btn-view-terms[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.btn-view-terms[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.agreement-checkbox[_ngcontent-%COMP%] {\n  background: white;\n  padding: 15px;\n  border-radius: 8px;\n  border: 2px solid #e0e6ed;\n  margin-top: 10px;\n  transition: all 0.3s ease;\n}\n.agreement-checkbox.error[_ngcontent-%COMP%] {\n  border-color: #e74c3c;\n  background-color: #fadbd8;\n}\n.agreement-checkbox[_ngcontent-%COMP%]   .checkbox-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  cursor: pointer;\n  gap: 10px;\n  font-size: 14px;\n  color: #2c3e50;\n}\n.agreement-checkbox[_ngcontent-%COMP%]   .checkbox-label[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  margin-top: 2px;\n  cursor: pointer;\n  accent-color: #4a90e2;\n  flex-shrink: 0;\n}\n.agreement-checkbox[_ngcontent-%COMP%]   .checkbox-label[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked {\n  border-color: #4a90e2;\n  background-color: #4a90e2;\n}\n.agreement-checkbox[_ngcontent-%COMP%]   .checkbox-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  line-height: 1.5;\n}\n.agreement-checkbox[_ngcontent-%COMP%]   .checkbox-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #4a90e2;\n}\n.agreement-checkbox[_ngcontent-%COMP%]   .warning-text[_ngcontent-%COMP%] {\n  display: block;\n  color: #e74c3c;\n  font-size: 12px;\n  margin-top: 8px;\n  padding-left: 30px;\n  animation: _ngcontent-%COMP%_shake 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_shake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  25% {\n    transform: translateX(-5px);\n  }\n  75% {\n    transform: translateX(5px);\n  }\n}\n.btn-submit[_ngcontent-%COMP%]:disabled {\n  background-color: #bdc3c7 !important;\n  border-color: #bdc3c7 !important;\n  color: #7f8c8d !important;\n  cursor: not-allowed !important;\n  opacity: 0.6;\n}\n.btn-submit[_ngcontent-%COMP%]:disabled:hover {\n  background-color: #bdc3c7 !important;\n  box-shadow: none !important;\n}\n.info-box.success[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #d4edda 0%,\n      #c3e6cb 100%);\n  border-left: 4px solid #28a745;\n  color: #155724;\n}\n.info-box.success[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #155724;\n}\n.info-box.success[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #155724;\n}\n.form-loading[_ngcontent-%COMP%] {\n  position: relative;\n  pointer-events: none;\n}\n.form-loading[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(255, 255, 255, 0.5);\n  border-radius: 12px;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.spinner[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 40px;\n  height: 40px;\n  border: 4px solid rgba(14, 165, 233, 0.2);\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n.required-asterisk[_ngcontent-%COMP%] {\n  color: #ef4444;\n  margin-left: 0.25rem;\n}\n.validation-message[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.5rem;\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.validation-message.error[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.validation-message.success[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.validation-message.warning[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.helper-text[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin-top: 0.5rem;\n  display: block;\n}\n.helper-text.success[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.helper-text.error[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.helper-text.warning[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.sr-only[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border-width: 0;\n}\n*[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #0ea5e9;\n  outline-offset: 2px;\n}\nbutton[_ngcontent-%COMP%]:focus-visible, \ninput[_ngcontent-%COMP%]:focus-visible, \nselect[_ngcontent-%COMP%]:focus-visible, \ntextarea[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #0ea5e9;\n  outline-offset: 0;\n}\n@media print {\n  .registration-header[_ngcontent-%COMP%]   .back-button[_ngcontent-%COMP%], \n   .form-actions[_ngcontent-%COMP%], \n   .registration-footer[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .registration-container[_ngcontent-%COMP%] {\n    background: white;\n    padding: 0;\n  }\n  .form-container[_ngcontent-%COMP%], \n   .progress-container[_ngcontent-%COMP%] {\n    box-shadow: none;\n    border: 1px solid #e2e8f0;\n  }\n}\n/*# sourceMappingURL=registration.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Registration, [{
    type: Component,
    args: [{ selector: "app-registration", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<!-- src/app/pages/registration/registration.html -->\r
\r
<div class="registration-container">\r
    <!-- Header -->\r
    <div class="registration-header">\r
        <button class="back-button" (click)="backToHome()">\r
            \u2190 Kembali ke Beranda\r
        </button>\r
        <div class="header-content">\r
            <div class="logo">\u{1F3CA}</div>\r
            <h1>Pendaftaran Siswa Baru</h1>\r
            <p>Lafi Swimming Academy</p>\r
        </div>\r
    </div>\r
\r
    <!-- Progress Steps -->\r
    <div class="progress-container">\r
        <div class="progress-steps">\r
            <div class="step" [class.active]="currentStep >= 1" [class.completed]="currentStep > 1">\r
                <div class="step-number">1</div>\r
                <div class="step-label">Data Pribadi</div>\r
            </div>\r
            <div class="step-line" [class.active]="currentStep > 1"></div>\r
            <div class="step" [class.active]="currentStep >= 2" [class.completed]="currentStep > 2">\r
                <div class="step-number">2</div>\r
                <div class="step-label">Data Orang Tua</div>\r
            </div>\r
            <div class="step-line" [class.active]="currentStep > 2"></div>\r
            <div class="step" [class.active]="currentStep >= 3" [class.completed]="currentStep > 3">\r
                <div class="step-number">3</div>\r
                <div class="step-label">Program & Info</div>\r
            </div>\r
            <div class="step-line" [class.active]="currentStep > 3"></div>\r
            <div class="step" [class.active]="currentStep >= 4">\r
                <div class="step-number">4</div>\r
                <div class="step-label">Kesehatan & Lainnya</div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- Form Container -->\r
    <div class="form-container">\r
        <form class="registration-form">\r
            <!-- ========== STEP 1: Personal Information ========== -->\r
            <div class="form-step" *ngIf="currentStep === 1">\r
                <h2>\u{1F4CB} Data Pribadi Siswa</h2>\r
                <p class="step-description">Lengkapi informasi pribadi siswa dengan benar</p>\r
\r
                <div class="form-group">\r
                    <label>ID Siswa</label>\r
                    <input type="text" [(ngModel)]="studentForm.studentId" name="studentId" readonly>\r
                    <small>ID akan digenerate otomatis</small>\r
                </div>\r
\r
                <div class="form-group">\r
                    <label>Nama Lengkap *</label>\r
                    <input type="text" [(ngModel)]="studentForm.fullName" name="fullName"\r
                        placeholder="Masukkan nama lengkap" required>\r
                </div>\r
                <div class="form-group">\r
                    <label>Nama Panggilan *</label>\r
                    <input type="text" [(ngModel)]="studentForm.shortName" name="shortName"\r
                        placeholder="Contoh: Andi, Budi, dll" required>\r
                    <small>Nama panggilan singkat untuk identifikasi di kelas</small>\r
                </div>\r
\r
\r
                <div class="form-row">\r
                    <div class="form-group">\r
                        <label>Tanggal Lahir *</label>\r
                        <input type="date" [(ngModel)]="studentForm.dateOfBirth" name="dateOfBirth" required>\r
                        <small *ngIf="calculateAge() > 0">Umur: {{ calculateAge() }} tahun</small>\r
                    </div>\r
                    <div class="form-group">\r
                        <label>Jenis Kelamin *</label>\r
                        <select [(ngModel)]="studentForm.gender" name="gender" required>\r
                            <option value="">Pilih Jenis Kelamin</option>\r
                            <option value="Laki-laki">Laki-laki</option>\r
                            <option value="Perempuan">Perempuan</option>\r
                        </select>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- ========== STEP 2: Parent Information ========== -->\r
            <div class="form-step" *ngIf="currentStep === 2">\r
                <h2>\u{1F468}\u200D\u{1F469}\u200D\u{1F467} Data Orang Tua / Wali</h2>\r
                <p class="step-description">Informasi orang tua atau wali siswa</p>\r
\r
                <div class="form-group">\r
                    <label>Nama Orang Tua / Wali *</label>\r
                    <input type="text" [(ngModel)]="studentForm.parentName" name="parentName"\r
                        placeholder="Nama lengkap orang tua/wali" required>\r
                </div>\r
\r
                <div class="form-row">\r
                    <div class="form-group">\r
                        <label>Nomor Telepon / WhatsApp *</label>\r
                        <input type="tel" [(ngModel)]="studentForm.phone" name="phone" placeholder="08xxxxxxxxxx"\r
                            required>\r
                        <small>Format: 10-15 digit angka (untuk notifikasi WhatsApp)</small>\r
                    </div>\r
                    <div class="form-group">\r
                        <label>Email</label>\r
                        <input type="email" [(ngModel)]="studentForm.email" name="email"\r
                            placeholder="email@example.com">\r
                    </div>\r
                </div>\r
\r
                <div class="form-group">\r
                    <label>Alamat Lengkap *</label>\r
                    <textarea [(ngModel)]="studentForm.address" name="address" rows="4"\r
                        placeholder="Jalan, Kelurahan, Kecamatan, Kota" required></textarea>\r
                </div>\r
            </div>\r
\r
            <!-- ========== STEP 3: Program Selection & Location ========== -->\r
            <div class="form-step" *ngIf="currentStep === 3">\r
                <h2>\u{1F3CA}\u200D\u2642\uFE0F Pilihan Program Renang</h2>\r
                <p class="step-description">Pilih program dan kategori yang sesuai dengan kebutuhan Anda</p>\r
\r
                <div class="form-row">\r
                    <div class="form-group">\r
                        <label>Tipe Program *</label>\r
                        <select [(ngModel)]="studentForm.programType" name="programType"\r
                            (change)="onProgramTypeChange()" required>\r
                            <option value="">Pilih Tipe Program</option>\r
                            <option *ngFor="let prog of registrationPrograms()" [value]="prog.code">\r
                                {{ prog.icon }} {{ prog.name }}{{ prog.categoryLabel ? ' - ' + prog.categoryLabel : '' }}\r
                            </option>\r
                        </select>\r
                    </div>\r
                    <div class="form-group">\r
                        <label>Kategori Program *</label>\r
                        <select [(ngModel)]="studentForm.programCategory" name="programCategory" required\r
                            [disabled]="!studentForm.programType">\r
                            <option value="">Pilih Kategori</option>\r
                            <option *ngFor="let category of getAvailableCategories()" [value]="category">\r
                                {{ category }}\r
                            </option>\r
                        </select>\r
                        <small *ngIf="!studentForm.programType">Pilih tipe program terlebih dahulu</small>\r
                    </div>\r
                </div>\r
\r
                <!-- Program Details Card -->\r
                <div class="program-details" *ngIf="studentForm.programType">\r
                    <div class="detail-card">\r
                        <h3>{{ getProgramTitle() }}</h3>\r
                        <p class="detail-description">{{ getProgramDescription() }}</p>\r
                        <div class="detail-info">\r
                            <span class="info-item">\r
                                <strong>\u{1F465} Jumlah Siswa:</strong> {{ getProgramParticipants() }}\r
                            </span>\r
                            <span class="info-item">\r
                                <strong>\u23F1\uFE0F Durasi:</strong> {{ getProgramDuration() }}\r
                            </span>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <div class="form-row">\r
                    <div class="form-group">\r
                        <label>Lokasi Kolam <span class="required-asterisk">*</span></label>\r
                        <input type="text" [(ngModel)]="studentForm.poolLocation" name="poolLocation"\r
                            placeholder="Contoh: Kolam Renang Lidah Kulon, Jl. Raya Lidah Kulon No.309" required />\r
                    </div>\r
\r
                    <div class="form-group">\r
                        <label>Hari Latihan Pilihan *</label>\r
                        <select [(ngModel)]="studentForm.trainingDay" name="trainingDay" required>\r
                            <option value="">Pilih Hari</option>\r
                            <option value="Senin">Senin</option>\r
                            <option value="Selasa">Selasa</option>\r
                            <option value="Rabu">Rabu</option>\r
                            <option value="Kamis">Kamis</option>\r
                            <option value="Jumat">Jumat</option>\r
                            <option value="Sabtu">Sabtu</option>\r
                            <option value="Minggu">Minggu</option>\r
                            <option value="Fleksibel">Fleksibel</option>\r
                        </select>\r
                    </div>\r
                </div>\r
\r
                <!-- Program Info Cards (Dinamis dari Konfigurasi Kelas) -->\r
                <div class="program-info" *ngIf="homePrograms().length > 0">\r
                    <h3>\u{1F4DA} Informasi Semua Program:</h3>\r
                    <div class="info-cards">\r
                        <div *ngFor="let prog of homePrograms()" [class]="getInfoCardClass(prog.code)">\r
                            <strong>{{ prog.icon }} {{ prog.name }}</strong>\r
                            <p><small>{{ prog.participants || prog.categoryLabel }} | {{ prog.duration || '60 menit' }}</small></p>\r
                            <ul>\r
                                <li *ngFor="let cat of prog.categories">{{ cat.name }}</li>\r
                            </ul>\r
                            <p *ngIf="prog.badge" style="font-size: 11px; color: #2980b9; margin-top: 8px;">{{ prog.badge }}</p>\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- ========== STEP 4: Health & Terms & Conditions ========== -->\r
            <div class="form-step" *ngIf="currentStep === 4">\r
                <h2>\u{1F3E5} Informasi Kesehatan & Syarat Ketentuan</h2>\r
                <p class="step-description">Informasi tambahan dan persetujuan syarat & ketentuan</p>\r
\r
                <!-- Health Condition -->\r
                <div class="form-group">\r
                    <label>Kondisi Kesehatan</label>\r
                    <textarea [(ngModel)]="studentForm.healthCondition" name="healthCondition" rows="3"\r
                        placeholder="Riwayat penyakit atau kondisi kesehatan khusus (opsional)"></textarea>\r
                    <small>Informasi penting untuk keselamatan siswa</small>\r
                </div>\r
\r
                <!-- Allergies -->\r
                <div class="form-group">\r
                    <label>Alergi</label>\r
                    <textarea [(ngModel)]="studentForm.allergies" name="allergies" rows="3"\r
                        placeholder="Alergi makanan, obat, atau lainnya (opsional)"></textarea>\r
                </div>\r
\r
                <!-- Known From -->\r
                <div class="form-group">\r
                    <label>Bagaimana mengetahui informasi Lafi? *</label>\r
                    <select [(ngModel)]="studentForm.knownFrom" name="knownFrom" required>\r
                        <option value="">Pilih Sumber Informasi</option>\r
                        <option value="Instagram">\u{1F4F1} Instagram (@lafiswimmingacademy)</option>\r
                        <option value="TikTok">\u{1F3B5} TikTok (@lafiswimmingacademy)</option>\r
                        <option value="Facebook">f Facebook</option>\r
                        <option value="WhatsApp">\u{1F4AC} Rekomendasi WhatsApp</option>\r
                        <option value="Teman/Keluarga">\u{1F465} Teman / Keluarga</option>\r
                        <option value="Google">\u{1F50D} Google Search</option>\r
                        <option value="Iklan">\u{1F4E2} Iklan</option>\r
                        <option value="Lainnya">Lainnya</option>\r
                    </select>\r
                </div>\r
\r
                <!-- Terms & Conditions Section -->\r
                <div class="terms-section">\r
                    <h3>\u{1F4DC} Syarat & Ketentuan Lafi Swimming Academy</h3>\r
\r
                    <!-- Terms Accordion -->\r
                    <div class="terms-accordion">\r
                        <div class="term-item" *ngFor="let term of termsAndConditions">\r
                            <div class="term-header" (click)="toggleTermExpand(term.id)">\r
                                <span class="term-indicator">\r
                                    <strong>Poin {{ term.id }}:</strong> {{ term.title }}\r
                                </span>\r
                                <span class="term-icon" [class.expanded]="isTermExpanded(term.id)">\r
                                    {{ isTermExpanded(term.id) ? '\u25BC' : '\u25B6' }}\r
                                </span>\r
                            </div>\r
                            <div class="term-content" *ngIf="isTermExpanded(term.id)">\r
                                <p>{{ term.content }}</p>\r
                            </div>\r
                        </div>\r
                    </div>\r
\r
                    <!-- View All Terms Button -->\r
                    <button type="button" class="btn-view-terms" (click)="openTermsModal()">\r
                        \u{1F4D6} Lihat Semua Syarat & Ketentuan\r
                    </button>\r
\r
                    <!-- Agreement Checkbox -->\r
                    <div class="agreement-checkbox">\r
                        <label class="checkbox-label">\r
                            <input type="checkbox" [(ngModel)]="studentForm.agreedTerms" name="agreedTerms">\r
                            <span>\r
                                Saya telah membaca dan menyetujui\r
                                <strong>Syarat & Ketentuan Lafi Swimming Academy</strong>\r
                            </span>\r
                        </label>\r
                        <small *ngIf="!studentForm.agreedTerms" class="warning-text">\r
                            \u26A0\uFE0F Anda harus menyetujui syarat & ketentuan untuk melanjutkan pendaftaran\r
                        </small>\r
                    </div>\r
                </div>\r
\r
                <!-- Info Box -->\r
                <div class="info-box success">\r
                    <strong>\u2728 Data Siap untuk Dikirim!</strong>\r
                    <p>Setelah Anda mengklik tombol di bawah, data pendaftaran akan dikirim langsung ke WhatsApp admin\r
                        Lafi Swimming Academy melalui nomor <strong>{{ studentForm.phone }}</strong></p>\r
                    <p style="margin-top: 10px; font-size: 13px; color: #27ae60;">\r
                        \u2713 Admin akan membalas dalam hitungan menit untuk konsultasi lengkap\r
                    </p>\r
                </div>\r
            </div>\r
\r
            <!-- ========== Navigation Buttons ========== -->\r
            <div class="form-actions">\r
                <button type="button" class="btn-secondary" (click)="prevStep()" *ngIf="currentStep > 1"\r
                    [disabled]="isLoading">\r
                    \u2190 Sebelumnya\r
                </button>\r
\r
                <button type="button" class="btn-primary" (click)="nextStep()" *ngIf="currentStep < totalSteps"\r
                    [disabled]="isLoading">\r
                    Selanjutnya \u2192\r
                </button>\r
\r
                <button type="button" class="btn-submit" (click)="submitRegistration()"\r
                    *ngIf="currentStep === totalSteps" [disabled]="isSubmitDisabled()">\r
                    <span *ngIf="!isLoading">\u2713 Daftar Sekarang</span>\r
                    <span *ngIf="isLoading">\u23F3 Memproses...</span>\r
                </button>\r
            </div>\r
        </form>\r
    </div>\r
\r
    <!-- Footer -->\r
    <div class="registration-footer">\r
        <p>\xA9 2025 Lafi Swimming Academy. All rights reserved.</p>\r
        <p><small>Data pendaftaran Anda akan diproses oleh admin Lafi Swimming Academy</small></p>\r
    </div>\r
</div>`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/registration/registration.scss */\n.registration-container {\n  min-height: 100vh;\n  background:\n    linear-gradient(\n      135deg,\n      #667eea 0%,\n      #764ba2 100%);\n  padding: 2rem 1rem;\n  display: flex;\n  flex-direction: column;\n  color: #1e293b;\n}\n@media (max-width: 768px) {\n  .registration-container {\n    padding: 1rem 0.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .registration-container {\n    padding: 0.75rem 0;\n  }\n}\n.registration-header {\n  text-align: center;\n  margin-bottom: 2rem;\n  position: relative;\n  z-index: 100;\n}\n@media (max-width: 768px) {\n  .registration-header {\n    margin-bottom: 1.5rem;\n  }\n}\n.registration-header .back-button {\n  position: absolute;\n  top: 0;\n  left: 1rem;\n  background: rgba(255, 255, 255, 0.2);\n  color: white;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  padding: 0.75rem 1.5rem;\n  border-radius: 12px;\n  font-size: 0.95rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  pointer-events: auto;\n  user-select: none;\n  -webkit-user-select: none;\n  -webkit-tap-highlight-color: transparent;\n  z-index: 101;\n}\n.registration-header .back-button:hover {\n  background: rgba(255, 255, 255, 0.3);\n  transform: translateX(-4px);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}\n.registration-header .back-button:active {\n  transform: translateX(-2px);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);\n}\n.registration-header .back-button:focus {\n  outline: 2px solid rgba(255, 255, 255, 0.5);\n  outline-offset: 2px;\n}\n@media (max-width: 768px) {\n  .registration-header .back-button {\n    position: static;\n    margin-bottom: 1rem;\n    display: inline-block;\n    width: auto;\n    text-align: center;\n    font-size: 0.85rem;\n    padding: 0.5rem 1rem;\n    z-index: auto;\n  }\n}\n@media (max-width: 480px) {\n  .registration-header .back-button {\n    position: static;\n    margin-bottom: 0.75rem;\n    display: block;\n    width: 100%;\n    margin-left: 0.5rem;\n    margin-right: 0.5rem;\n    font-size: 0.75rem;\n    padding: 0.5rem 0.75rem;\n    z-index: auto;\n  }\n}\n.registration-header .header-content .logo {\n  font-size: 4rem;\n  margin-bottom: 1rem;\n  animation: bounce 2s infinite;\n}\n@media (max-width: 768px) {\n  .registration-header .header-content .logo {\n    font-size: 3rem;\n  }\n}\n@media (max-width: 480px) {\n  .registration-header .header-content .logo {\n    font-size: 2.5rem;\n    margin-bottom: 0.5rem;\n  }\n}\n.registration-header .header-content h1 {\n  margin: 0 0 0.5rem 0;\n  font-size: 2.5rem;\n  font-weight: 700;\n  color: white;\n  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);\n}\n@media (max-width: 768px) {\n  .registration-header .header-content h1 {\n    font-size: 1.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .registration-header .header-content h1 {\n    font-size: 1.5rem;\n  }\n}\n.registration-header .header-content p {\n  margin: 0;\n  font-size: 1.25rem;\n  color: rgba(255, 255, 255, 0.9);\n}\n@media (max-width: 768px) {\n  .registration-header .header-content p {\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .registration-header .header-content p {\n    font-size: 0.9rem;\n  }\n}\n@keyframes bounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n.progress-container {\n  max-width: 95%;\n  margin: 0 auto 2rem;\n  background: white;\n  border-radius: 12px;\n  padding: 2rem 1.5rem;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  color: #1e293b;\n}\n@media (max-width: 1024px) {\n  .progress-container {\n    max-width: 95%;\n    padding: 1.5rem 1rem;\n  }\n}\n@media (max-width: 768px) {\n  .progress-container {\n    max-width: 95%;\n    padding: 1.25rem 1rem;\n    margin: 0 auto 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .progress-container {\n    max-width: 100%;\n    margin: 0 0.5rem 1rem;\n    padding: 1rem 0.75rem;\n  }\n}\n.progress-steps {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.progress-steps .step {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  position: relative;\n  z-index: 2;\n}\n.progress-steps .step .step-number {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  background: #f8fafc;\n  color: #64748b;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n  font-size: 1.25rem;\n  border: 3px solid #e2e8f0;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n@media (max-width: 768px) {\n  .progress-steps .step .step-number {\n    width: 45px;\n    height: 45px;\n    font-size: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .progress-steps .step .step-number {\n    width: 40px;\n    height: 40px;\n    font-size: 0.9rem;\n    border-width: 2px;\n  }\n}\n.progress-steps .step .step-label {\n  font-size: 0.875rem;\n  font-weight: 600;\n  color: #64748b;\n  transition: all 0.2s ease;\n}\n@media (max-width: 768px) {\n  .progress-steps .step .step-label {\n    font-size: 0.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .progress-steps .step .step-label {\n    font-size: 0.65rem;\n    display: none;\n  }\n}\n.progress-steps .step.active .step-number {\n  background: #0ea5e9;\n  color: white;\n  border-color: #0ea5e9;\n  transform: scale(1.1);\n  box-shadow: 0 0 20px rgba(14, 165, 233, 0.4);\n}\n.progress-steps .step.active .step-label {\n  color: #0ea5e9;\n}\n.progress-steps .step.completed .step-number {\n  background: #10b981;\n  color: white;\n  border-color: #10b981;\n}\n.progress-steps .step.completed .step-number::after {\n  content: "\\2713";\n}\n.progress-steps .step.completed .step-label {\n  color: #10b981;\n}\n.progress-steps .step-line {\n  flex: 1;\n  height: 3px;\n  background: #e2e8f0;\n  margin: 0 1rem;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  position: relative;\n  top: -12px;\n}\n@media (max-width: 768px) {\n  .progress-steps .step-line {\n    margin: 0 0.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .progress-steps .step-line {\n    margin: 0 0.25rem;\n    height: 2px;\n  }\n}\n.progress-steps .step-line.active {\n  background: #0ea5e9;\n}\n.form-container {\n  max-width: 95%;\n  margin: 0 auto;\n  background: white;\n  border-radius: 12px;\n  padding: 3rem 2.5rem;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n  animation: fadeInUp 0.5s ease;\n  color: #1e293b;\n}\n@media (max-width: 1024px) {\n  .form-container {\n    max-width: 95%;\n    padding: 2.5rem 2rem;\n  }\n}\n@media (max-width: 768px) {\n  .form-container {\n    max-width: 95%;\n    padding: 2rem 1.5rem;\n  }\n}\n@media (max-width: 600px) {\n  .form-container {\n    max-width: 100%;\n    margin: 0 0.5rem;\n    padding: 1.75rem 1.25rem;\n  }\n}\n@media (max-width: 480px) {\n  .form-container {\n    max-width: 100%;\n    margin: 0 0.5rem;\n    padding: 1.5rem 1rem;\n    border-radius: 10px;\n  }\n}\n@keyframes fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.form-step h2 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n@media (max-width: 768px) {\n  .form-step h2 {\n    font-size: 1.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .form-step h2 {\n    font-size: 1.25rem;\n  }\n}\n.form-step .step-description {\n  margin: 0 0 2rem 0;\n  color: #64748b;\n  font-size: 0.95rem;\n}\n@media (max-width: 480px) {\n  .form-step .step-description {\n    margin-bottom: 1.5rem;\n    font-size: 0.9rem;\n  }\n}\n.form-group {\n  margin-bottom: 1.5rem;\n}\n.form-group label {\n  display: block;\n  margin-bottom: 0.5rem;\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n@media (max-width: 480px) {\n  .form-group label {\n    font-size: 0.9rem;\n  }\n}\n.form-group input,\n.form-group select,\n.form-group textarea {\n  width: 100%;\n  padding: 0.875rem 1rem;\n  border: 2px solid #e2e8f0;\n  border-radius: 8px;\n  font-size: 0.95rem;\n  transition: all 0.2s ease;\n  font-family: inherit;\n  background-color: white;\n  color: #1e293b;\n}\n@media (max-width: 480px) {\n  .form-group input,\n  .form-group select,\n  .form-group textarea {\n    font-size: 16px;\n    padding: 0.75rem 0.875rem;\n  }\n}\n.form-group input:focus,\n.form-group select:focus,\n.form-group textarea:focus {\n  outline: none;\n  border-color: #0ea5e9;\n  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);\n}\n.form-group input[readonly],\n.form-group select[readonly],\n.form-group textarea[readonly] {\n  background: #f8fafc;\n  cursor: not-allowed;\n  color: #64748b;\n}\n.form-group input::placeholder,\n.form-group select::placeholder,\n.form-group textarea::placeholder {\n  color: rgb(127.050209205, 141.7782426778, 162.949790795);\n}\n.form-group textarea {\n  resize: vertical;\n  min-height: 100px;\n}\n@media (max-width: 480px) {\n  .form-group textarea {\n    min-height: 80px;\n  }\n}\n.form-group small {\n  display: block;\n  margin-top: 0.5rem;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n@media (max-width: 480px) {\n  .form-group small {\n    font-size: 0.75rem;\n  }\n}\n.form-group.full-width {\n  grid-column: 1/-1;\n}\n.form-group.error input,\n.form-group.error select,\n.form-group.error textarea {\n  border-color: #ef4444 !important;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;\n}\n.form-group.error small {\n  color: #ef4444;\n}\n.form-group.success input,\n.form-group.success select,\n.form-group.success textarea {\n  border-color: #10b981 !important;\n  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;\n}\n.form-group.success small {\n  color: #10b981;\n}\n.form-group.checkbox-group label {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  font-weight: 500;\n  cursor: pointer;\n  -webkit-user-select: none;\n  user-select: none;\n  color: #1e293b;\n}\n.form-group.checkbox-group label input[type=checkbox] {\n  width: auto;\n  margin: 4px 0 0 0;\n  cursor: pointer;\n}\n.form-group.checkbox-group label span {\n  line-height: 1.5;\n  color: #1e293b;\n}\n.form-group.checkbox-group label span a {\n  color: #0ea5e9;\n  text-decoration: none;\n  border-bottom: 1px solid #0ea5e9;\n}\n.form-group.checkbox-group label span a:hover {\n  text-decoration: underline;\n}\n.form-row {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1.5rem;\n}\n@media (max-width: 768px) {\n  .form-row {\n    grid-template-columns: 1fr;\n    gap: 1rem;\n  }\n}\n@media (max-width: 480px) {\n  .form-row {\n    grid-template-columns: 1fr;\n    gap: 0.75rem;\n  }\n}\n.program-details {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(14, 165, 233, 0.1),\n      rgba(59, 130, 246, 0.1));\n  border: 2px solid rgba(14, 165, 233, 0.2);\n  border-radius: 12px;\n  padding: 1.5rem;\n  margin: 2rem 0;\n  color: #1e293b;\n}\n.program-details .detail-card h3 {\n  margin: 0 0 0.5rem 0;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.program-details .detail-card .detail-description {\n  margin: 0 0 1rem 0;\n  font-size: 0.95rem;\n  color: #64748b;\n  line-height: 1.6;\n}\n.program-details .detail-card .detail-info {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.program-details .detail-card .detail-info .info-item {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0.75rem;\n  background: white;\n  border-radius: 8px;\n  border-left: 3px solid #0ea5e9;\n  font-size: 0.9rem;\n  color: #1e293b;\n}\n@media (max-width: 480px) {\n  .program-details .detail-card .detail-info .info-item {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.25rem;\n  }\n}\n.program-details .detail-card .detail-info .info-item strong {\n  color: #1e293b;\n}\n.program-info {\n  margin: 2rem 0;\n  padding: 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(14, 165, 233, 0.1),\n      rgba(59, 130, 246, 0.1));\n  border-radius: 12px;\n  border: 2px solid rgba(14, 165, 233, 0.2);\n  color: #1e293b;\n}\n.program-info h3 {\n  margin: 0 0 1rem 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #1e293b;\n}\n.program-info .info-cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 1rem;\n}\n@media (max-width: 768px) {\n  .program-info .info-cards {\n    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  }\n}\n@media (max-width: 480px) {\n  .program-info .info-cards {\n    grid-template-columns: 1fr;\n    gap: 0.75rem;\n  }\n}\n.program-info .info-cards .info-card {\n  background: white;\n  padding: 1rem;\n  border-radius: 8px;\n  text-align: center;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  color: #1e293b;\n}\n.program-info .info-cards .info-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.program-info .info-cards .info-card strong {\n  display: block;\n  margin-bottom: 0.5rem;\n  font-size: 0.95rem;\n  color: #1e293b;\n}\n.program-info .info-cards .info-card small {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.program-info .info-cards .info-card ul {\n  list-style: none;\n  padding: 0.5rem 0;\n  margin: 0;\n}\n.program-info .info-cards .info-card ul li {\n  font-size: 0.85rem;\n  color: #64748b;\n  padding: 0.3rem 0;\n}\n.program-info .info-cards .info-card ul li::before {\n  content: "\\2713  ";\n  color: #10b981;\n  font-weight: 700;\n}\n.program-info .info-cards .info-card .price {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: #0ea5e9;\n  margin-top: 0.5rem;\n  padding-top: 0.5rem;\n  border-top: 1px solid rgba(226, 232, 240, 0.5);\n}\n.info-box {\n  padding: 1.25rem;\n  background: rgba(59, 130, 246, 0.1);\n  border-left: 4px solid #3b82f6;\n  border-radius: 8px;\n  margin: 1.5rem 0;\n  color: #1e293b;\n}\n.info-box strong {\n  display: block;\n  margin-bottom: 0.5rem;\n  color: #3b82f6;\n  font-size: 0.95rem;\n}\n.info-box p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n  line-height: 1.6;\n}\n.info-box.success {\n  background: rgba(16, 185, 129, 0.1);\n  border-left-color: #10b981;\n}\n.info-box.success strong {\n  color: #10b981;\n}\n.info-box.warning {\n  background: rgba(245, 158, 11, 0.1);\n  border-left-color: #f59e0b;\n}\n.info-box.warning strong {\n  color: #f59e0b;\n}\n.info-box.danger {\n  background: rgba(239, 68, 68, 0.1);\n  border-left-color: #ef4444;\n}\n.info-box.danger strong {\n  color: #ef4444;\n}\n.form-actions {\n  display: flex;\n  justify-content: space-between;\n  gap: 1rem;\n  margin-top: 2.5rem;\n  padding-top: 2rem;\n  border-top: 2px solid #e2e8f0;\n}\n@media (max-width: 768px) {\n  .form-actions {\n    flex-direction: column;\n    gap: 0.75rem;\n  }\n}\n@media (max-width: 480px) {\n  .form-actions {\n    margin-top: 2rem;\n    padding-top: 1.5rem;\n    gap: 0.5rem;\n  }\n}\n.form-actions button {\n  padding: 1rem 2rem;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  border: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n}\n@media (max-width: 480px) {\n  .form-actions button {\n    padding: 0.875rem 1.5rem;\n    font-size: 0.9rem;\n  }\n}\n.form-actions button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.form-actions button.btn-secondary {\n  background: #f8fafc;\n  color: #1e293b;\n  border: 2px solid #e2e8f0;\n}\n.form-actions button.btn-secondary:hover:not(:disabled) {\n  background: rgb(230.15, 237.25, 244.35);\n  border-color: #64748b;\n}\n.form-actions button.btn-primary {\n  background: #0ea5e9;\n  color: white;\n  flex: 1;\n}\n.form-actions button.btn-primary:hover:not(:disabled) {\n  background: rgb(11.1093117409, 130.9311740891, 184.8906882591);\n  transform: translateY(-2px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.form-actions button.btn-submit {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      rgb(11.9402985075, 138.0597014925, 96.2686567164));\n  color: white;\n  flex: 1;\n  font-size: 1.1rem;\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);\n}\n.form-actions button.btn-submit:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 15px 30px rgba(16, 185, 129, 0.3);\n}\n@media (max-width: 480px) {\n  .form-actions button.btn-submit {\n    font-size: 1rem;\n  }\n}\n.registration-footer {\n  text-align: center;\n  margin-top: 2rem;\n  color: rgba(255, 255, 255, 0.9);\n  padding: 0 1rem;\n}\n.registration-footer p {\n  margin: 0.5rem 0;\n  font-size: 0.9rem;\n}\n@media (max-width: 480px) {\n  .registration-footer p {\n    font-size: 0.8rem;\n  }\n}\n.registration-footer p small {\n  font-size: 0.85rem;\n  opacity: 0.8;\n}\n@media (max-width: 480px) {\n  .registration-footer p small {\n    font-size: 0.75rem;\n  }\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideIn {\n  from {\n    opacity: 0;\n    transform: translateX(-20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n@keyframes scaleIn {\n  from {\n    opacity: 0;\n    transform: scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n.terms-section {\n  margin: 25px 0;\n  padding: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #f5f7fa 0%,\n      #fff9f0 100%);\n  border-radius: 12px;\n  border-left: 4px solid #4a90e2;\n}\n.terms-section h3 {\n  color: #2c3e50;\n  font-size: 16px;\n  margin-bottom: 15px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.terms-accordion {\n  margin-bottom: 15px;\n  max-height: 400px;\n  overflow-y: auto;\n  border: 1px solid #e0e6ed;\n  border-radius: 8px;\n  background: white;\n}\n.terms-accordion::-webkit-scrollbar {\n  width: 6px;\n}\n.terms-accordion::-webkit-scrollbar-track {\n  background: #f1f1f1;\n  border-radius: 10px;\n}\n.terms-accordion::-webkit-scrollbar-thumb {\n  background: #4a90e2;\n  border-radius: 10px;\n}\n.terms-accordion::-webkit-scrollbar-thumb:hover {\n  background: #357abd;\n}\n.term-item {\n  border-bottom: 1px solid #e0e6ed;\n}\n.term-item:last-child {\n  border-bottom: none;\n}\n.term-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 15px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  background: #fafbfc;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.term-header:hover {\n  background: #f0f4f8;\n}\n.term-header .term-indicator {\n  flex: 1;\n  color: #2c3e50;\n  font-size: 14px;\n  line-height: 1.4;\n}\n.term-header .term-indicator strong {\n  color: #4a90e2;\n}\n.term-header .term-icon {\n  margin-left: 10px;\n  color: #4a90e2;\n  transition: transform 0.3s ease;\n  font-size: 12px;\n  flex-shrink: 0;\n}\n.term-header .term-icon.expanded {\n  transform: rotate(0deg);\n}\n.term-content {\n  padding: 12px 15px;\n  background: #ffffff;\n  border-top: 1px solid #e0e6ed;\n  animation: slideDown 0.3s ease;\n}\n.term-content p {\n  margin: 0;\n  color: #555;\n  font-size: 13px;\n  line-height: 1.6;\n}\n@keyframes slideDown {\n  from {\n    opacity: 0;\n    max-height: 0;\n  }\n  to {\n    opacity: 1;\n    max-height: 500px;\n  }\n}\n.btn-view-terms {\n  width: 100%;\n  padding: 10px 15px;\n  margin-bottom: 15px;\n  background: white;\n  border: 2px solid #4a90e2;\n  color: #4a90e2;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: all 0.3s ease;\n  font-size: 14px;\n}\n.btn-view-terms:hover {\n  background: #f0f7ff;\n  box-shadow: 0 2px 8px rgba(74, 144, 226, 0.2);\n}\n.btn-view-terms:active {\n  transform: scale(0.98);\n}\n.btn-view-terms:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.agreement-checkbox {\n  background: white;\n  padding: 15px;\n  border-radius: 8px;\n  border: 2px solid #e0e6ed;\n  margin-top: 10px;\n  transition: all 0.3s ease;\n}\n.agreement-checkbox.error {\n  border-color: #e74c3c;\n  background-color: #fadbd8;\n}\n.agreement-checkbox .checkbox-label {\n  display: flex;\n  align-items: flex-start;\n  cursor: pointer;\n  gap: 10px;\n  font-size: 14px;\n  color: #2c3e50;\n}\n.agreement-checkbox .checkbox-label input[type=checkbox] {\n  width: 20px;\n  height: 20px;\n  margin-top: 2px;\n  cursor: pointer;\n  accent-color: #4a90e2;\n  flex-shrink: 0;\n}\n.agreement-checkbox .checkbox-label input[type=checkbox]:checked {\n  border-color: #4a90e2;\n  background-color: #4a90e2;\n}\n.agreement-checkbox .checkbox-label span {\n  line-height: 1.5;\n}\n.agreement-checkbox .checkbox-label span strong {\n  color: #4a90e2;\n}\n.agreement-checkbox .warning-text {\n  display: block;\n  color: #e74c3c;\n  font-size: 12px;\n  margin-top: 8px;\n  padding-left: 30px;\n  animation: shake 0.3s ease;\n}\n@keyframes shake {\n  0%, 100% {\n    transform: translateX(0);\n  }\n  25% {\n    transform: translateX(-5px);\n  }\n  75% {\n    transform: translateX(5px);\n  }\n}\n.btn-submit:disabled {\n  background-color: #bdc3c7 !important;\n  border-color: #bdc3c7 !important;\n  color: #7f8c8d !important;\n  cursor: not-allowed !important;\n  opacity: 0.6;\n}\n.btn-submit:disabled:hover {\n  background-color: #bdc3c7 !important;\n  box-shadow: none !important;\n}\n.info-box.success {\n  background:\n    linear-gradient(\n      135deg,\n      #d4edda 0%,\n      #c3e6cb 100%);\n  border-left: 4px solid #28a745;\n  color: #155724;\n}\n.info-box.success strong {\n  color: #155724;\n}\n.info-box.success p {\n  color: #155724;\n}\n.form-loading {\n  position: relative;\n  pointer-events: none;\n}\n.form-loading::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(255, 255, 255, 0.5);\n  border-radius: 12px;\n  z-index: 1000;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.spinner {\n  display: inline-block;\n  width: 40px;\n  height: 40px;\n  border: 4px solid rgba(14, 165, 233, 0.2);\n  border-top-color: #0ea5e9;\n  border-radius: 50%;\n  animation: spin 1s linear infinite;\n}\n.required-asterisk {\n  color: #ef4444;\n  margin-left: 0.25rem;\n}\n.validation-message {\n  display: block;\n  margin-top: 0.5rem;\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.validation-message.error {\n  color: #ef4444;\n}\n.validation-message.success {\n  color: #10b981;\n}\n.validation-message.warning {\n  color: #f59e0b;\n}\n.helper-text {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin-top: 0.5rem;\n  display: block;\n}\n.helper-text.success {\n  color: #10b981;\n}\n.helper-text.error {\n  color: #ef4444;\n}\n.helper-text.warning {\n  color: #f59e0b;\n}\n.sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border-width: 0;\n}\n*:focus-visible {\n  outline: 2px solid #0ea5e9;\n  outline-offset: 2px;\n}\nbutton:focus-visible,\ninput:focus-visible,\nselect:focus-visible,\ntextarea:focus-visible {\n  outline: 2px solid #0ea5e9;\n  outline-offset: 0;\n}\n@media print {\n  .registration-header .back-button,\n  .form-actions,\n  .registration-footer {\n    display: none;\n  }\n  .registration-container {\n    background: white;\n    padding: 0;\n  }\n  .form-container,\n  .progress-container {\n    box-shadow: none;\n    border: 1px solid #e2e8f0;\n  }\n}\n/*# sourceMappingURL=registration.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Registration, { className: "Registration", filePath: "src/app/pages/registration/registration.ts", lineNumber: 54 });
})();
export {
  Registration
};
//# sourceMappingURL=registration-6IE32WRO.js.map
