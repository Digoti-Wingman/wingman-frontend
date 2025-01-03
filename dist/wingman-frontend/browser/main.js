import {
  AuthService,
  AuthenticationAPIPaths,
  IconsProviderModule
} from "./chunk-VUZTINYS.js";
import {
  QuillModule
} from "./chunk-ONB7ZVZ5.js";
import {
  NZ_I18N,
  NgZorroAntdModule,
  NzAvatarComponent,
  NzBreadCrumbComponent,
  NzBreadCrumbItemComponent,
  NzButtonComponent,
  NzContentComponent,
  NzHeaderComponent,
  NzLayoutComponent,
  NzMenuDirective,
  NzMenuItemComponent,
  NzSiderComponent,
  NzSubMenuComponent,
  NzTransitionPatchDirective,
  NzWaveDirective,
  RoutePaths,
  en_US
} from "./chunk-KDZULCDE.js";
import "./chunk-XS6PHJBR.js";
import {
  GlobalService
} from "./chunk-UWCDSP4M.js";
import {
  BrowserModule,
  DomRendererFactory2,
  FormsModule,
  NavigationEnd,
  NzIconDirective,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet,
  Title,
  platformBrowser,
  provideHttpClient,
  withInterceptors
} from "./chunk-R5GALBJI.js";
import {
  ANIMATION_MODULE_TYPE,
  ChangeDetectionScheduler,
  DOCUMENT,
  Injectable,
  InjectionToken,
  NgZone,
  RendererFactory2,
  RuntimeError,
  catchError,
  inject,
  makeEnvironmentProviders,
  performanceMarkFeature,
  registerLocaleData,
  setClassMetadata,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinvalidFactory,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OXEMPSW3.js";
import "./chunk-4MWRP73S.js";

// src/app/shared/components/page-not-found/page-not-found.component.ts
var PageNotFoundComponent = class _PageNotFoundComponent {
  globalService = inject(GlobalService);
  router = inject(Router);
  globalRoutePath = new RoutePaths();
  ngOnInit() {
    this.globalService.isAuthPage = true;
  }
  // On Return to Industry Master
  onGoHome() {
    this.router.navigate([
      "/",
      this.globalRoutePath.masters,
      this.globalRoutePath.industry
    ]);
  }
  static \u0275fac = function PageNotFoundComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PageNotFoundComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PageNotFoundComponent, selectors: [["app-page-not-found"]], decls: 13, vars: 0, consts: [[1, "d-flex", "justify-content-center", "align-items-center", "svw-100", "svh-100"], [1, "text-center"], ["src", "assets/images/404.svg", "alt", "404", 1, "img"], [1, "font-size-48px", "font-weight-600", "line-height-72px"], [1, "font-size-24px", "font-weight-400", "line-height-30px", "mt-3"], [1, "font-size-16px", "font-weight-400", "text-9E9E9E", "line-height-20px", "mt-3"], ["nz-button", "", 1, "common-btn", "bg-secondary", "px-5", "text-white", "mt-4", 3, "click"]], template: function PageNotFoundComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "img", 2);
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275text(4, " OOPS! ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 4);
      \u0275\u0275text(6, " Error 404 : Page not found ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, " We are sorry, the page you requested could not be found ");
      \u0275\u0275element(9, "br");
      \u0275\u0275text(10, " Please go back to the homepage ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 6);
      \u0275\u0275listener("click", function PageNotFoundComponent_Template_button_click_11_listener() {
        return ctx.onGoHome();
      });
      \u0275\u0275text(12, " Go Home ");
      \u0275\u0275elementEnd()()();
    }
  }, dependencies: [NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective], styles: ["\n\n@media (max-width: 768px) {\n  .img[_ngcontent-%COMP%] {\n    width: 90%;\n  }\n}\n/*# sourceMappingURL=page-not-found.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PageNotFoundComponent, { className: "PageNotFoundComponent", filePath: "src\\app\\shared\\components\\page-not-found\\page-not-found.component.ts", lineNumber: 11 });
})();

// src/app/shared/guards/auth.guard.ts
var authGuard = (route, state) => {
  const auth = inject(AuthService);
  if (!auth.getLoginStatus()) {
    auth.logout();
    return false;
  }
  return true;
};

// src/app/app-routing.module.ts
var route_path = new RoutePaths();
var routes = [
  { path: "", pathMatch: "full", redirectTo: route_path.masters },
  {
    path: route_path.authentication,
    loadChildren: () => import("./chunk-HMOR5RUY.js").then((m) => m.AuthenticationModule)
    // canActivate: [authGuard],
  },
  {
    path: route_path.dashboard,
    loadChildren: () => import("./chunk-GRRRPW5W.js").then((m) => m.DashboardModule),
    canActivate: [authGuard]
  },
  {
    path: route_path.masters,
    loadChildren: () => import("./chunk-QQZC6ODN.js").then((m) => m.MastersModule),
    canActivate: [authGuard]
  },
  {
    path: route_path.clients,
    loadChildren: () => import("./chunk-AMKGUHPE.js").then((m) => m.ClientsModule),
    canActivate: [authGuard]
  },
  {
    path: route_path.teams,
    loadChildren: () => import("./chunk-IKD2J2WR.js").then((m) => m.TeamModule),
    canActivate: [authGuard]
  },
  {
    path: route_path.page_not_found,
    component: PageNotFoundComponent
  },
  {
    path: "**",
    redirectTo: "/" + route_path.page_not_found
  }
];
var AppRoutingModule = class _AppRoutingModule {
  static \u0275fac = function AppRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forRoot(routes), RouterModule] });
};

// src/app/shared/GlobalFunctions.ts
var GlobalFunctions = class {
  breadcrumbs = [
    // {
    //     title: 'Value Driver Category',
    //     routerLink: '/masters/value-driver-category',
    // }, 
    // {
    //     title: 'Create',
    //     routerLink: '/masters/value-driver-category/add',
    // }
  ];
  g_options = [
    // {
    //     title: 'Import',
    //     routerLink: '/masters/value-driver-category',
    //     type: 'link',
    //     icon: 'upload',
    //     function: this.defaultFunction.bind(this)
    // }, 
    // {
    //     title: 'Button',
    //     routerLink: '/masters/value-driver-category',
    //     type: 'button',
    //     icon: null,
    //     function: this.defaultFunction.bind(this)
    // }, 
  ];
  defaultFunction() {
    console.log("Hi");
  }
};

// src/app/shared/components/breadcrumbs/breadcrumbs.component.ts
var _c0 = (a0) => [a0];
var _c1 = () => [];
function BreadcrumbsComponent_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nz-breadcrumb-item", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r1.routerLink ? \u0275\u0275pureFunction1(2, _c0, item_r1.routerLink) : \u0275\u0275pureFunction0(4, _c1));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r1.title, " ");
  }
}
function BreadcrumbsComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nz-breadcrumb", 1);
    \u0275\u0275repeaterCreate(1, BreadcrumbsComponent_Conditional_1_For_2_Template, 2, 5, "nz-breadcrumb-item", 3, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.globalService.breadcrumbs);
  }
}
function BreadcrumbsComponent_Conditional_2_For_2_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 7);
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("nzType", item_r4.icon);
  }
}
function BreadcrumbsComponent_Conditional_2_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275listener("click", function BreadcrumbsComponent_Conditional_2_For_2_Conditional_0_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      return \u0275\u0275resetView(item_r4.function !== void 0 ? item_r4.function() : null);
    });
    \u0275\u0275template(1, BreadcrumbsComponent_Conditional_2_For_2_Conditional_0_Conditional_1_Template, 1, 1, "span", 7);
    \u0275\u0275elementStart(2, "u");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", item_r4.function !== void 0 ? null : \u0275\u0275pureFunction1(3, _c0, item_r4.routerLink));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.icon ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.title);
  }
}
function BreadcrumbsComponent_Conditional_2_For_2_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 10);
    \u0275\u0275element(2, "path", 11)(3, "path", 12);
    \u0275\u0275elementEnd()();
  }
}
function BreadcrumbsComponent_Conditional_2_For_2_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 7);
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("nzType", item_r4.icon);
  }
}
function BreadcrumbsComponent_Conditional_2_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function BreadcrumbsComponent_Conditional_2_For_2_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      return \u0275\u0275resetView(item_r4.function ? item_r4.function() : null);
    });
    \u0275\u0275template(1, BreadcrumbsComponent_Conditional_2_For_2_Conditional_1_Conditional_1_Template, 4, 0, "span", 9)(2, BreadcrumbsComponent_Conditional_2_For_2_Conditional_1_Conditional_2_Template, 1, 1, "span", 7);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", item_r4.function ? null : \u0275\u0275pureFunction1(3, _c0, item_r4.routerLink));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r4.isEditIcon ? 1 : item_r4.icon ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r4.title, " ");
  }
}
function BreadcrumbsComponent_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, BreadcrumbsComponent_Conditional_2_For_2_Conditional_0_Template, 4, 5, "span", 4)(1, BreadcrumbsComponent_Conditional_2_For_2_Conditional_1_Template, 4, 5, "button", 5);
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275conditional(item_r4.type === "link" ? 0 : 1);
  }
}
function BreadcrumbsComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275repeaterCreate(1, BreadcrumbsComponent_Conditional_2_For_2_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.globalService.g_options);
  }
}
var BreadcrumbsComponent = class _BreadcrumbsComponent {
  router;
  globalService;
  global_function = new GlobalFunctions();
  constructor(router, globalService) {
    this.router = router;
    this.globalService = globalService;
  }
  ngOnInit() {
  }
  navigateTo(link) {
    this.router.navigate([link]);
  }
  static \u0275fac = function BreadcrumbsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BreadcrumbsComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(GlobalService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BreadcrumbsComponent, selectors: [["app-breadcrumbs"]], decls: 3, vars: 2, consts: [[1, "d-flex", "flex-wrap", "justify-content-between", "align-items-center"], ["nzSeparator", ">", 1, "mb-3"], [1, "d-flex", "flex-grow-1", "justify-content-end", "align-items-center", "mb-3"], [1, "cursor-pointer", 3, "routerLink"], [1, "text-primary", "cursor-pointer", "font-weight-500", "ml-3", 3, "routerLink"], ["nz-button", "", 1, "common-primary-btn", "bg-primary", "text-white", "ml-3", 3, "routerLink"], [1, "text-primary", "cursor-pointer", "font-weight-500", "ml-3", 3, "click", "routerLink"], ["nz-icon", "", "nzTheme", "outline", 1, "mr-2", 3, "nzType"], ["nz-button", "", 1, "common-primary-btn", "bg-primary", "text-white", "ml-3", 3, "click", "routerLink"], ["nz-icon", "", 1, "font-24"], ["viewBox", "0 0 24 25", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M9.32634 19.0764L8.98145 18.4672L9.32634 19.0764C9.53028 18.9609 9.69283 18.7978 9.84955 18.6405C9.86196 18.628 9.87433 18.6156 9.88669 18.6033L17.0808 11.4092L17.1109 11.3791C17.4183 11.0717 17.6968 10.7933 17.8923 10.537C18.1065 10.2563 18.2858 9.9217 18.2858 9.5C18.2858 9.0783 18.1065 8.74367 17.8923 8.46296C17.6968 8.20673 17.4183 7.92829 17.1109 7.6209L17.0808 7.59081L16.9092 7.41924L16.4142 7.91421L16.9092 7.41924L16.8791 7.38914C16.5717 7.08169 16.2933 6.80319 16.037 6.6077C15.7563 6.39352 15.4217 6.21421 15 6.21421C14.5783 6.21421 14.2437 6.39352 13.963 6.6077C13.7067 6.80319 13.4283 7.08168 13.1209 7.38913C13.1109 7.39914 13.1009 7.40917 13.0908 7.41924L13.5858 7.91421L13.0908 7.41924L5.89674 14.6133C5.88438 14.6257 5.87197 14.638 5.85951 14.6505C5.70223 14.8072 5.53909 14.9697 5.42362 15.1737C5.30816 15.3776 5.2527 15.6011 5.19924 15.8166C5.195 15.8337 5.19078 15.8507 5.18654 15.8677L4.52301 18.5218C4.52046 18.532 4.51785 18.5424 4.51521 18.5529C4.47714 18.7047 4.43167 18.886 4.41641 19.0421C4.39924 19.2176 4.39868 19.555 4.67184 19.8282C4.945 20.1013 5.28242 20.1008 5.45793 20.0836C5.61398 20.0683 5.79527 20.0229 5.94709 19.9848C5.95762 19.9821 5.968 19.9795 5.97823 19.977L8.63235 19.3135C8.6493 19.3092 8.66632 19.305 8.68338 19.3008C8.89888 19.2473 9.1224 19.1918 9.32634 19.0764Z", "stroke", "white", "stroke-width", "1.4"], ["d", "M12.5 8L15.5 6L18.5 9L16.5 12L12.5 8Z", "fill", "#F3F9F9"]], template: function BreadcrumbsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275template(1, BreadcrumbsComponent_Conditional_1_Template, 3, 0, "nz-breadcrumb", 1)(2, BreadcrumbsComponent_Conditional_2_Template, 3, 0, "div", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.globalService.breadcrumbs.length !== 0 ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.globalService.g_options.length !== 0 ? 2 : -1);
    }
  }, dependencies: [RouterLink, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzBreadCrumbComponent, NzBreadCrumbItemComponent, NzIconDirective], styles: ["\n\n.anticon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  color: inherit;\n  font-style: normal;\n  font-size: 20px !important;\n  line-height: 0;\n  text-align: center;\n  text-transform: none;\n  vertical-align: -0.125em;\n}\n.font-size-22px[_ngcontent-%COMP%] {\n  font-size: 22px !important;\n}\n/*# sourceMappingURL=breadcrumbs.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BreadcrumbsComponent, { className: "BreadcrumbsComponent", filePath: "src\\app\\shared\\components\\breadcrumbs\\breadcrumbs.component.ts", lineNumber: 11 });
})();

// src/app/app.component.ts
var _c02 = (a0) => [a0];
function AppComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}
function AppComponent_Conditional_1_For_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 23);
    \u0275\u0275element(1, "img", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("ml-0", ctx_r1.isCollapsed);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c02, "/" + (item_r3 == null ? null : item_r3.routerLink)));
    \u0275\u0275advance();
    \u0275\u0275property("src", "assets/sidenav/" + item_r3.icon, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.title);
  }
}
function AppComponent_Conditional_1_For_11_Conditional_1_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 9);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("src", "assets/sidenav/" + item_r3.icon, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.title);
  }
}
function AppComponent_Conditional_1_For_11_Conditional_1_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const option_r4 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c02, "/" + (option_r4 == null ? null : option_r4.routerLink)));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", option_r4 == null ? null : option_r4.title, " ");
  }
}
function AppComponent_Conditional_1_For_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 22);
    \u0275\u0275template(1, AppComponent_Conditional_1_For_11_Conditional_1_ng_template_1_Template, 3, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(3, "ul");
    \u0275\u0275repeaterCreate(4, AppComponent_Conditional_1_For_11_Conditional_1_For_5_Template, 2, 4, "li", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const title_r5 = \u0275\u0275reference(2);
    const item_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("nzTitle", title_r5)("nzOpen", ctx_r1.router.url.includes(item_r3.routerLink));
    \u0275\u0275advance(4);
    \u0275\u0275repeater(item_r3 == null ? null : item_r3.submenu);
  }
}
function AppComponent_Conditional_1_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AppComponent_Conditional_1_For_11_Conditional_0_Template, 4, 7, "li", 21)(1, AppComponent_Conditional_1_For_11_Conditional_1_Template, 6, 2, "li", 22);
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275conditional((item_r3 == null ? null : item_r3.submenu == null ? null : item_r3.submenu.length) === 0 ? 0 : 1);
  }
}
function AppComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nz-layout", 1)(1, "nz-sider", 2);
    \u0275\u0275twoWayListener("nzCollapsedChange", function AppComponent_Conditional_1_Template_nz_sider_nzCollapsedChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.isCollapsed, $event) || (ctx_r1.isCollapsed = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(2, "div", 3)(3, "a");
    \u0275\u0275element(4, "img", 4);
    \u0275\u0275elementStart(5, "h1");
    \u0275\u0275text(6, "Wingman");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 5);
    \u0275\u0275listener("click", function AppComponent_Conditional_1_Template_span_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.isCollapsed = !ctx_r1.isCollapsed);
    });
    \u0275\u0275element(8, "span", 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "ul", 7);
    \u0275\u0275repeaterCreate(10, AppComponent_Conditional_1_For_11_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(12, "li", 8);
    \u0275\u0275listener("click", function AppComponent_Conditional_1_Template_li_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLogout());
    });
    \u0275\u0275element(13, "img", 9);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(16, "nz-layout")(17, "nz-header", 10)(18, "div", 11)(19, "span", 12);
    \u0275\u0275listener("click", function AppComponent_Conditional_1_Template_span_click_19_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.isCollapsed = !ctx_r1.isCollapsed);
    });
    \u0275\u0275element(20, "span", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 14);
    \u0275\u0275element(22, "nz-avatar", 15);
    \u0275\u0275elementStart(23, "div", 16)(24, "p", 17);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 18);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(28, "nz-content", 19)(29, "div", 20);
    \u0275\u0275element(30, "app-breadcrumbs")(31, "router-outlet");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    let tmp_13_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("closed", ctx_r1.isCollapsed);
    \u0275\u0275twoWayProperty("nzCollapsed", ctx_r1.isCollapsed);
    \u0275\u0275property("nzTrigger", null);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("invisible", ctx_r1.isCollapsed);
    \u0275\u0275advance(3);
    \u0275\u0275property("nzType", ctx_r1.isCollapsed ? "menu-unfold" : "menu-fold");
    \u0275\u0275advance();
    \u0275\u0275property("nzInlineCollapsed", ctx_r1.isCollapsed);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.sideNav);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("ml-0", ctx_r1.isCollapsed);
    \u0275\u0275advance();
    \u0275\u0275property("src", "assets/sidenav/logout.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate("Logout");
    \u0275\u0275advance(5);
    \u0275\u0275property("nzType", ctx_r1.isCollapsed ? "menu-unfold" : "menu-fold");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (tmp_12_0 = ctx_r1.globalService.userDetails == null ? null : ctx_r1.globalService.userDetails.username) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_13_0 = ctx_r1.globalService.userDetails == null ? null : ctx_r1.globalService.userDetails.email) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : "-", " ");
  }
}
var AppComponent = class _AppComponent {
  router = inject(Router);
  titleService = inject(Title);
  globalService = inject(GlobalService);
  auth = inject(AuthService);
  isCollapsed = false;
  title = "Admin: Wingman";
  // Define route paths
  routePath = new RoutePaths();
  // Side navigation structure
  sideNav = [
    // {
    //   icon: 'dashboard.svg',
    //   title: 'Dashboard',
    //   routerLink: this.routePath.dashboard,
    //   submenu: [],
    // },
    {
      icon: "masters.svg",
      title: "Master",
      routerLink: this.routePath.masters,
      submenu: this.getMasterSubmenu()
    },
    {
      icon: "clients.svg",
      title: "Clients",
      routerLink: this.routePath.clients,
      submenu: []
    },
    {
      icon: "team.svg",
      title: "Teams",
      routerLink: this.routePath.teams,
      submenu: []
    }
    // {
    //   icon: 'globe.svg',
    //   title: 'Change Language',
    //   routerLink: this.routePath.change_language,
    //   submenu: [],
    // },
  ];
  ngOnInit() {
    this.titleService.setTitle(this.title);
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.globalService.isAuthPage = this.checkAuthenticationPage(event);
        if (!this.globalService.isAuthPage) {
          this.globalService.verifyUser();
        } else {
          this.globalService.userDetails = null;
        }
      }
    });
  }
  // Helper method to generate the submenu for "Master"
  getMasterSubmenu() {
    return [
      {
        icon: "",
        title: "Industry",
        routerLink: `${this.routePath.masters}/${this.routePath.industry}`,
        submenu: []
      },
      {
        icon: "",
        title: "Product",
        routerLink: `${this.routePath.masters}/${this.routePath.product}`,
        submenu: []
      },
      {
        icon: "",
        title: "Focus Geography",
        routerLink: `${this.routePath.masters}/${this.routePath.focus_geography}`,
        submenu: []
      },
      {
        icon: "",
        title: "Input Assumptions",
        routerLink: `${this.routePath.masters}/${this.routePath.input_assumptions}`,
        submenu: []
      },
      {
        icon: "",
        title: "Value Driver Category",
        routerLink: `${this.routePath.masters}/${this.routePath.value_driver_category}`,
        submenu: []
      }
    ];
  }
  // Helper method to check authentication
  checkAuthenticationPage(event) {
    const { url, urlAfterRedirects } = event;
    return url.includes("/authentication") || urlAfterRedirects.includes("/authentication");
  }
  onLogout() {
    this.auth.logout("Logged out successfully");
  }
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 2, vars: 1, consts: [["title", ""], [1, "app-layout"], ["nzCollapsible", "", "nzWidth", "256px", "nzBreakpoint", "md", 1, "menu-sidebar", 3, "nzCollapsedChange", "nzCollapsed", "nzTrigger"], [1, "sidebar-logo", "ml-2"], ["src", "assets/logos/wingman_logo.svg", "alt", "logo"], [1, "header-trigger", "pr-3", "p-0", "d-lg-none", 3, "click"], ["nz-icon", "", 1, "trigger", "text-white", 3, "nzType"], ["nz-menu", "", "nzTheme", "dark", "nzMode", "inline", 1, "nav-links", 3, "nzInlineCollapsed"], ["nz-menu-item", "", 1, "nav-link", 3, "click"], ["alt", "icon", 1, "nav-icon", "mr-2", 3, "src"], [1, "d-flex", "justify-content-between", "align-items-center", "bg-white"], [1, "app-header", "d-flex", "align-items-center"], [1, "header-trigger", 3, "click"], ["nz-icon", "", 1, "trigger", 3, "nzType"], [1, "d-flex", "align-items-center", "mr-3"], ["nzIcon", "user", "nzSrc", "//zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png", 1, "text-primary", "mr-2"], [1, "line-height-normal"], [1, "font-16", "font-500", "text-dark-primary"], [1, "font-12", "font-300", "text-grey"], [1, "overflow-auto"], [1, "inner-content"], ["nz-menu-item", "", "nzMatchRouter", "", "routerLinkActive", "router-link-active", 1, "nav-link", 3, "routerLink", "ml-0"], ["nz-submenu", "", 1, "nav-link", "submenu", 3, "nzTitle", "nzOpen"], ["nz-menu-item", "", "nzMatchRouter", "", "routerLinkActive", "router-link-active", 1, "nav-link", 3, "routerLink"], ["nz-menu-item", "", "nzMatchRouter", "", "routerLinkActive", "router-link-active", 1, "br-10", 3, "routerLink"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, AppComponent_Conditional_0_Template, 1, 0, "router-outlet")(1, AppComponent_Conditional_1_Template, 32, 15, "nz-layout", 1);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.globalService.isAuthPage ? 0 : 1);
    }
  }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive, NzAvatarComponent, NzTransitionPatchDirective, NzMenuDirective, NzMenuItemComponent, NzSubMenuComponent, NzIconDirective, NzLayoutComponent, NzHeaderComponent, NzContentComponent, NzSiderComponent, BreadcrumbsComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  text-rendering: optimizeLegibility;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n.app-layout[_ngcontent-%COMP%] {\n  height: 100vh;\n}\n.menu-sidebar[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  z-index: 10;\n  min-height: 100vh;\n  box-shadow: 2px 0 6px rgba(0, 21, 41, 0.35);\n  background-color: #387c5c;\n}\n.menu-sidebar.closed[_ngcontent-%COMP%] {\n  transform: translateX(-80px);\n}\n@media (min-width: 992px) {\n  .menu-sidebar[_ngcontent-%COMP%] {\n    position: relative;\n  }\n  .menu-sidebar.closed[_ngcontent-%COMP%] {\n    transform: translateX(0);\n  }\n}\n.header-trigger[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  font-size: 20px;\n  cursor: pointer;\n  transition: all 0.3s, padding 0s;\n}\n.trigger[_ngcontent-%COMP%]:hover {\n  color: #1890ff;\n}\n.sidebar-logo[_ngcontent-%COMP%] {\n  position: relative;\n  padding-left: 24px;\n  overflow: hidden;\n  background: #387c5c;\n  transition: all 0.3s;\n  margin: 24px 0;\n  display: flex;\n  justify-content: space-between;\n}\n.ant-menu-dark[_ngcontent-%COMP%]   .ant-menu-sub[_ngcontent-%COMP%], \n.ant-menu.ant-menu-dark[_ngcontent-%COMP%], \n.ant-menu.ant-menu-dark[_ngcontent-%COMP%]   .ant-menu-sub[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.65);\n  background: #387c5c;\n}\n.ant-menu-dark.ant-menu-dark[_ngcontent-%COMP%]:not(.ant-menu-horizontal)   .ant-menu-item-selected[_ngcontent-%COMP%], \n.ant-menu-submenu-popup.ant-menu-dark[_ngcontent-%COMP%]   .ant-menu-item-selected[_ngcontent-%COMP%], \n.ant-menu.ant-menu-dark[_ngcontent-%COMP%]   .ant-menu-item-selected[_ngcontent-%COMP%] {\n  background-color: rgba(255, 255, 255, 0.2);\n}\n.sidebar-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: inline-block;\n  height: 32px;\n  width: 32px;\n  vertical-align: middle;\n}\n.sidebar-logo[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin: 0 0 0 5px;\n  color: #fff;\n  font-weight: 600;\n  font-size: 18px;\n  font-family:\n    Avenir,\n    Helvetica Neue,\n    Arial,\n    Helvetica,\n    sans-serif;\n  vertical-align: middle;\n}\n.nav-links[_ngcontent-%COMP%]   .nav-link[_ngcontent-%COMP%] {\n  margin: 0.5rem 1rem;\n  width: auto;\n  border-radius: 10px;\n  transition: all 0.4s;\n}\n.nav-links[_ngcontent-%COMP%]   .nav-link[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  height: 24px;\n  aspect-ratio: 1 !important;\n}\nnz-header[_ngcontent-%COMP%] {\n  padding: 0;\n  z-index: 2;\n  border-radius: 10px;\n  margin: 1rem;\n}\n.app-header[_ngcontent-%COMP%] {\n  position: relative;\n  height: 64px;\n  padding: 0;\n}\nnz-header[_ngcontent-%COMP%]   .nav-input-group[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  width: 100%;\n}\nnz-header[_ngcontent-%COMP%]   .nav-input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 400;\n}\nnz-header[_ngcontent-%COMP%]   .nav-input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: #bebebe;\n}\nnz-header[_ngcontent-%COMP%]   nz-avatar[_ngcontent-%COMP%] {\n  height: 40px;\n  aspect-ratio: 1 !important;\n}\nnz-content[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.inner-content[_ngcontent-%COMP%] {\n  position: relative;\n}\nul[_ngcontent-%COMP%], \nul[_ngcontent-%COMP%]::after, \nul[_ngcontent-%COMP%]::before, \nli[_ngcontent-%COMP%], \nli[_ngcontent-%COMP%]::after, \nli[_ngcontent-%COMP%]::before {\n  background-color: #387c5c;\n}\n  .ant-menu-dark .ant-menu-inline.ant-menu-sub {\n  background: #387c5c !important;\n}\n  .ant-menu-dark .ant-menu-sub, \n.ant-menu.ant-menu-dark[_ngcontent-%COMP%], \n.ant-menu.ant-menu-dark[_ngcontent-%COMP%]   .ant-menu-sub[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.65);\n  background: #387c5c !important;\n}\n  .submenu {\n  padding: 0;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src\\app\\app.component.ts", lineNumber: 21 });
})();

// node_modules/@angular/common/locales/en.mjs
var u = void 0;
function plural(val) {
  const n = val, i = Math.floor(Math.abs(val)), v = val.toString().replace(/^[^.]*\.?/, "").length;
  if (i === 1 && v === 0) return 1;
  return 5;
}
var en_default = ["en", [["a", "p"], ["AM", "PM"], u], [["AM", "PM"], u, u], [["S", "M", "T", "W", "T", "F", "S"], ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]], u, [["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]], u, [["B", "A"], ["BC", "AD"], ["Before Christ", "Anno Domini"]], 0, [6, 0], ["M/d/yy", "MMM d, y", "MMMM d, y", "EEEE, MMMM d, y"], ["h:mm a", "h:mm:ss a", "h:mm:ss a z", "h:mm:ss a zzzz"], ["{1}, {0}", u, "{1} 'at' {0}", u], [".", ",", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"], ["#,##0.###", "#,##0%", "\xA4#,##0.00", "#E0"], "USD", "$", "US Dollar", {}, "ltr", plural];

// node_modules/@angular/platform-browser/fesm2022/animations/async.mjs
var ANIMATION_PREFIX = "@";
var AsyncAnimationRendererFactory = class _AsyncAnimationRendererFactory {
  /**
   *
   * @param moduleImpl allows to provide a mock implmentation (or will load the animation module)
   */
  constructor(doc, delegate, zone, animationType, moduleImpl) {
    this.doc = doc;
    this.delegate = delegate;
    this.zone = zone;
    this.animationType = animationType;
    this.moduleImpl = moduleImpl;
    this._rendererFactoryPromise = null;
    this.scheduler = inject(ChangeDetectionScheduler, {
      optional: true
    });
    this.loadingSchedulerFn = inject(\u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN, {
      optional: true
    });
  }
  /** @nodoc */
  ngOnDestroy() {
    this._engine?.flush();
  }
  /**
   * @internal
   */
  loadImpl() {
    const loadFn = () => this.moduleImpl ?? import("./chunk-IB34GZ3D.js").then((m) => m);
    let moduleImplPromise;
    if (this.loadingSchedulerFn) {
      moduleImplPromise = this.loadingSchedulerFn(loadFn);
    } else {
      moduleImplPromise = loadFn();
    }
    return moduleImplPromise.catch((e) => {
      throw new RuntimeError(5300, (typeof ngDevMode === "undefined" || ngDevMode) && "Async loading for animations package was enabled, but loading failed. Angular falls back to using regular rendering. No animations will be displayed and their styles won't be applied.");
    }).then(({
      \u0275createEngine,
      \u0275AnimationRendererFactory
    }) => {
      this._engine = \u0275createEngine(this.animationType, this.doc);
      const rendererFactory = new \u0275AnimationRendererFactory(this.delegate, this._engine, this.zone);
      this.delegate = rendererFactory;
      return rendererFactory;
    });
  }
  /**
   * This method is delegating the renderer creation to the factories.
   * It uses default factory while the animation factory isn't loaded
   * and will rely on the animation factory once it is loaded.
   *
   * Calling this method will trigger as side effect the loading of the animation module
   * if the renderered component uses animations.
   */
  createRenderer(hostElement, rendererType) {
    const renderer = this.delegate.createRenderer(hostElement, rendererType);
    if (renderer.\u0275type === 0) {
      return renderer;
    }
    if (typeof renderer.throwOnSyntheticProps === "boolean") {
      renderer.throwOnSyntheticProps = false;
    }
    const dynamicRenderer = new DynamicDelegationRenderer(renderer);
    if (rendererType?.data?.["animation"] && !this._rendererFactoryPromise) {
      this._rendererFactoryPromise = this.loadImpl();
    }
    this._rendererFactoryPromise?.then((animationRendererFactory) => {
      const animationRenderer = animationRendererFactory.createRenderer(hostElement, rendererType);
      dynamicRenderer.use(animationRenderer);
      this.scheduler?.notify(
        10
        /* NotificationSource.AsyncAnimationsLoaded */
      );
    }).catch((e) => {
      dynamicRenderer.use(renderer);
    });
    return dynamicRenderer;
  }
  begin() {
    this.delegate.begin?.();
  }
  end() {
    this.delegate.end?.();
  }
  whenRenderingDone() {
    return this.delegate.whenRenderingDone?.() ?? Promise.resolve();
  }
  static {
    this.\u0275fac = function AsyncAnimationRendererFactory_Factory(__ngFactoryType__) {
      \u0275\u0275invalidFactory();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _AsyncAnimationRendererFactory,
      factory: _AsyncAnimationRendererFactory.\u0275fac
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AsyncAnimationRendererFactory, [{
    type: Injectable
  }], () => [{
    type: Document
  }, {
    type: RendererFactory2
  }, {
    type: NgZone
  }, {
    type: void 0
  }, {
    type: Promise
  }], null);
})();
var DynamicDelegationRenderer = class {
  constructor(delegate) {
    this.delegate = delegate;
    this.replay = [];
    this.\u0275type = 1;
  }
  use(impl) {
    this.delegate = impl;
    if (this.replay !== null) {
      for (const fn of this.replay) {
        fn(impl);
      }
      this.replay = null;
    }
  }
  get data() {
    return this.delegate.data;
  }
  destroy() {
    this.replay = null;
    this.delegate.destroy();
  }
  createElement(name, namespace) {
    return this.delegate.createElement(name, namespace);
  }
  createComment(value) {
    return this.delegate.createComment(value);
  }
  createText(value) {
    return this.delegate.createText(value);
  }
  get destroyNode() {
    return this.delegate.destroyNode;
  }
  appendChild(parent, newChild) {
    this.delegate.appendChild(parent, newChild);
  }
  insertBefore(parent, newChild, refChild, isMove) {
    this.delegate.insertBefore(parent, newChild, refChild, isMove);
  }
  removeChild(parent, oldChild, isHostElement) {
    this.delegate.removeChild(parent, oldChild, isHostElement);
  }
  selectRootElement(selectorOrNode, preserveContent) {
    return this.delegate.selectRootElement(selectorOrNode, preserveContent);
  }
  parentNode(node) {
    return this.delegate.parentNode(node);
  }
  nextSibling(node) {
    return this.delegate.nextSibling(node);
  }
  setAttribute(el, name, value, namespace) {
    this.delegate.setAttribute(el, name, value, namespace);
  }
  removeAttribute(el, name, namespace) {
    this.delegate.removeAttribute(el, name, namespace);
  }
  addClass(el, name) {
    this.delegate.addClass(el, name);
  }
  removeClass(el, name) {
    this.delegate.removeClass(el, name);
  }
  setStyle(el, style, value, flags) {
    this.delegate.setStyle(el, style, value, flags);
  }
  removeStyle(el, style, flags) {
    this.delegate.removeStyle(el, style, flags);
  }
  setProperty(el, name, value) {
    if (this.shouldReplay(name)) {
      this.replay.push((renderer) => renderer.setProperty(el, name, value));
    }
    this.delegate.setProperty(el, name, value);
  }
  setValue(node, value) {
    this.delegate.setValue(node, value);
  }
  listen(target, eventName, callback) {
    if (this.shouldReplay(eventName)) {
      this.replay.push((renderer) => renderer.listen(target, eventName, callback));
    }
    return this.delegate.listen(target, eventName, callback);
  }
  shouldReplay(propOrEventName) {
    return this.replay !== null && propOrEventName.startsWith(ANIMATION_PREFIX);
  }
};
var \u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN = new InjectionToken(ngDevMode ? "async_animation_loading_scheduler_fn" : "");
function provideAnimationsAsync(type = "animations") {
  performanceMarkFeature("NgAsyncAnimations");
  return makeEnvironmentProviders([{
    provide: RendererFactory2,
    useFactory: (doc, renderer, zone) => {
      return new AsyncAnimationRendererFactory(doc, renderer, zone, type);
    },
    deps: [DOCUMENT, DomRendererFactory2, NgZone]
  }, {
    provide: ANIMATION_MODULE_TYPE,
    useValue: type === "noop" ? "NoopAnimations" : "BrowserAnimations"
  }]);
}

// src/app/shared/interceptors/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const auth = inject(AuthService);
  const authApiPath = new AuthenticationAPIPaths();
  if (req.url.includes(authApiPath.post_register_user) || req.url.includes(authApiPath.post_login)) {
    return next(req);
  }
  const authToken = auth.getAuthToken();
  const clonedReq = req.clone({
    headers: req.headers.set("Authorization", `Bearer ${authToken}`)
  });
  return next(clonedReq).pipe(catchError((error) => {
    if (error.status === 401) {
      handle401Error();
    }
    return throwError(error);
  }));
  function handle401Error() {
    auth.logout("Session expired. Please login again.");
  }
};

// src/app/app.module.ts
registerLocaleData(en_default);
var AppModule = class _AppModule {
  static \u0275fac = function AppModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppModule, bootstrap: [AppComponent] });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
    { provide: NZ_I18N, useValue: en_US },
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([authInterceptor]))
  ], imports: [
    BrowserModule,
    AppRoutingModule,
    IconsProviderModule,
    FormsModule,
    NgZorroAntdModule,
    QuillModule.forRoot({
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ align: [] }],
          [{ color: [] }],
          ["bold", "italic", "underline", "strike"],
          // Add formatting buttons
          [{ list: "bullet" }, { list: "ordered" }]
        ]
      },
      theme: "snow"
    })
  ] });
};

// src/main.ts
platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true
}).catch((err) => console.error(err));
/*! Bundled license information:

@angular/common/locales/en.mjs:
  (**
   * @license
   * Copyright Google LLC All Rights Reserved.
   *
   * Use of this source code is governed by an MIT-style license that can be
   * found in the LICENSE file at https://angular.dev/license
   *)

@angular/platform-browser/fesm2022/animations/async.mjs:
  (**
   * @license Angular v18.2.13
   * (c) 2010-2024 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=main.js.map
