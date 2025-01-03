import {
  GlobalService
} from "./chunk-UWCDSP4M.js";
import {
  RouterModule
} from "./chunk-R5GALBJI.js";
import {
  CommonModule,
  inject,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-OXEMPSW3.js";
import "./chunk-4MWRP73S.js";

// src/app/dashboard/dashboard/dashboard.component.ts
var DashboardComponent = class _DashboardComponent {
  globalService = inject(GlobalService);
  ngOnInit() {
    this.globalService.breadcrumbs = [
      {
        title: "Dashboard",
        routerLink: "/dashboard"
      }
    ];
  }
  static \u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 2, vars: 0, template: function DashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p");
      \u0275\u0275text(1, "dashboard works!");
      \u0275\u0275elementEnd();
    }
  } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src\\app\\dashboard\\dashboard\\dashboard.component.ts", lineNumber: 9 });
})();

// src/app/dashboard/dashboard-routing.module.ts
var routes = [
  {
    path: "",
    children: [
      {
        path: "",
        component: DashboardComponent,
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
var DashboardRoutingModule = class _DashboardRoutingModule {
  static \u0275fac = function DashboardRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _DashboardRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/dashboard/dashboard.module.ts
var DashboardModule = class _DashboardModule {
  static \u0275fac = function DashboardModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _DashboardModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    DashboardRoutingModule
  ] });
};
export {
  DashboardModule
};
//# sourceMappingURL=chunk-GRRRPW5W.js.map
