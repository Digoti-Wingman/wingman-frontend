import {
  NzAffixModule,
  NzAlertModule,
  NzAnchorModule,
  NzAutocompleteModule,
  NzAvatarModule,
  NzBackTopModule,
  NzBadgeModule,
  NzBreadCrumbModule,
  NzButtonModule,
  NzCalendarModule,
  NzCardModule,
  NzCarouselModule,
  NzCascaderModule,
  NzCheckboxModule,
  NzCollapseModule,
  NzCommentModule,
  NzDatePickerModule,
  NzDescriptionsModule,
  NzDividerModule,
  NzDrawerModule,
  NzDropDownModule,
  NzEmptyModule,
  NzFormModule,
  NzGridModule,
  NzI18nModule,
  NzImageModule,
  NzInputModule,
  NzInputNumberModule,
  NzLayoutModule,
  NzListModule,
  NzMentionModule,
  NzMenuModule,
  NzModalModule,
  NzNoAnimationModule,
  NzNotificationModule,
  NzPageHeaderModule,
  NzPaginationModule,
  NzPipesModule,
  NzPopconfirmModule,
  NzPopoverModule,
  NzProgressModule,
  NzRadioModule,
  NzRateModule,
  NzResizableModule,
  NzResultModule,
  NzSelectModule,
  NzSkeletonModule,
  NzSliderModule,
  NzSpinModule,
  NzStatisticModule,
  NzStepsModule,
  NzSwitchModule,
  NzTableModule,
  NzTabsModule,
  NzTagModule,
  NzTimePickerModule,
  NzTimelineModule,
  NzToolTipModule,
  NzTransButtonModule,
  NzTransferModule,
  NzTreeModule,
  NzTreeSelectModule,
  NzTreeViewModule,
  NzTypographyModule,
  NzUploadModule,
  NzWaveModule,
  RoutePaths
} from "./chunk-KDZULCDE.js";
import {
  NzIconModule,
  NzMessageModule,
  NzMessageService,
  Router
} from "./chunk-R5GALBJI.js";
import {
  inject,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule
} from "./chunk-OXEMPSW3.js";

// src/app/icons-provider.module.ts
var IconsProviderModule = class _IconsProviderModule {
  static \u0275fac = function IconsProviderModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IconsProviderModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _IconsProviderModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    NzAffixModule,
    NzAlertModule,
    NzAnchorModule,
    NzAutocompleteModule,
    NzAvatarModule,
    NzBackTopModule,
    NzBadgeModule,
    NzButtonModule,
    NzBreadCrumbModule,
    NzCalendarModule,
    NzCardModule,
    NzCarouselModule,
    NzCascaderModule,
    NzCheckboxModule,
    NzCollapseModule,
    NzCommentModule,
    NzDatePickerModule,
    NzDescriptionsModule,
    NzDividerModule,
    NzDrawerModule,
    NzDropDownModule,
    NzEmptyModule,
    NzFormModule,
    NzGridModule,
    NzI18nModule,
    NzIconModule,
    NzImageModule,
    NzInputModule,
    NzInputNumberModule,
    NzLayoutModule,
    NzListModule,
    NzMentionModule,
    NzMenuModule,
    NzMessageModule,
    NzModalModule,
    NzNoAnimationModule,
    NzNotificationModule,
    NzPageHeaderModule,
    NzPaginationModule,
    NzPopconfirmModule,
    NzPopoverModule,
    NzProgressModule,
    NzRadioModule,
    NzRateModule,
    NzResultModule,
    NzSelectModule,
    NzSkeletonModule,
    NzSliderModule,
    NzSpinModule,
    NzStatisticModule,
    NzStepsModule,
    NzSwitchModule,
    NzTableModule,
    NzTabsModule,
    NzTagModule,
    NzTimePickerModule,
    NzTimelineModule,
    NzToolTipModule,
    NzTransButtonModule,
    NzTransferModule,
    NzTreeModule,
    NzTreeViewModule,
    NzTreeSelectModule,
    NzTypographyModule,
    NzUploadModule,
    NzWaveModule,
    NzResizableModule,
    NzPipesModule
  ] });
};

// src/app/authentication/shared/AuthenticationRoutePaths.ts
var AuthenticationRoutePaths = class {
  login = "login";
  first_time_login = "first-time-login";
  forgot_password = "forgot-password";
  reset_password = "reset-password";
  reset_password_success = "reset-password-success";
};

// src/app/shared/services/auth.service.ts
var AuthService = class _AuthService {
  router = inject(Router);
  message = inject(NzMessageService);
  globalRoutePath = new RoutePaths();
  authRoutePath = new AuthenticationRoutePaths();
  getLoginStatus() {
    return !!localStorage.getItem("wingman_token");
  }
  getAuthToken() {
    return localStorage.getItem("wingman_token");
  }
  setAuthToken(token) {
    localStorage.setItem("wingman_token", token);
  }
  // Login function
  login(token) {
    this.setAuthToken(token);
    this.message.success("Login successful");
    this.router.navigate([
      "/",
      this.globalRoutePath.masters,
      this.globalRoutePath.industry
    ]);
  }
  // Logout function
  logout(message) {
    if (message) {
      this.message.success(message);
    }
    localStorage.removeItem("wingman_token");
    this.router.navigate([
      "/",
      this.globalRoutePath.authentication,
      this.authRoutePath.login
    ]);
  }
  // Failed login function
  failedLogin(message) {
    this.message.error(message);
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};

// src/app/authentication/shared/AuthenticationAPIPaths.ts
var AuthenticationAPIPaths = class {
  post_register_user = "auth/register/";
  post_login = "auth/login/";
};

export {
  AuthenticationRoutePaths,
  AuthService,
  AuthenticationAPIPaths,
  IconsProviderModule
};
//# sourceMappingURL=chunk-VUZTINYS.js.map
