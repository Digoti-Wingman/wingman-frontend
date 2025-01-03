import {
  AuthService,
  AuthenticationAPIPaths,
  AuthenticationRoutePaths,
  IconsProviderModule
} from "./chunk-VUZTINYS.js";
import {
  NgZorroAntdModule,
  NzButtonComponent,
  NzCardComponent,
  NzCarouselComponent,
  NzCarouselContentDirective,
  NzColDirective,
  NzFormControlComponent,
  NzFormItemComponent,
  NzInputDirective,
  NzInputGroupComponent,
  NzInputGroupWhitSuffixOrPrefixDirective,
  NzRowDirective,
  NzTransitionPatchDirective,
  NzWaveDirective,
  RoutePaths
} from "./chunk-KDZULCDE.js";
import "./chunk-XS6PHJBR.js";
import {
  ApiPaths,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  HttpClient,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NzIconDirective,
  ReactiveFormsModule,
  Router,
  RouterLink,
  RouterModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-R5GALBJI.js";
import {
  CommonModule,
  Location,
  NgForOf,
  NgIf,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-OXEMPSW3.js";
import "./chunk-4MWRP73S.js";

// src/app/authentication/shared/services/authentication.service.ts
var AuthenticationService = class _AuthenticationService {
  http = inject(HttpClient);
  api = new ApiPaths();
  r_api = new AuthenticationAPIPaths();
  constructor() {
  }
  postRegisterUser(formData) {
    return this.http.post(`${this.api.base_url}${this.r_api.post_register_user}`, formData);
  }
  postLogin(data) {
    return this.http.post(`${this.api.base_url}${this.r_api.post_login}`, data);
  }
  static \u0275fac = function AuthenticationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthenticationService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthenticationService, factory: _AuthenticationService.\u0275fac, providedIn: "root" });
};

// src/app/authentication/authentication/authentication.component.ts
var _c0 = (a0, a1) => [a0, a1];
function AuthenticationComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "img", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const img_r2 = ctx.$implicit;
    const i_r3 = ctx.index;
    \u0275\u0275advance();
    \u0275\u0275property("src", img_r2, \u0275\u0275sanitizeUrl)("alt", "Carousel image " + (i_r3 + 1));
  }
}
function AuthenticationComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 19);
  }
  if (rf & 2) {
    const index_r4 = ctx.index;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", index_r4 === ctx_r4.activeIndex);
  }
}
function AuthenticationComponent_nz_card_9_ng_template_12_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Please enter your email ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_9_ng_template_12_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Please enter a valid email ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_9_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_9_ng_template_12_ng_container_0_Template, 2, 0, "ng-container", 35)(1, AuthenticationComponent_nz_card_9_ng_template_12_ng_container_1_Template, 2, 0, "ng-container", 35);
  }
  if (rf & 2) {
    const control_r7 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r7.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", control_r7.hasError("email"));
  }
}
function AuthenticationComponent_nz_card_9_ng_template_20_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Please enter your email ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_9_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_9_ng_template_20_ng_container_0_Template, 2, 0, "ng-container", 35);
  }
  if (rf & 2) {
    const control_r8 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r8.hasError("required"));
  }
}
function AuthenticationComponent_nz_card_9_ng_template_22_span_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_9_ng_template_22_span_0_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.show_pass = !ctx_r4.show_pass);
    });
    \u0275\u0275elementEnd();
  }
}
function AuthenticationComponent_nz_card_9_ng_template_22_span_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_9_ng_template_22_span_1_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.show_pass = !ctx_r4.show_pass);
    });
    \u0275\u0275elementEnd();
  }
}
function AuthenticationComponent_nz_card_9_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_9_ng_template_22_span_0_Template, 1, 0, "span", 36)(1, AuthenticationComponent_nz_card_9_ng_template_22_span_1_Template, 1, 0, "span", 37);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngIf", ctx_r4.show_pass);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r4.show_pass);
  }
}
function AuthenticationComponent_nz_card_9_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1, " Forgot Password? ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(1, _c0, "/" + ctx_r4.globalRoutePath.authentication, ctx_r4.authRoutePath.forgot_password));
  }
}
function AuthenticationComponent_nz_card_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nz-card", 20)(1, "div", 21);
    \u0275\u0275element(2, "img", 22);
    \u0275\u0275text(3, " Wingman ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "form", 23);
    \u0275\u0275listener("ngSubmit", function AuthenticationComponent_nz_card_9_Template_form_ngSubmit_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onLogin());
    });
    \u0275\u0275elementStart(5, "div", 24);
    \u0275\u0275text(6, "Login");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 25);
    \u0275\u0275text(8, "Enter Email Address or Mobile Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "nz-form-item", 26)(10, "nz-form-control", 27);
    \u0275\u0275element(11, "input", 28);
    \u0275\u0275template(12, AuthenticationComponent_nz_card_9_ng_template_12_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 25);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "nz-form-item", 26)(17, "nz-form-control", 27)(18, "nz-input-group", 29);
    \u0275\u0275element(19, "input", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, AuthenticationComponent_nz_card_9_ng_template_20_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(22, AuthenticationComponent_nz_card_9_ng_template_22_Template, 2, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, AuthenticationComponent_nz_card_9_div_24_Template, 2, 4, "div", 31);
    \u0275\u0275elementStart(25, "div", 32)(26, "button", 33);
    \u0275\u0275text(27, " Login ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 34);
    \u0275\u0275text(29, " Privacy Policy ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const emailError_r11 = \u0275\u0275reference(13);
    const passwordError_r12 = \u0275\u0275reference(21);
    const suffixIconEye_r13 = \u0275\u0275reference(23);
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("formGroup", ctx_r4.loginForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("nzErrorTip", emailError_r11);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r4.router_url.includes(ctx_r4.authRoutePath.first_time_login) ? "Set" : "", " Password ");
    \u0275\u0275advance(2);
    \u0275\u0275property("nzErrorTip", passwordError_r12);
    \u0275\u0275advance();
    \u0275\u0275property("nzSuffix", suffixIconEye_r13);
    \u0275\u0275advance();
    \u0275\u0275property("type", ctx_r4.show_pass ? "text" : "password");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r4.router_url.includes(ctx_r4.authRoutePath.login));
  }
}
function AuthenticationComponent_nz_card_10_ng_template_16_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Please enter your email ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_10_ng_template_16_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Please enter a valid email ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_10_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_10_ng_template_16_ng_container_0_Template, 2, 0, "ng-container", 35)(1, AuthenticationComponent_nz_card_10_ng_template_16_ng_container_1_Template, 2, 0, "ng-container", 35);
  }
  if (rf & 2) {
    const control_r15 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r15.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", control_r15.hasError("email"));
  }
}
function AuthenticationComponent_nz_card_10_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 47);
  }
}
function AuthenticationComponent_nz_card_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nz-card", 20)(1, "div", 21)(2, "span", 41);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_10_Template_span_click_2_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onBack());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 22);
    \u0275\u0275text(4, " Wingman ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 42)(6, "div", 24);
    \u0275\u0275text(7, "Forgot Password?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 43);
    \u0275\u0275text(9, " We will send you a One Time Password on this email address ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 25);
    \u0275\u0275text(11, "Enter Email Address or Mobile Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "nz-form-item", 26)(13, "nz-form-control", 27)(14, "nz-input-group", 44);
    \u0275\u0275element(15, "input", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, AuthenticationComponent_nz_card_10_ng_template_16_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(18, AuthenticationComponent_nz_card_10_ng_template_18_Template, 1, 0, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 42)(21, "button", 46);
    \u0275\u0275text(22, " Send ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const emailError_r16 = \u0275\u0275reference(17);
    const prefixIconMail_r17 = \u0275\u0275reference(19);
    \u0275\u0275advance(13);
    \u0275\u0275property("nzErrorTip", emailError_r16);
    \u0275\u0275advance();
    \u0275\u0275property("nzPrefix", prefixIconMail_r17);
  }
}
function AuthenticationComponent_nz_card_11_ng_template_21_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Pleaes enter otp ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_11_ng_template_21_ng_container_0_Template, 2, 0, "ng-container", 35);
  }
  if (rf & 2) {
    const control_r23 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r23.hasError("required"));
  }
}
function AuthenticationComponent_nz_card_11_ng_template_35_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Please enter your password ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_35_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Your password must be alphanumeric and atleast 8 characters long including a special character ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_11_ng_template_35_ng_container_0_Template, 2, 0, "ng-container", 35)(1, AuthenticationComponent_nz_card_11_ng_template_35_ng_container_1_Template, 2, 0, "ng-container", 35);
  }
  if (rf & 2) {
    const control_r24 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r24.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", control_r24.hasError("pattern"));
  }
}
function AuthenticationComponent_nz_card_11_ng_template_37_span_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_11_ng_template_37_span_0_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.show_pass = !ctx_r4.show_pass);
    });
    \u0275\u0275elementEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_37_span_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_11_ng_template_37_span_1_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.show_pass = !ctx_r4.show_pass);
    });
    \u0275\u0275elementEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_11_ng_template_37_span_0_Template, 1, 0, "span", 36)(1, AuthenticationComponent_nz_card_11_ng_template_37_span_1_Template, 1, 0, "span", 37);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngIf", ctx_r4.show_pass);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r4.show_pass);
  }
}
function AuthenticationComponent_nz_card_11_ng_template_45_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Please enter your password ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_45_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Your password must be alphanumeric and atleast 8 characters long including a special character ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_45_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Passwords do not match ");
    \u0275\u0275elementContainerEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_11_ng_template_45_ng_container_0_Template, 2, 0, "ng-container", 35)(1, AuthenticationComponent_nz_card_11_ng_template_45_ng_container_1_Template, 2, 0, "ng-container", 35)(2, AuthenticationComponent_nz_card_11_ng_template_45_ng_container_2_Template, 2, 0, "ng-container", 35);
  }
  if (rf & 2) {
    const control_r27 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r27.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", control_r27.hasError("pattern"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", control_r27.hasError("match"));
  }
}
function AuthenticationComponent_nz_card_11_ng_template_47_span_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_11_ng_template_47_span_0_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.show_pass = !ctx_r4.show_pass);
    });
    \u0275\u0275elementEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_47_span_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_11_ng_template_47_span_1_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r4 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r4.show_pass = !ctx_r4.show_pass);
    });
    \u0275\u0275elementEnd();
  }
}
function AuthenticationComponent_nz_card_11_ng_template_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AuthenticationComponent_nz_card_11_ng_template_47_span_0_Template, 1, 0, "span", 36)(1, AuthenticationComponent_nz_card_11_ng_template_47_span_1_Template, 1, 0, "span", 37);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngIf", ctx_r4.show_pass);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r4.show_pass);
  }
}
function AuthenticationComponent_nz_card_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nz-card", 20)(1, "div", 21)(2, "span", 41);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_11_Template_span_click_2_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onBack());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 22);
    \u0275\u0275text(4, " Wingman ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 42)(6, "div", 24);
    \u0275\u0275text(7, "Enter OTP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 43);
    \u0275\u0275text(9, " Enter OTP received on registered email address ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "nz-form-item", 48)(11, "nz-form-control", 27)(12, "div", 49)(13, "input", 50, 5);
    \u0275\u0275listener("keyup", function AuthenticationComponent_nz_card_11_Template_input_keyup_13_listener($event) {
      \u0275\u0275restoreView(_r18);
      const otp1_r19 = \u0275\u0275reference(14);
      const otp2_r20 = \u0275\u0275reference(16);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.moveFocus($event, otp1_r19, otp2_r20));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 50, 6);
    \u0275\u0275listener("keyup", function AuthenticationComponent_nz_card_11_Template_input_keyup_15_listener($event) {
      \u0275\u0275restoreView(_r18);
      const otp2_r20 = \u0275\u0275reference(16);
      const otp3_r21 = \u0275\u0275reference(18);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.moveFocus($event, otp2_r20, otp3_r21));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 50, 7);
    \u0275\u0275listener("keyup", function AuthenticationComponent_nz_card_11_Template_input_keyup_17_listener($event) {
      \u0275\u0275restoreView(_r18);
      const otp3_r21 = \u0275\u0275reference(18);
      const otp4_r22 = \u0275\u0275reference(20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.moveFocus($event, otp3_r21, otp4_r22));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 51, 8);
    \u0275\u0275listener("keyup", function AuthenticationComponent_nz_card_11_Template_input_keyup_19_listener($event) {
      \u0275\u0275restoreView(_r18);
      const otp4_r22 = \u0275\u0275reference(20);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.moveFocus($event, otp4_r22, null));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, AuthenticationComponent_nz_card_11_ng_template_21_Template, 1, 1, "ng-template", null, 9, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 43);
    \u0275\u0275text(24, " Didn\u2019t receive an OTP? ");
    \u0275\u0275elementStart(25, "u", 52);
    \u0275\u0275text(26, " Resend OTP ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 53);
    \u0275\u0275text(28, "Change Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 25);
    \u0275\u0275text(30, "Enter Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "nz-form-item", 26)(32, "nz-form-control", 27)(33, "nz-input-group", 29);
    \u0275\u0275element(34, "input", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275template(35, AuthenticationComponent_nz_card_11_ng_template_35_Template, 2, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(37, AuthenticationComponent_nz_card_11_ng_template_37_Template, 2, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 25);
    \u0275\u0275text(40, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "nz-form-item", 26)(42, "nz-form-control", 27)(43, "nz-input-group", 29);
    \u0275\u0275element(44, "input", 55);
    \u0275\u0275elementEnd();
    \u0275\u0275template(45, AuthenticationComponent_nz_card_11_ng_template_45_Template, 3, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(47, AuthenticationComponent_nz_card_11_ng_template_47_Template, 2, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 42)(50, "button", 46);
    \u0275\u0275text(51, " Change Password ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const OTPERROR_r30 = \u0275\u0275reference(22);
    const passwordError_r31 = \u0275\u0275reference(36);
    const suffixIconEye_r32 = \u0275\u0275reference(38);
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("nzErrorTip", OTPERROR_r30);
    \u0275\u0275advance(21);
    \u0275\u0275property("nzErrorTip", passwordError_r31);
    \u0275\u0275advance();
    \u0275\u0275property("nzSuffix", suffixIconEye_r32);
    \u0275\u0275advance();
    \u0275\u0275property("type", ctx_r4.show_pass ? "text" : "password");
    \u0275\u0275advance(8);
    \u0275\u0275property("nzErrorTip", passwordError_r31);
    \u0275\u0275advance();
    \u0275\u0275property("nzSuffix", suffixIconEye_r32);
    \u0275\u0275advance();
    \u0275\u0275property("type", ctx_r4.show_pass ? "text" : "password");
  }
}
function AuthenticationComponent_nz_card_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nz-card", 20)(1, "div", 21)(2, "span", 41);
    \u0275\u0275listener("click", function AuthenticationComponent_nz_card_12_Template_span_click_2_listener() {
      \u0275\u0275restoreView(_r33);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onBack());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 22);
    \u0275\u0275text(4, " Wingman ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "form", 42)(6, "div", 24);
    \u0275\u0275text(7, "Password changed successfully");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 43);
    \u0275\u0275text(9, "Please Login with your new password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 42)(11, "button", 56);
    \u0275\u0275text(12, " Back to login ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction2(1, _c0, "/" + ctx_r4.globalRoutePath.authentication, ctx_r4.authRoutePath.login));
  }
}
var AuthenticationComponent = class _AuthenticationComponent {
  router;
  location;
  fb = inject(FormBuilder);
  http = inject(AuthenticationService);
  auth = inject(AuthService);
  show_pass = false;
  carousel_img = [
    "assets/icons/carousel_img_1.svg",
    "assets/icons/carousel_img_2.svg",
    "assets/icons/carousel_img_3.svg"
  ];
  activeIndex = 0;
  router_url;
  globalRoutePath = new RoutePaths();
  authRoutePath = new AuthenticationRoutePaths();
  loginForm = this.fb.group({
    email: ["", [Validators.required]],
    password: ["", [Validators.required]]
  });
  constructor(router, location) {
    this.router = router;
    this.location = location;
  }
  ngOnInit() {
    this.router_url = this.router.url.split("/");
  }
  onIndexChange(index) {
    this.activeIndex = index;
  }
  // otp change focus
  moveFocus(event, currentInput, nextInput) {
    const inputValue = event.target.value;
    if (inputValue.length === 1 && nextInput) {
      nextInput.focus();
    } else if (event.key === "Backspace" && currentInput.value === "") {
      const previousInput = currentInput.previousElementSibling;
      if (previousInput) {
        previousInput.focus();
      }
    }
  }
  // go back url
  onBack() {
    this.location.back();
  }
  onLogin() {
    const data = {};
    data["email"] = this.loginForm.get("email")?.value?.toString()?.toLowerCase();
    data["password"] = this.loginForm.get("password")?.value;
    this.http.postLogin(data).subscribe({
      next: (res) => {
        this.auth.login(res?.access_token);
      },
      error: (err) => {
        console.log(err);
        this.auth.failedLogin(err?.error?.detail ?? "Login failed");
      }
    });
  }
  static \u0275fac = function AuthenticationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthenticationComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(Location));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuthenticationComponent, selectors: [["app-authentication"]], decls: 13, vars: 6, consts: [["dot", ""], ["emailError", ""], ["passwordError", ""], ["suffixIconEye", ""], ["prefixIconMail", ""], ["otp1", ""], ["otp2", ""], ["otp3", ""], ["otp4", ""], ["OTPERROR", ""], [1, "auth-container"], [1, "container-fluid", "svw-100"], [1, "row"], [1, "col-md-6"], ["nzAutoPlay", "", 3, "nzAfterChange", "nzDotRender"], ["nz-carousel-content", "", "class", "d-flex justify-content-center align-items-center", 4, "ngFor", "ngForOf"], ["class", "p-4", 4, "ngIf"], ["nz-carousel-content", "", 1, "d-flex", "justify-content-center", "align-items-center"], ["width", "100%", "height", "90%", 3, "src", "alt"], [1, "dot"], [1, "p-4"], [1, "header"], ["src", "assets/logos/wingman_logo.svg", "alt", "wingman", "width", "48px", "height", "35px"], [1, "mt-5", 3, "ngSubmit", "formGroup"], [1, "sub-header"], [1, "lable", "mt-3"], [1, "mt-2"], [3, "nzErrorTip"], ["placeholder", "Enter your email", "nzAllowClear", "", "nz-input", "", "type", "text", "formControlName", "email", 1, "login-form-input"], [1, "login-form-input", 3, "nzSuffix"], ["placeholder", "Enter your password", "nzAllowClear", "", "nz-input", "", "formControlName", "password", 3, "type"], ["class", "mt-3 text-end cursor-pointer text-secondary font-weight-500", 3, "routerLink", 4, "ngIf"], [1, "mt-4"], ["nz-button", "", "type", "submit", 1, "bg-secondary", "common-btn", "text-white", "w-100"], [1, "mt-3", "cursor-pointer", "text-secondary", "font-weight-500"], [4, "ngIf"], ["nz-icon", "", "nzType", "eye", "nzTheme", "outline", "class", "text-secondary cursor-pointer", 3, "click", 4, "ngIf"], ["nz-icon", "", "nzType", "eye-invisible", "nzTheme", "outline", "class", "text-secondary cursor-pointer", 3, "click", 4, "ngIf"], ["nz-icon", "", "nzType", "eye", "nzTheme", "outline", 1, "text-secondary", "cursor-pointer", 3, "click"], ["nz-icon", "", "nzType", "eye-invisible", "nzTheme", "outline", 1, "text-secondary", "cursor-pointer", 3, "click"], [1, "mt-3", "text-end", "cursor-pointer", "text-secondary", "font-weight-500", 3, "routerLink"], ["nz-icon", "", "nzType", "arrow-left", "nzTheme", "outline", 1, "mr-3", "text-black", "cursor-pointer", 3, "click"], [1, "mt-5"], [1, "note", "mt-2"], [1, "login-form-input", 3, "nzPrefix"], ["placeholder", "Enter your email", "nzAllowClear", "", "nz-input", "", "type", "text"], ["nz-button", "", 1, "bg-secondary", "common-btn", "text-white", "w-100"], ["nz-icon", "", "nzType", "mail", "nzTheme", "outline", 1, "text-07575B", "pr-2"], [1, "mt-2", "mb-0"], [1, "d-flex"], ["maxlength", "1", "nzAllowClear", "", "nz-input", "", "type", "text", "autocomplete", "one-time-code", 1, "otp-container", "mr-2", 3, "keyup"], ["maxlength", "1", "nzAllowClear", "", "nz-input", "", "type", "text", "autocomplete", "one-time-code", 1, "otp-container", 3, "keyup"], [1, "text-E7552F", "cursor-pointer"], [1, "sub-header", "mt-3"], ["placeholder", "Enter your password", "nzAllowClear", "", "nz-input", "", 3, "type"], ["placeholder", "Confirm Password", "nzAllowClear", "", "nz-input", "", 3, "type"], ["nz-button", "", 1, "bg-secondary", "common-btn", "text-white", "w-100", 3, "routerLink"]], template: function AuthenticationComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "div", 12)(3, "div", 13)(4, "nz-carousel", 14);
      \u0275\u0275listener("nzAfterChange", function AuthenticationComponent_Template_nz_carousel_nzAfterChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onIndexChange($event));
      });
      \u0275\u0275template(5, AuthenticationComponent_div_5_Template, 2, 2, "div", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275template(6, AuthenticationComponent_ng_template_6_Template, 1, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 13);
      \u0275\u0275template(9, AuthenticationComponent_nz_card_9_Template, 30, 7, "nz-card", 16)(10, AuthenticationComponent_nz_card_10_Template, 23, 2, "nz-card", 16)(11, AuthenticationComponent_nz_card_11_Template, 52, 7, "nz-card", 16)(12, AuthenticationComponent_nz_card_12_Template, 13, 4, "nz-card", 16);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      const dot_r34 = \u0275\u0275reference(7);
      \u0275\u0275advance(4);
      \u0275\u0275property("nzDotRender", dot_r34);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.carousel_img);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.router_url.includes(ctx.authRoutePath.first_time_login) || ctx.router_url.includes(ctx.authRoutePath.login));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.router_url.includes(ctx.authRoutePath.forgot_password));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.router_url.includes(ctx.authRoutePath.reset_password));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.router_url.includes(ctx.authRoutePath.reset_password_success));
    }
  }, dependencies: [NgForOf, NgIf, RouterLink, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzCarouselComponent, NzCarouselContentDirective, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormControlComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzInputGroupWhitSuffixOrPrefixDirective, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgForm, FormGroupDirective, FormControlName], styles: ["/* src/app/authentication/authentication/authentication.component.scss */\n.auth-container {\n  position: absolute;\n  top: 10%;\n  bottom: 10%;\n}\n.header {\n  font-size: 27.93px;\n  font-weight: 600;\n  line-height: 32.43px;\n  letter-spacing: 0.02em;\n  text-align: left;\n  text-underline-position: from-font;\n  text-decoration-skip-ink: none;\n  color: #327e5f;\n  display: flex;\n  align-items: center;\n}\n.sub-header {\n  font-family: Poppins;\n  font-size: 32px;\n  font-weight: 600;\n  line-height: 48px;\n  letter-spacing: 0.3000000119px;\n  text-align: left;\n  text-underline-position: from-font;\n  text-decoration-skip-ink: none;\n}\n.note {\n  font-family: Poppins;\n  color: #5D5C5D;\n  font-weight: 300;\n}\n.lable {\n  font-family: Poppins;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 21px;\n  letter-spacing: -0.3000000119px;\n  text-align: left;\n  text-underline-position: from-font;\n  text-decoration-skip-ink: none;\n  color: #0E0E0E;\n}\n.text-end {\n  text-align: end;\n}\n/*# sourceMappingURL=authentication.component.css.map */\n"], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuthenticationComponent, { className: "AuthenticationComponent", filePath: "src\\app\\authentication\\authentication\\authentication.component.ts", lineNumber: 18 });
})();

// src/app/authentication/authentication-routing.module.ts
var route_path = new AuthenticationRoutePaths();
var routes = [
  {
    path: "",
    children: [
      {
        path: route_path.login,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        }
      },
      {
        path: route_path.first_time_login,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        }
      },
      {
        path: route_path.forgot_password,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        }
      },
      {
        path: route_path.reset_password,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        }
      },
      {
        path: route_path.reset_password_success,
        component: AuthenticationComponent,
        // canActivate: [CustomPermissionsGuard],
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        }
      }
    ]
  }
];
var AuthenticationRoutingModule = class _AuthenticationRoutingModule {
  static \u0275fac = function AuthenticationRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthenticationRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AuthenticationRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/authentication/authentication.module.ts
var AuthenticationModule = class _AuthenticationModule {
  static \u0275fac = function AuthenticationModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthenticationModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AuthenticationModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    AuthenticationRoutingModule,
    IconsProviderModule,
    NgZorroAntdModule,
    FormsModule,
    ReactiveFormsModule
  ] });
};
export {
  AuthenticationModule
};
//# sourceMappingURL=chunk-HMOR5RUY.js.map
