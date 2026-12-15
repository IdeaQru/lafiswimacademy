import './polyfills.server.mjs';
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatOption,
  MatSelect,
  MatSelectModule
} from "./chunk-WUS4XQWJ.mjs";
import {
  CoachService
} from "./chunk-QONJCO6E.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-FNHUZCY4.mjs";
import {
  environment
} from "./chunk-KQ3QWXIY.mjs";
import {
  CommonModule,
  Component,
  HttpClient,
  Injectable,
  NgForOf,
  NgIf,
  Subject,
  inject,
  setClassMetadata,
  signal,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-SXWFXYSN.mjs";
import "./chunk-ML5XS5HX.mjs";

// src/app/services/user.service.ts
var UserService = class _UserService {
  http = inject(HttpClient);
  apiUrl = `${environment.apiUrl}/users`;
  /**
   * Get all users
   */
  getUsers() {
    return this.http.get(this.apiUrl);
  }
  /**
   * Get user by ID
   */
  getUserById(userId) {
    return this.http.get(`${this.apiUrl}/${userId}`);
  }
  /**
   * Create new user
   */
  createUser(user) {
    return this.http.post(this.apiUrl, user);
  }
  /**
   * Update user
   */
  updateUser(userId, userData) {
    return this.http.put(`${this.apiUrl}/${userId}`, userData);
  }
  /**
   * Delete user
   */
  deleteUser(userId) {
    return this.http.delete(`${this.apiUrl}/${userId}`);
  }
  /**
   * Reset user password
   */
  resetPassword(userId, newPassword) {
    return this.http.put(`${this.apiUrl}/${userId}/reset-password`, {
      password: newPassword,
      newPassword
      // Send both for compatibility
    });
  }
  /**
   * Link coach to user
   */
  linkCoachToUser(userId, coachId) {
    return this.http.put(`${this.apiUrl}/${userId}/link-coach`, { coachId });
  }
  static \u0275fac = function UserService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserService, factory: _UserService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/sidebar/user-configuration/user-configuration.ts
function UserConfiguration_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "div", 37);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading...");
    \u0275\u0275elementEnd()();
  }
}
function UserConfiguration_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2705 ", ctx_r0.successMessage(), " ");
  }
}
function UserConfiguration_div_7_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u274C ", ctx_r0.errorMessage(), " ");
  }
}
function UserConfiguration_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275template(1, UserConfiguration_div_7_div_1_Template, 2, 1, "div", 39)(2, UserConfiguration_div_7_div_2_Template, 2, 1, "div", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.successMessage());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.errorMessage());
  }
}
function UserConfiguration_mat_form_field_53_mat_option_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const coach_r3 = ctx.$implicit;
    \u0275\u0275property("value", coach_r3._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", coach_r3.fullName, " ");
  }
}
function UserConfiguration_mat_form_field_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 43)(1, "mat-label");
    \u0275\u0275text(2, "Link to Coach Data *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-select", 44);
    \u0275\u0275twoWayListener("valueChange", function UserConfiguration_mat_form_field_53_Template_mat_select_valueChange_3_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.newUser().coachId, $event) || (ctx_r0.newUser().coachId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(4, "mat-option", 45);
    \u0275\u0275text(5, "-- Pilih Pelatih --");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, UserConfiguration_mat_form_field_53_mat_option_6_Template, 2, 2, "mat-option", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8, "Hubungkan akun ini dengan data pelatih yang sudah ada");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("value", ctx_r0.newUser().coachId);
    \u0275\u0275advance();
    \u0275\u0275property("value", "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.coaches());
  }
}
function UserConfiguration_tr_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 47);
    \u0275\u0275text(2, "Tidak ada user");
    \u0275\u0275elementEnd()();
  }
}
function UserConfiguration_tr_83_ng_container_1_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u{1F517} ", ctx_r0.getCoachName(user_r5.coachId));
  }
}
function UserConfiguration_tr_83_ng_container_1_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275text(1, "\u26A0\uFE0F Not linked");
    \u0275\u0275elementEnd();
  }
}
function UserConfiguration_tr_83_ng_container_1_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "-");
    \u0275\u0275elementEnd();
  }
}
function UserConfiguration_tr_83_ng_container_1_button_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function UserConfiguration_tr_83_ng_container_1_button_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const user_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.startResetPassword(user_r5._id));
    });
    \u0275\u0275text(1, "\u{1F511} Reset");
    \u0275\u0275elementEnd();
  }
}
function UserConfiguration_tr_83_ng_container_1_div_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58)(1, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_tr_83_ng_container_1_div_23_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r0.newPassword, $event) || (ctx_r0.newPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 60);
    \u0275\u0275listener("click", function UserConfiguration_tr_83_ng_container_1_div_23_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.resetPassword());
    });
    \u0275\u0275text(3, "\u2713 Save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 30);
    \u0275\u0275listener("click", function UserConfiguration_tr_83_ng_container_1_div_23_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.cancelResetPassword());
    });
    \u0275\u0275text(5, "\u2715 Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const user_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("name", \u0275\u0275interpolate1("newPassword", user_r5._id));
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.newPassword);
  }
}
function UserConfiguration_tr_83_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td")(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275template(13, UserConfiguration_tr_83_ng_container_1_span_13_Template, 2, 1, "span", 48)(14, UserConfiguration_tr_83_ng_container_1_span_14_Template, 2, 0, "span", 49)(15, UserConfiguration_tr_83_ng_container_1_span_15_Template, 2, 0, "span", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td")(17, "div", 50)(18, "button", 51);
    \u0275\u0275listener("click", function UserConfiguration_tr_83_ng_container_1_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r4);
      const user_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.startEditUser(user_r5));
    });
    \u0275\u0275text(19, "\u270F\uFE0F Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, UserConfiguration_tr_83_ng_container_1_button_20_Template, 2, 0, "button", 52);
    \u0275\u0275elementStart(21, "button", 53);
    \u0275\u0275listener("click", function UserConfiguration_tr_83_ng_container_1_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r4);
      const user_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.deleteUser(user_r5._id, user_r5.username));
    });
    \u0275\u0275text(22, "\u{1F5D1}\uFE0F Hapus");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, UserConfiguration_tr_83_ng_container_1_div_23_Template, 6, 3, "div", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const user_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r5.username);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r5.email || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r5.phone || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r5.fullName || "-");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(\u0275\u0275interpolate1("badge badge-", user_r5.role));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.getRoleLabel(user_r5.role));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", user_r5.role === "coach" && user_r5.coachId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", user_r5.role === "coach" && !user_r5.coachId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", user_r5.role !== "coach");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r0.resetPasswordUserId !== user_r5._id);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.resetPasswordUserId === user_r5._id);
  }
}
function UserConfiguration_tr_83_ng_container_2_select_22_option_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const coach_r10 = ctx.$implicit;
    \u0275\u0275property("value", coach_r10._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(coach_r10.fullName);
  }
}
function UserConfiguration_tr_83_ng_container_2_select_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 67);
    \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_tr_83_ng_container_2_select_22_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r0.editForm.coachId, $event) || (ctx_r0.editForm.coachId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(1, "option", 68);
    \u0275\u0275text(2, "-- Pilih Pelatih --");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, UserConfiguration_tr_83_ng_container_2_select_22_option_3_Template, 2, 2, "option", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("name", \u0275\u0275interpolate1("editCoachId", user_r5._id));
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.editForm.coachId);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.coaches());
  }
}
function UserConfiguration_tr_83_ng_container_2_span_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "-");
    \u0275\u0275elementEnd();
  }
}
function UserConfiguration_tr_83_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td")(2, "input", 61);
    \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_tr_83_ng_container_2_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.editForm.username, $event) || (ctx_r0.editForm.username = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td")(4, "input", 62);
    \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_tr_83_ng_container_2_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.editForm.email, $event) || (ctx_r0.editForm.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td")(6, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_tr_83_ng_container_2_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.editForm.phone, $event) || (ctx_r0.editForm.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "td")(8, "input", 64);
    \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_tr_83_ng_container_2_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.editForm.fullName, $event) || (ctx_r0.editForm.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "td")(10, "select", 65);
    \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_tr_83_ng_container_2_Template_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.editForm.role, $event) || (ctx_r0.editForm.role = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(11, "option", 20);
    \u0275\u0275text(12, "Admin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option", 21);
    \u0275\u0275text(14, "Super Admin");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "option", 22);
    \u0275\u0275text(16, "Coach");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "option", 23);
    \u0275\u0275text(18, "Staff");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 24);
    \u0275\u0275text(20, "User");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275template(22, UserConfiguration_tr_83_ng_container_2_select_22_Template, 4, 4, "select", 66)(23, UserConfiguration_tr_83_ng_container_2_span_23_Template, 2, 0, "span", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "td")(25, "div", 50)(26, "button", 60);
    \u0275\u0275listener("click", function UserConfiguration_tr_83_ng_container_2_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.saveEdit());
    });
    \u0275\u0275text(27, "\u2713 Save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 30);
    \u0275\u0275listener("click", function UserConfiguration_tr_83_ng_container_2_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.cancelEdit());
    });
    \u0275\u0275text(29, "\u2715 Cancel");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const user_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("name", \u0275\u0275interpolate1("editUsername", user_r5._id));
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.editForm.username);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", \u0275\u0275interpolate1("editEmail", user_r5._id));
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.editForm.email);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", \u0275\u0275interpolate1("editPhone", user_r5._id));
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.editForm.phone);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", \u0275\u0275interpolate1("editFullName", user_r5._id));
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.editForm.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275property("name", \u0275\u0275interpolate1("editRole", user_r5._id));
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.editForm.role);
    \u0275\u0275advance(12);
    \u0275\u0275property("ngIf", ctx_r0.editForm.role === "coach");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.editForm.role !== "coach");
  }
}
function UserConfiguration_tr_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275template(1, UserConfiguration_tr_83_ng_container_1_Template, 24, 13, "ng-container", 34)(2, UserConfiguration_tr_83_ng_container_2_Template, 30, 17, "ng-container", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const user_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.editingUserId !== user_r5._id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.editingUserId === user_r5._id);
  }
}
var UserConfiguration = class _UserConfiguration {
  userService;
  coachService;
  users = signal([], ...ngDevMode ? [{ debugName: "users" }] : []);
  coaches = signal([], ...ngDevMode ? [{ debugName: "coaches" }] : []);
  isLoading = signal(false, ...ngDevMode ? [{ debugName: "isLoading" }] : []);
  destroy$ = new Subject();
  newUser = signal({
    username: "",
    email: "",
    phone: "",
    fullName: "",
    role: "admin",
    password: "",
    coachId: ""
  }, ...ngDevMode ? [{ debugName: "newUser" }] : []);
  editingUserId = null;
  editForm = {
    username: "",
    email: "",
    phone: "",
    fullName: "",
    role: "",
    coachId: ""
  };
  resetPasswordUserId = null;
  newPassword = "";
  successMessage = signal("", ...ngDevMode ? [{ debugName: "successMessage" }] : []);
  errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : []);
  constructor(userService, coachService) {
    this.userService = userService;
    this.coachService = coachService;
  }
  ngOnInit() {
    this.loadUsers();
    this.loadCoaches();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadUsers() {
    this.isLoading.set(true);
    this.userService.getUsers().pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        const users = response.success ? response.data : [];
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set("Gagal memuat data user");
        this.isLoading.set(false);
      }
    });
  }
  loadCoaches() {
    this.coachService.getAllCoachesSimple().pipe(takeUntil(this.destroy$)).subscribe({
      next: (coaches) => {
        const activeCoaches = coaches.filter((c) => c.status === "Aktif");
        this.coaches.set(activeCoaches);
      },
      error: () => {
        this.coaches.set([]);
      }
    });
  }
  addUser() {
    const user = this.newUser();
    if (!user.username || !user.email || !user.password) {
      this.errorMessage.set("Username, Email, dan Password wajib diisi");
      this.successMessage.set("");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      this.errorMessage.set("Format email tidak valid");
      this.successMessage.set("");
      return;
    }
    if (user.password.length < 6) {
      this.errorMessage.set("Password minimal 6 karakter");
      this.successMessage.set("");
      return;
    }
    if (user.role === "coach" && !user.coachId) {
      this.errorMessage.set("Untuk role Coach, harus memilih data pelatih");
      this.successMessage.set("");
      return;
    }
    this.isLoading.set(true);
    this.userService.createUser(user).subscribe({
      next: () => {
        this.successMessage.set("User berhasil ditambahkan");
        this.errorMessage.set("");
        this.newUser.set({
          username: "",
          email: "",
          phone: "",
          fullName: "",
          role: "admin",
          password: "",
          coachId: ""
        });
        this.loadUsers();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || "Gagal menambahkan user");
        this.successMessage.set("");
        this.isLoading.set(false);
      }
    });
  }
  startEditUser(user) {
    this.editingUserId = user._id;
    let coachId = "";
    if (user.coachId) {
      if (typeof user.coachId === "object") {
        coachId = user.coachId._id || "";
      } else {
        coachId = user.coachId;
      }
    }
    this.editForm = {
      username: user.username,
      email: user.email || "",
      phone: user.phone || "",
      fullName: user.fullName || "",
      role: user.role,
      coachId
    };
    this.successMessage.set("");
    this.errorMessage.set("");
  }
  cancelEdit() {
    this.editingUserId = null;
    this.editForm = {
      username: "",
      email: "",
      phone: "",
      fullName: "",
      role: "",
      coachId: ""
    };
  }
  saveEdit() {
    if (!this.editingUserId)
      return;
    if (!this.editForm.username || !this.editForm.email) {
      this.errorMessage.set("Username dan Email wajib diisi");
      this.successMessage.set("");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.editForm.email)) {
      this.errorMessage.set("Format email tidak valid");
      this.successMessage.set("");
      return;
    }
    if (this.editForm.role === "coach" && !this.editForm.coachId) {
      this.errorMessage.set("Untuk role Coach, harus memilih data pelatih");
      this.successMessage.set("");
      return;
    }
    this.isLoading.set(true);
    this.userService.updateUser(this.editingUserId, this.editForm).subscribe({
      next: () => {
        this.successMessage.set("User berhasil diupdate");
        this.errorMessage.set("");
        this.editingUserId = null;
        this.editForm = {
          username: "",
          email: "",
          phone: "",
          fullName: "",
          role: "",
          coachId: ""
        };
        this.loadUsers();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || "Gagal mengupdate user");
        this.successMessage.set("");
        this.isLoading.set(false);
      }
    });
  }
  deleteUser(userId, username) {
    if (!confirm(`Apakah Anda yakin ingin menghapus user "${username}"?`))
      return;
    this.isLoading.set(true);
    this.userService.deleteUser(userId).subscribe({
      next: () => {
        this.successMessage.set("User berhasil dihapus");
        this.errorMessage.set("");
        this.loadUsers();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || "Gagal menghapus user");
        this.successMessage.set("");
        this.isLoading.set(false);
      }
    });
  }
  startResetPassword(userId) {
    this.resetPasswordUserId = userId;
    this.newPassword = "";
    this.successMessage.set("");
    this.errorMessage.set("");
  }
  cancelResetPassword() {
    this.resetPasswordUserId = null;
    this.newPassword = "";
  }
  resetPassword() {
    if (!this.newPassword) {
      this.errorMessage.set("Password baru harus diisi");
      this.successMessage.set("");
      return;
    }
    if (this.newPassword.length < 6) {
      this.errorMessage.set("Password minimal 6 karakter");
      this.successMessage.set("");
      return;
    }
    if (!this.resetPasswordUserId)
      return;
    this.isLoading.set(true);
    this.userService.resetPassword(this.resetPasswordUserId, this.newPassword).subscribe({
      next: () => {
        this.successMessage.set("Password berhasil di-reset");
        this.errorMessage.set("");
        this.resetPasswordUserId = null;
        this.newPassword = "";
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || "Gagal reset password");
        this.successMessage.set("");
        this.isLoading.set(false);
      }
    });
  }
  getCoachName(coachIdOrObject) {
    if (!coachIdOrObject)
      return "-";
    if (typeof coachIdOrObject === "object") {
      return coachIdOrObject.fullName || "-";
    }
    const coach = this.coaches().find((c) => c._id === coachIdOrObject);
    return coach?.fullName || "-";
  }
  getRoleLabel(role) {
    const roleMap = {
      "admin": "Admin",
      "superadmin": "Super Admin",
      "coach": "Coach",
      "staff": "Staff",
      "user": "User"
    };
    return roleMap[role] || role;
  }
  static \u0275fac = function UserConfiguration_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserConfiguration)(\u0275\u0275directiveInject(UserService), \u0275\u0275directiveInject(CoachService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserConfiguration, selectors: [["app-user-configuration"]], decls: 84, vars: 11, consts: [[1, "user-config-container"], [1, "page-header"], ["class", "loading-overlay", 4, "ngIf"], ["class", "message-container", 4, "ngIf"], [1, "card", "add-user-card"], [1, "card-header"], [1, "card-body"], [1, "add-user-form", 3, "submit"], [1, "form-row"], [1, "form-group"], ["for", "username"], ["type", "text", "id", "username", "name", "username", "placeholder", "username", "required", "", 3, "ngModelChange", "ngModel"], ["for", "email"], ["type", "email", "id", "email", "name", "email", "placeholder", "user@example.com", "required", "", 3, "ngModelChange", "ngModel"], ["for", "phone"], ["type", "tel", "id", "phone", "name", "phone", "placeholder", "081234567890", 3, "ngModelChange", "ngModel"], ["for", "fullName"], ["type", "text", "id", "fullName", "name", "fullName", "placeholder", "John Doe", 3, "ngModelChange", "ngModel"], ["for", "role"], ["id", "role", "name", "role", 3, "ngModelChange", "ngModel"], ["value", "admin"], ["value", "superadmin"], ["value", "coach"], ["value", "staff"], ["value", "user"], ["for", "password"], ["type", "password", "id", "password", "name", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "minlength", "6", "required", "", 3, "ngModelChange", "ngModel"], ["appearance", "fill", "class", "full-width", 4, "ngIf"], ["type", "submit", 1, "btn", "btn-primary"], [1, "card", "user-list-card"], [1, "btn", "btn-secondary", "btn-sm", 3, "click"], [1, "card-body", 2, "max-height", "400px", "overflow-y", "auto"], [1, "table-container"], [1, "users-table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "loading-overlay"], [1, "spinner"], [1, "message-container"], ["class", "alert alert-success", 4, "ngIf"], ["class", "alert alert-error", 4, "ngIf"], [1, "alert", "alert-success"], [1, "alert", "alert-error"], ["appearance", "fill", 1, "full-width"], ["name", "coachId", "required", "", "panelClass", "scrollable-select-panel", 3, "valueChange", "value"], [3, "value"], [3, "value", 4, "ngFor", "ngForOf"], ["colspan", "7", 1, "text-center"], ["class", "coach-link", 4, "ngIf"], ["class", "no-link", 4, "ngIf"], [1, "action-buttons"], ["title", "Edit User", 1, "btn", "btn-info", "btn-sm", 3, "click"], ["class", "btn btn-warning btn-sm", "title", "Reset Password", 3, "click", 4, "ngIf"], ["title", "Hapus User", 1, "btn", "btn-danger", "btn-sm", 3, "click"], ["class", "inline-form reset-password-inline", 4, "ngIf"], [1, "coach-link"], [1, "no-link"], ["title", "Reset Password", 1, "btn", "btn-warning", "btn-sm", 3, "click"], [1, "inline-form", "reset-password-inline"], ["type", "password", "placeholder", "New Password (min 6 char)", "minlength", "6", 1, "input-sm", 3, "ngModelChange", "ngModel", "name"], [1, "btn", "btn-success", "btn-sm", 3, "click"], ["type", "text", "placeholder", "Username", 1, "input-edit", 3, "ngModelChange", "ngModel", "name"], ["type", "email", "placeholder", "Email", 1, "input-edit", 3, "ngModelChange", "ngModel", "name"], ["type", "tel", "placeholder", "Phone Number", 1, "input-edit", 3, "ngModelChange", "ngModel", "name"], ["type", "text", "placeholder", "Full Name", 1, "input-edit", 3, "ngModelChange", "ngModel", "name"], [1, "select-edit", 3, "ngModelChange", "ngModel", "name"], ["class", "select-edit", "required", "", 3, "ngModel", "name", "ngModelChange", 4, "ngIf"], ["required", "", 1, "select-edit", 3, "ngModelChange", "ngModel", "name"], ["value", ""]], template: function UserConfiguration_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1");
      \u0275\u0275text(3, "\u2699\uFE0F User Configuration");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p");
      \u0275\u0275text(5, "Kelola user, tambah user baru, edit, dan reset password");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, UserConfiguration_div_6_Template, 4, 0, "div", 2)(7, UserConfiguration_div_7_Template, 3, 2, "div", 3);
      \u0275\u0275elementStart(8, "div", 4)(9, "div", 5)(10, "h2");
      \u0275\u0275text(11, "\u2795 Tambah User Baru");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "div", 6)(13, "form", 7);
      \u0275\u0275listener("submit", function UserConfiguration_Template_form_submit_13_listener($event) {
        ctx.addUser();
        return $event.preventDefault();
      });
      \u0275\u0275elementStart(14, "div", 8)(15, "div", 9)(16, "label", 10);
      \u0275\u0275text(17, "Username *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "input", 11);
      \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_Template_input_ngModelChange_18_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.newUser().username, $event) || (ctx.newUser().username = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "div", 9)(20, "label", 12);
      \u0275\u0275text(21, "Email *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 13);
      \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.newUser().email, $event) || (ctx.newUser().email = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 8)(24, "div", 9)(25, "label", 14);
      \u0275\u0275text(26, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_Template_input_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.newUser().phone, $event) || (ctx.newUser().phone = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 9)(29, "label", 16);
      \u0275\u0275text(30, "Full Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "input", 17);
      \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_Template_input_ngModelChange_31_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.newUser().fullName, $event) || (ctx.newUser().fullName = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(32, "div", 8)(33, "div", 9)(34, "label", 18);
      \u0275\u0275text(35, "Role *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "select", 19);
      \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_Template_select_ngModelChange_36_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.newUser().role, $event) || (ctx.newUser().role = $event);
        return $event;
      });
      \u0275\u0275elementStart(37, "option", 20);
      \u0275\u0275text(38, "Admin");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "option", 21);
      \u0275\u0275text(40, "Super Admin");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "option", 22);
      \u0275\u0275text(42, "Coach");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "option", 23);
      \u0275\u0275text(44, "Staff");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "option", 24);
      \u0275\u0275text(46, "User");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(47, "div", 9)(48, "label", 25);
      \u0275\u0275text(49, "Password *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "input", 26);
      \u0275\u0275twoWayListener("ngModelChange", function UserConfiguration_Template_input_ngModelChange_50_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.newUser().password, $event) || (ctx.newUser().password = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "small");
      \u0275\u0275text(52, "Minimal 6 karakter");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(53, UserConfiguration_mat_form_field_53_Template, 9, 3, "mat-form-field", 27);
      \u0275\u0275elementStart(54, "button", 28);
      \u0275\u0275text(55, "\u2795 Tambah User");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(56, "div", 29)(57, "div", 5)(58, "h2");
      \u0275\u0275text(59, "\u{1F465} Daftar User");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "button", 30);
      \u0275\u0275listener("click", function UserConfiguration_Template_button_click_60_listener() {
        return ctx.loadUsers();
      });
      \u0275\u0275text(61, "\u{1F504} Refresh");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(62, "div", 31)(63, "div", 32)(64, "table", 33)(65, "thead")(66, "tr")(67, "th");
      \u0275\u0275text(68, "Username");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "th");
      \u0275\u0275text(70, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "th");
      \u0275\u0275text(72, "Phone");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "th");
      \u0275\u0275text(74, "Full Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "th");
      \u0275\u0275text(76, "Role");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "th");
      \u0275\u0275text(78, "Coach Link");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "th");
      \u0275\u0275text(80, "Actions");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(81, "tbody");
      \u0275\u0275template(82, UserConfiguration_tr_82_Template, 3, 0, "tr", 34)(83, UserConfiguration_tr_83_Template, 3, 2, "tr", 35);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.successMessage() || ctx.errorMessage());
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.newUser().username);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.newUser().email);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.newUser().phone);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.newUser().fullName);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.newUser().role);
      \u0275\u0275advance(14);
      \u0275\u0275twoWayProperty("ngModel", ctx.newUser().password);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.newUser().role === "coach");
      \u0275\u0275advance(29);
      \u0275\u0275property("ngIf", ctx.users().length === 0 && !ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.users());
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, NgModel, NgForm, MatSelectModule, MatFormField, MatLabel, MatSelect, MatOption, MatFormFieldModule], styles: ["\n\n.user-config-container[_ngcontent-%COMP%] {\n  padding: 30px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.user-config-container[_ngcontent-%COMP%]   .user-list-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  max-height: 400px;\n  overflow-y: auto;\n}\n.user-config-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%] {\n  margin-bottom: 30px;\n}\n.user-config-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  color: #1a3a52;\n  margin-bottom: 8px;\n  font-weight: 700;\n}\n.user-config-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n  font-size: 1rem;\n}\n.user-config-container[_ngcontent-%COMP%]   .loading-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(255, 255, 255, 0.9);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n}\n.user-config-container[_ngcontent-%COMP%]   .loading-overlay[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #e0e7ee;\n  border-top-color: #3b6fad;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n.user-config-container[_ngcontent-%COMP%]   .loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 15px;\n  color: #3b6fad;\n  font-weight: 600;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.user-config-container[_ngcontent-%COMP%]   .message-container[_ngcontent-%COMP%] {\n  margin-bottom: 25px;\n}\n.user-config-container[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%] {\n  padding: 15px 20px;\n  border-radius: 10px;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.user-config-container[_ngcontent-%COMP%]   .alert.alert-success[_ngcontent-%COMP%] {\n  background: #d1fae5;\n  color: #065f46;\n  border: 1px solid #6ee7b7;\n}\n.user-config-container[_ngcontent-%COMP%]   .alert.alert-error[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #991b1b;\n  border: 1px solid #fca5a5;\n}\n.user-config-container[_ngcontent-%COMP%]   select[size][_ngcontent-%COMP%] {\n  max-height: 150px;\n  overflow-y: auto;\n}\n.user-config-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 15px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);\n  margin-bottom: 25px;\n  overflow: hidden;\n}\n.user-config-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  padding: 20px 25px;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  color: white;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.user-config-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  margin: 0;\n  font-weight: 700;\n}\n.user-config-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n  padding: 30px;\n}\n.user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n  font-weight: 600;\n  color: #1a3a52;\n  font-size: 0.95rem;\n}\n.user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  padding: 12px 15px;\n  font-size: 1rem;\n  border: 2px solid #e0e7ee;\n  border-radius: 10px;\n  transition: all 0.3s ease;\n}\n.user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, \n.user-config-container[_ngcontent-%COMP%]   .add-user-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #3b6fad;\n  box-shadow: 0 0 0 3px rgba(59, 111, 173, 0.1);\n}\n.user-config-container[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  padding: 12px 24px;\n  border: none;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  font-size: 1rem;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}\n.user-config-container[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  color: white;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-secondary[_ngcontent-%COMP%] {\n  background: #e0e7ee;\n  color: #1a3a52;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-info[_ngcontent-%COMP%] {\n  background: #3b82f6;\n  color: white;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-info[_ngcontent-%COMP%]:hover {\n  background: #2563eb;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-warning[_ngcontent-%COMP%] {\n  background: #fbbf24;\n  color: #78350f;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-success[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: white;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-danger[_ngcontent-%COMP%] {\n  background: #ef4444;\n  color: white;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-danger[_ngcontent-%COMP%]:hover {\n  background: #dc2626;\n}\n.user-config-container[_ngcontent-%COMP%]   .btn.btn-sm[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  font-size: 0.9rem;\n}\n.user-config-container[_ngcontent-%COMP%]   .table-container[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 15px;\n  text-align: left;\n  border-bottom: 1px solid #e0e7ee;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafb;\n  font-weight: 700;\n  color: #1a3a52;\n  text-transform: uppercase;\n  font-size: 0.85rem;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: #5a6c7d;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f8fafb;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   .text-center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   .badge.badge-admin[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: #1e40af;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   .badge.badge-coach[_ngcontent-%COMP%] {\n  background: #d1fae5;\n  color: #065f46;\n}\n.user-config-container[_ngcontent-%COMP%]   .users-table[_ngcontent-%COMP%]   .badge.badge-staff[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.user-config-container[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 8px;\n}\n.user-config-container[_ngcontent-%COMP%]   .inline-form[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  margin-top: 8px;\n  padding: 10px;\n  background: #f8fafb;\n  border-radius: 8px;\n}\n.user-config-container[_ngcontent-%COMP%]   .reset-password-inline[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  margin-top: 8px;\n  padding: 10px;\n  background: #f8fafb;\n  border-radius: 8px;\n}\n.user-config-container[_ngcontent-%COMP%]   .reset-password-inline[_ngcontent-%COMP%]   .input-sm[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 8px 12px;\n  border: 2px solid #e0e7ee;\n  border-radius: 8px;\n  font-size: 0.9rem;\n}\n.user-config-container[_ngcontent-%COMP%]   .reset-password-inline[_ngcontent-%COMP%]   .input-sm[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #3b6fad;\n}\n.user-config-container[_ngcontent-%COMP%]   .input-edit[_ngcontent-%COMP%], \n.user-config-container[_ngcontent-%COMP%]   .select-edit[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px 12px;\n  border: 2px solid #3b6fad;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  background: #fff;\n}\n.user-config-container[_ngcontent-%COMP%]   .input-edit[_ngcontent-%COMP%]:focus, \n.user-config-container[_ngcontent-%COMP%]   .select-edit[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #2c5c8f;\n  box-shadow: 0 0 0 3px rgba(59, 111, 173, 0.1);\n}\n@media (max-width: 768px) {\n  .user-config-container[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .action-buttons[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .inline-form[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .inline-form[_ngcontent-%COMP%]   .input-sm[_ngcontent-%COMP%], \n   .user-config-container[_ngcontent-%COMP%]   .inline-form[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .reset-password-inline[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .reset-password-inline[_ngcontent-%COMP%]   .input-sm[_ngcontent-%COMP%], \n   .user-config-container[_ngcontent-%COMP%]   .reset-password-inline[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media (max-width: 480px) {\n  .user-config-container[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n  }\n  .user-config-container[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n    padding: 10px 16px;\n    font-size: 0.9rem;\n  }\n}\n/*# sourceMappingURL=user-configuration.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserConfiguration, [{
    type: Component,
    args: [{ selector: "app-user-configuration", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatSelectModule,
      MatFormFieldModule
    ], template: `<div class="user-config-container">\r
  <div class="page-header">\r
    <h1>\u2699\uFE0F User Configuration</h1>\r
    <p>Kelola user, tambah user baru, edit, dan reset password</p>\r
  </div>\r
\r
  <!-- Loading Indicator -->\r
  <div *ngIf="isLoading()" class="loading-overlay">\r
    <div class="spinner"></div>\r
    <p>Loading...</p>\r
  </div>\r
\r
  <!-- Messages -->\r
  <div *ngIf="successMessage() || errorMessage()" class="message-container">\r
    <div *ngIf="successMessage()" class="alert alert-success">\r
      \u2705 {{ successMessage() }}\r
    </div>\r
    <div *ngIf="errorMessage()" class="alert alert-error">\r
      \u274C {{ errorMessage() }}\r
    </div>\r
  </div>\r
\r
  <!-- Form Tambah User Baru -->\r
  <div class="card add-user-card">\r
    <div class="card-header">\r
      <h2>\u2795 Tambah User Baru</h2>\r
    </div>\r
    <div class="card-body">\r
      <form (submit)="addUser(); $event.preventDefault()" class="add-user-form">\r
        <div class="form-row">\r
          <div class="form-group">\r
            <label for="username">Username *</label>\r
            <input type="text" id="username" [(ngModel)]="newUser().username" name="username" placeholder="username" required />\r
          </div>\r
\r
          <div class="form-group">\r
            <label for="email">Email *</label>\r
            <input type="email" id="email" [(ngModel)]="newUser().email" name="email" placeholder="user@example.com" required />\r
          </div>\r
        </div>\r
\r
        <div class="form-row">\r
          <div class="form-group">\r
            <label for="phone">Phone Number</label>\r
            <input type="tel" id="phone" [(ngModel)]="newUser().phone" name="phone" placeholder="081234567890" />\r
          </div>\r
\r
          <div class="form-group">\r
            <label for="fullName">Full Name</label>\r
            <input type="text" id="fullName" [(ngModel)]="newUser().fullName" name="fullName" placeholder="John Doe" />\r
          </div>\r
        </div>\r
\r
        <div class="form-row">\r
          <div class="form-group">\r
            <label for="role">Role *</label>\r
            <select id="role" [(ngModel)]="newUser().role" name="role">\r
              <option value="admin">Admin</option>\r
              <option value="superadmin">Super Admin</option>\r
              <option value="coach">Coach</option>\r
              <option value="staff">Staff</option>\r
              <option value="user">User</option>\r
            </select>\r
          </div>\r
\r
          <div class="form-group">\r
            <label for="password">Password *</label>\r
            <input type="password" id="password" [(ngModel)]="newUser().password" name="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" minlength="6" required />\r
            <small>Minimal 6 karakter</small>\r
          </div>\r
        </div>\r
\r
        <!-- Coach selector, muncul hanya jika role 'coach' -->\r
        <mat-form-field appearance="fill" class="full-width" *ngIf="newUser().role === 'coach'">\r
  <mat-label>Link to Coach Data *</mat-label>\r
  <mat-select [(value)]="newUser().coachId" name="coachId" required panelClass="scrollable-select-panel">\r
    <mat-option [value]="''">-- Pilih Pelatih --</mat-option>\r
    <mat-option *ngFor="let coach of coaches()" [value]="coach._id">\r
      {{ coach.fullName }}\r
    </mat-option>\r
  </mat-select>\r
  <small>Hubungkan akun ini dengan data pelatih yang sudah ada</small>\r
</mat-form-field>\r
\r
\r
        <button type="submit" class="btn btn-primary">\u2795 Tambah User</button>\r
      </form>\r
    </div>\r
  </div>\r
\r
  <!-- Daftar User -->\r
  <div class="card user-list-card">\r
    <div class="card-header">\r
      <h2>\u{1F465} Daftar User</h2>\r
      <button class="btn btn-secondary btn-sm" (click)="loadUsers()">\u{1F504} Refresh</button>\r
    </div>\r
    <div class="card-body" style="max-height:400px; overflow-y:auto;">\r
      <div class="table-container">\r
        <table class="users-table">\r
          <thead>\r
            <tr>\r
              <th>Username</th>\r
              <th>Email</th>\r
              <th>Phone</th>\r
              <th>Full Name</th>\r
              <th>Role</th>\r
              <th>Coach Link</th>\r
              <th>Actions</th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            <!-- Empty State -->\r
            <tr *ngIf="users().length === 0 && !isLoading()">\r
              <td colspan="7" class="text-center">Tidak ada user</td>\r
            </tr>\r
\r
            <!-- User Rows -->\r
            <tr *ngFor="let user of users()">\r
              <!-- View Mode -->\r
              <ng-container *ngIf="editingUserId !== user._id">\r
                <td>{{ user.username }}</td>\r
                <td>{{ user.email || '-' }}</td>\r
                <td>{{ user.phone || '-' }}</td>\r
                <td>{{ user.fullName || '-' }}</td>\r
                <td><span class="badge badge-{{ user.role }}">{{ getRoleLabel(user.role) }}</span></td>\r
                <td>\r
                  <span *ngIf="user.role === 'coach' && user.coachId" class="coach-link">\u{1F517} {{ getCoachName(user.coachId) }}</span>\r
                  <span *ngIf="user.role === 'coach' && !user.coachId" class="no-link">\u26A0\uFE0F Not linked</span>\r
                  <span *ngIf="user.role !== 'coach'">-</span>\r
                </td>\r
                <td>\r
                  <div class="action-buttons">\r
                    <button class="btn btn-info btn-sm" (click)="startEditUser(user)" title="Edit User">\u270F\uFE0F Edit</button>\r
                    <button class="btn btn-warning btn-sm"\r
                      *ngIf="resetPasswordUserId !== user._id" (click)="startResetPassword(user._id!)" title="Reset Password">\u{1F511} Reset</button>\r
                    <button class="btn btn-danger btn-sm" (click)="deleteUser(user._id!, user.username)" title="Hapus User">\u{1F5D1}\uFE0F Hapus</button>\r
                  </div>\r
\r
                  <!-- Reset Password Inline Form -->\r
                  <div *ngIf="resetPasswordUserId === user._id" class="inline-form reset-password-inline">\r
                    <input type="password" [(ngModel)]="newPassword" name="newPassword{{ user._id }}"\r
                      placeholder="New Password (min 6 char)" class="input-sm" minlength="6" />\r
                    <button class="btn btn-success btn-sm" (click)="resetPassword()">\u2713 Save</button>\r
                    <button class="btn btn-secondary btn-sm" (click)="cancelResetPassword()">\u2715 Cancel</button>\r
                  </div>\r
                </td>\r
              </ng-container>\r
\r
              <!-- Edit Mode -->\r
              <ng-container *ngIf="editingUserId === user._id">\r
                <td><input type="text" [(ngModel)]="editForm.username" name="editUsername{{ user._id }}" class="input-edit" placeholder="Username" /></td>\r
                <td><input type="email" [(ngModel)]="editForm.email" name="editEmail{{ user._id }}" class="input-edit" placeholder="Email" /></td>\r
                <td><input type="tel" [(ngModel)]="editForm.phone" name="editPhone{{ user._id }}" class="input-edit" placeholder="Phone Number" /></td>\r
                <td><input type="text" [(ngModel)]="editForm.fullName" name="editFullName{{ user._id }}" class="input-edit" placeholder="Full Name" /></td>\r
                <td>\r
                  <select [(ngModel)]="editForm.role" name="editRole{{ user._id }}" class="select-edit">\r
                    <option value="admin">Admin</option>\r
                    <option value="superadmin">Super Admin</option>\r
                    <option value="coach">Coach</option>\r
                    <option value="staff">Staff</option>\r
                    <option value="user">User</option>\r
                  </select>\r
                </td>\r
                <td>\r
                  <select *ngIf="editForm.role === 'coach'" [(ngModel)]="editForm.coachId" name="editCoachId{{ user._id }}" class="select-edit" required>\r
                    <option value="">-- Pilih Pelatih --</option>\r
                    <option *ngFor="let coach of coaches()" [value]="coach._id">{{ coach.fullName }}</option>\r
                  </select>\r
                  <span *ngIf="editForm.role !== 'coach'">-</span>\r
                </td>\r
                <td>\r
                  <div class="action-buttons">\r
                    <button class="btn btn-success btn-sm" (click)="saveEdit()">\u2713 Save</button>\r
                    <button class="btn btn-secondary btn-sm" (click)="cancelEdit()">\u2715 Cancel</button>\r
                  </div>\r
                </td>\r
              </ng-container>\r
            </tr>\r
          </tbody>\r
        </table>\r
      </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/pages/sidebar/user-configuration/user-configuration.scss */\n.user-config-container {\n  padding: 30px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.user-config-container .user-list-card .card-body {\n  max-height: 400px;\n  overflow-y: auto;\n}\n.user-config-container .page-header {\n  margin-bottom: 30px;\n}\n.user-config-container .page-header h1 {\n  font-size: 2rem;\n  color: #1a3a52;\n  margin-bottom: 8px;\n  font-weight: 700;\n}\n.user-config-container .page-header p {\n  color: #5a6c7d;\n  font-size: 1rem;\n}\n.user-config-container .loading-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(255, 255, 255, 0.9);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n}\n.user-config-container .loading-overlay .spinner {\n  width: 50px;\n  height: 50px;\n  border: 4px solid #e0e7ee;\n  border-top-color: #3b6fad;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n.user-config-container .loading-overlay p {\n  margin-top: 15px;\n  color: #3b6fad;\n  font-weight: 600;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.user-config-container .message-container {\n  margin-bottom: 25px;\n}\n.user-config-container .alert {\n  padding: 15px 20px;\n  border-radius: 10px;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.user-config-container .alert.alert-success {\n  background: #d1fae5;\n  color: #065f46;\n  border: 1px solid #6ee7b7;\n}\n.user-config-container .alert.alert-error {\n  background: #fee2e2;\n  color: #991b1b;\n  border: 1px solid #fca5a5;\n}\n.user-config-container select[size] {\n  max-height: 150px;\n  overflow-y: auto;\n}\n.user-config-container .card {\n  background: white;\n  border-radius: 15px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);\n  margin-bottom: 25px;\n  overflow: hidden;\n}\n.user-config-container .card .card-header {\n  padding: 20px 25px;\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  color: white;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.user-config-container .card .card-header h2 {\n  font-size: 1.4rem;\n  margin: 0;\n  font-weight: 700;\n}\n.user-config-container .card .card-body {\n  padding: 30px;\n}\n.user-config-container .add-user-form {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.user-config-container .add-user-form .form-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}\n@media (max-width: 768px) {\n  .user-config-container .add-user-form .form-row {\n    grid-template-columns: 1fr;\n  }\n}\n.user-config-container .add-user-form .form-group {\n  display: flex;\n  flex-direction: column;\n}\n.user-config-container .add-user-form .form-group label {\n  margin-bottom: 8px;\n  font-weight: 600;\n  color: #1a3a52;\n  font-size: 0.95rem;\n}\n.user-config-container .add-user-form .form-group input,\n.user-config-container .add-user-form .form-group select {\n  padding: 12px 15px;\n  font-size: 1rem;\n  border: 2px solid #e0e7ee;\n  border-radius: 10px;\n  transition: all 0.3s ease;\n}\n.user-config-container .add-user-form .form-group input:focus,\n.user-config-container .add-user-form .form-group select:focus {\n  outline: none;\n  border-color: #3b6fad;\n  box-shadow: 0 0 0 3px rgba(59, 111, 173, 0.1);\n}\n.user-config-container .btn {\n  padding: 12px 24px;\n  border: none;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  font-size: 1rem;\n}\n.user-config-container .btn:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}\n.user-config-container .btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.user-config-container .btn.btn-primary {\n  background:\n    linear-gradient(\n      135deg,\n      #3b6fad,\n      #6199c4);\n  color: white;\n}\n.user-config-container .btn.btn-secondary {\n  background: #e0e7ee;\n  color: #1a3a52;\n}\n.user-config-container .btn.btn-info {\n  background: #3b82f6;\n  color: white;\n}\n.user-config-container .btn.btn-info:hover {\n  background: #2563eb;\n}\n.user-config-container .btn.btn-warning {\n  background: #fbbf24;\n  color: #78350f;\n}\n.user-config-container .btn.btn-success {\n  background: #10b981;\n  color: white;\n}\n.user-config-container .btn.btn-danger {\n  background: #ef4444;\n  color: white;\n}\n.user-config-container .btn.btn-danger:hover {\n  background: #dc2626;\n}\n.user-config-container .btn.btn-sm {\n  padding: 8px 16px;\n  font-size: 0.9rem;\n}\n.user-config-container .table-container {\n  overflow-x: auto;\n}\n.user-config-container .users-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.user-config-container .users-table th,\n.user-config-container .users-table td {\n  padding: 15px;\n  text-align: left;\n  border-bottom: 1px solid #e0e7ee;\n}\n.user-config-container .users-table th {\n  background: #f8fafb;\n  font-weight: 700;\n  color: #1a3a52;\n  text-transform: uppercase;\n  font-size: 0.85rem;\n}\n.user-config-container .users-table td {\n  color: #5a6c7d;\n}\n.user-config-container .users-table tr:hover {\n  background: #f8fafb;\n}\n.user-config-container .users-table .text-center {\n  text-align: center;\n}\n.user-config-container .users-table .badge {\n  display: inline-block;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n}\n.user-config-container .users-table .badge.badge-admin {\n  background: #dbeafe;\n  color: #1e40af;\n}\n.user-config-container .users-table .badge.badge-coach {\n  background: #d1fae5;\n  color: #065f46;\n}\n.user-config-container .users-table .badge.badge-staff {\n  background: #fef3c7;\n  color: #92400e;\n}\n.user-config-container .action-buttons {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 8px;\n}\n.user-config-container .inline-form {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  margin-top: 8px;\n  padding: 10px;\n  background: #f8fafb;\n  border-radius: 8px;\n}\n.user-config-container .reset-password-inline {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  margin-top: 8px;\n  padding: 10px;\n  background: #f8fafb;\n  border-radius: 8px;\n}\n.user-config-container .reset-password-inline .input-sm {\n  flex: 1;\n  padding: 8px 12px;\n  border: 2px solid #e0e7ee;\n  border-radius: 8px;\n  font-size: 0.9rem;\n}\n.user-config-container .reset-password-inline .input-sm:focus {\n  outline: none;\n  border-color: #3b6fad;\n}\n.user-config-container .input-edit,\n.user-config-container .select-edit {\n  width: 100%;\n  padding: 8px 12px;\n  border: 2px solid #3b6fad;\n  border-radius: 8px;\n  font-size: 0.9rem;\n  background: #fff;\n}\n.user-config-container .input-edit:focus,\n.user-config-container .select-edit:focus {\n  outline: none;\n  border-color: #2c5c8f;\n  box-shadow: 0 0 0 3px rgba(59, 111, 173, 0.1);\n}\n@media (max-width: 768px) {\n  .user-config-container {\n    padding: 20px;\n  }\n  .user-config-container .page-header h1 {\n    font-size: 1.6rem;\n  }\n  .user-config-container .card .card-body {\n    padding: 20px;\n  }\n  .user-config-container .action-buttons {\n    flex-direction: column;\n  }\n  .user-config-container .action-buttons .btn {\n    width: 100%;\n  }\n  .user-config-container .inline-form {\n    flex-direction: column;\n  }\n  .user-config-container .inline-form .input-sm,\n  .user-config-container .inline-form .btn {\n    width: 100%;\n  }\n  .user-config-container .reset-password-inline {\n    flex-direction: column;\n  }\n  .user-config-container .reset-password-inline .input-sm,\n  .user-config-container .reset-password-inline .btn {\n    width: 100%;\n  }\n}\n@media (max-width: 480px) {\n  .user-config-container {\n    padding: 15px;\n  }\n  .user-config-container .page-header h1 {\n    font-size: 1.4rem;\n  }\n  .user-config-container .btn {\n    padding: 10px 16px;\n    font-size: 0.9rem;\n  }\n}\n/*# sourceMappingURL=user-configuration.css.map */\n"] }]
  }], () => [{ type: UserService }, { type: CoachService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserConfiguration, { className: "UserConfiguration", filePath: "src/app/pages/sidebar/user-configuration/user-configuration.ts", lineNumber: 20 });
})();
export {
  UserConfiguration
};
//# sourceMappingURL=user-configuration-DUNEERGX.mjs.map
